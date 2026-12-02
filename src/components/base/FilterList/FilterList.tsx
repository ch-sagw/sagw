'use client';

import React from 'react';
import styles from '@/components/base/FilterList/FilterList.module.scss';
import {
  Filter,
  InterfaceFilterPropTypes,
} from '@/components/base/Filter/Filter';

interface InterfaceFilterListItem {
  filterItems: InterfaceFilterPropTypes['filterItems'];
  labelText: InterfaceFilterPropTypes['labelText'];
  name: InterfaceFilterPropTypes['name'];
  onValueChangeAction?: (selectedValue: string) => void;
  type: InterfaceFilterPropTypes['type'];
}

export type InterfaceFilterListPropTypes = {
  filterListItems: InterfaceFilterListItem[];
}

export const FilterList = ({
  filterListItems,
}: InterfaceFilterListPropTypes): React.JSX.Element | null => {
  // never render an empty list
  if (filterListItems.length === 0) {
    return null;
  }

  return (
    <ul
      className={styles.filterList}
      data-test-id='filter-list'
    >
      {filterListItems.map((
        filter: InterfaceFilterPropTypes,
        id: number,
      ) => (
        <li
          className={styles.filterListItem}
          key={id}
        >
          <Filter
            filterItems={filter.filterItems}
            labelText={filter.labelText}
            name={filter.name}
            type={filter.type}
            onValueChangeAction={filter.onValueChangeAction}
          />
        </li>
      ))}
    </ul>
  );
};
