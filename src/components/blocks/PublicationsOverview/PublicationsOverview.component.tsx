'use client';

import React, {
  Suspense,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import styles from '@/components/blocks/PublicationsOverview/PublicationsOverview.module.scss';
import { Pagination } from '@/components/base/Pagination/Pagination';
import { ColorMode } from '@/components/base/types/colorMode';
import { Section } from '@/components/base/Section/Section';
import { usePagination } from '@/hooks/usePagination';
import {
  InterfacePublicationsListItemPropTypes,
  PublicationsListItem,
} from '@/components/base/PublicationsListItem/PublicationsListItem';
import {
  FilterList,
  InterfaceFilterListPropTypes,
} from '@/components/base/FilterList/FilterList';
import { InterfaceFilterItem } from '@/components/base/Filter/Filter';
import { useTranslations } from 'next-intl';

export type InterfacePublicationsOverviewPropTypes = {
  title: string;
  colorMode: ColorMode;
  filterItems: {
    topics: InterfaceFilterItem[];
    types: InterfaceFilterItem[];
  };
  paginationTitle: string;
  publicationItems: InterfacePublicationsListItemPropTypes[];
};

const PublicationsOverviewContent = ({
  title,
  colorMode,
  filterItems,
  publicationItems,
}: InterfacePublicationsOverviewPropTypes): React.JSX.Element => {

  const publicationFiltersLabels = useTranslations('publicationFilters');

  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  const userPaginatedRef = useRef(false);
  const pageChangeRef = useRef<((page: number) => void) | null>(null);

  const [
    selectedTopic,
    setSelectedTopic,
  ] = useState<string>();
  const [
    selectedType,
    setSelectedType,
  ] = useState<string>();

  const allValueTopics = filterItems.topics[0].value;
  const allValueTypes = filterItems.types[0].value;

  const handleTopicChange = (value: string): void => {
    setSelectedTopic(value);
    pageChangeRef.current?.(1);
  };

  const handleTypeChange = (value: string): void => {
    setSelectedType(value);
    pageChangeRef.current?.(1);
  };

  // A filter which offers nothing but the default "all" option is of no
  // use, so we only show filters with more entries than that.
  const showTopicsFilter = filterItems.topics.length > 1;
  const showTypesFilter = filterItems.types.length > 1;

  // Prepare filter data
  const filterData: InterfaceFilterListPropTypes = {
    filterListItems: [
      ...(showTopicsFilter
        ? [
          {
            filterItems: filterItems.topics,
            labelText: publicationFiltersLabels('publicationTopicsLabel'),
            name: 'publication-topics',
            onValueChangeAction: handleTopicChange,
            type: 'staticSelect' as const,
          },
        ]
        : []),
      ...(showTypesFilter
        ? [
          {
            filterItems: filterItems.types,
            labelText: publicationFiltersLabels('publicationTypesLabel'),
            name: 'publication-types',
            onValueChangeAction: handleTypeChange,
            type: 'staticSelect' as const,
          },
        ]
        : []),
    ],
  };

  // Filter: apply topic and/or type when that filter is not the "All" value
  // (not when unset on the other axis).
  const filteredPublicationItems = useMemo(() => {
    const topicIsSpecific =
      selectedTopic !== null && selectedTopic !== undefined &&
      selectedTopic !== allValueTopics;
    const typeIsSpecific =
      selectedType !== null && selectedType !== undefined &&
      selectedType !== allValueTypes;

    if (!topicIsSpecific && !typeIsSpecific) {
      return publicationItems;
    }

    return publicationItems.filter((item) => {
      if (topicIsSpecific && item.categorization?.topic !== selectedTopic) {
        return false;
      }
      if (typeIsSpecific && item.categorization?.type !== selectedType) {
        return false;
      }

      return true;
    });
  }, [
    publicationItems,
    selectedTopic,
    selectedType,
    allValueTopics,
    allValueTypes,
  ]);

  // Map filtered items to JSX array for pagination
  const renderedPublicationTeasers = useMemo<React.ReactNode[]>(() => filteredPublicationItems
    .filter((item): item is InterfacePublicationsListItemPropTypes => item !== null)
    .map((item) => (
      <PublicationsListItem
        key={item.id}
        categorization={item.categorization || undefined}
        date={item.date}
        image={item.image}
        tag={item.tag}
        title={item.title}
        link={item.link}
      />
    )), [filteredPublicationItems]);

  // Pagination hook
  const {
    currentPage,
    totalPages,
    currentItems,
    handlePageChange,
  } = usePagination({
    items: renderedPublicationTeasers,
    listRef,
    sectionRef,
    userPaginatedRef,
  });

  // Update the page change ref
  useLayoutEffect(() => {
    pageChangeRef.current = handlePageChange;
  }, [handlePageChange]);

  return (
    <Section
      ref={sectionRef}
      className={styles.publicationsOverview}
      showTopLine={false}
      title={title}
      colorMode={colorMode}
      additionalStickyContent={<FilterList filterListItems={filterData.filterListItems} />}
    >
      {currentItems.length > 0
        ? (
          <ol ref={listRef} className={styles.publicationsList}>
            {currentItems}
          </ol>
        )
        : (
          <p>No matching results for the current filter settings</p>
        )}

      <Pagination
        className={styles.pagination}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </Section>
  );
};

export const PublicationsOverview = (props: InterfacePublicationsOverviewPropTypes): React.JSX.Element => (
  <Suspense fallback={<div></div>}>
    <PublicationsOverviewContent {...props} />
  </Suspense>
);
