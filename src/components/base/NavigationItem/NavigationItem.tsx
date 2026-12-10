'use client';

import React, {
  useEffect, useRef,
} from 'react';
import { cva } from 'cva';
import { Button } from '@/components/base/Button/Button';
import styles from '@/components/base/NavigationItem/NavigationItem.module.scss';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { Icon } from '@/icons';
import { useExpandOnHover } from '@/hooks/useExpandOnHover';
import { useExpandOnClick } from '@/hooks/useExpandOnClick';
import { ColorMode } from '@/components/base/types/colorMode';
import { measureElementHeight } from '@/components/helpers/elementHeight';
import { SafeHtml } from '../SafeHtml/SafeHtml';

// --- Interfaces

export type InterfaceNavigationItemChild = {
  text: string;
  link: string;
}

type InterfaceNavigationItemWithItems = {
  text: string;
  link?: never;
  items: InterfaceNavigationItemChild[];
  expandableId: string;
  footer?: boolean;
  className?: string;
  setExpanded: string | undefined;
  onExpand?: (key: string | undefined) => void;
  colorMode: ColorMode;
  hoveredItemCallback?: (item: string | undefined) => void;
  onHeightChange?: (id: string, height: number) => void;
};

type InterfaceNavigationItemWithoutItems = {
  text: string;
  items?: never;
  link: string;
  expandableId?: never;
  footer?: boolean;
  className?: string;
  setExpanded?: never;
  onExpand?: never;
  colorMode: ColorMode;
  hoveredItemCallback?: (item: string | undefined) => void;
  onHeightChange?: never;
};

export type InterfaceNavigationItemPropTypes =
  | InterfaceNavigationItemWithItems
  | InterfaceNavigationItemWithoutItems;

// --- Classes

const listClasses = cva([styles.list], {
  variants: {
    active: {
      false: '',
      true: styles.active,
    },
    menuVisible: {
      false: null,
      true: [styles.visible],
    },
  },
});

const iconClasses = cva([styles.icon], {
  variants: {
    active: {
      false: '',
      true: styles.active,
    },
  },
});

// --- Component

export const NavigationItem = ({
  text,
  items,
  link,
  expandableId,
  footer,
  className,
  setExpanded,
  onExpand,
  colorMode,
  hoveredItemCallback,
  onHeightChange,
}: InterfaceNavigationItemPropTypes): React.JSX.Element => {

  // --- Refs

  const lastReported = useRef<string | undefined>(undefined);
  const expandableRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const lastPointerType = useRef<string | null>(null);

  // --- Hooks

  const {
    menuVisible,
    toggleButtonAutofocus: toggleButtonAutofocusFromHover,
    onToggleClick: onToggleClickFromHover,
    onMouseEnter,
    onMouseLeave,
    handleBlur,
  } = useExpandOnHover();

  const {
    activeElement,
    onToggleClick,
    toggleButtonAutofocus,
    setActiveElement,
  } = useExpandOnClick();

  const breakpoint = useBreakpoint();

  const smallBreakpoint = breakpoint === 'zero' || breakpoint === 'small' || breakpoint === 'micro' || breakpoint === 'medium';

  // --- Effects
  const menuVisibleRef = useRef(menuVisible);

  /**
   * Syncs the local menuVisible state into a ref so that the
   * setExpanded effect below can read the current value without
   * including menuVisible in its dependency array (which would
   * cause a loop: effect fires -> calls onMouseLeave -> menuVisible
   * changes -> effect fires again -> ...).
   */
  useEffect(() => {
    menuVisibleRef.current = menuVisible;
  }, [menuVisible]);

  /**
   * React to changes of the setExpanded prop (controlled by the parent).
   * Small breakpoints: sync the click-expand state.
   * Large breakpoints (touch): open this item if it is the expanded one,
   * close it if another item got expanded or everything was collapsed.
   */
  useEffect(() => {
    setActiveElement(setExpanded);

    if (!smallBreakpoint && expandableId !== undefined) {
      if (setExpanded === expandableId) {
        onMouseEnter();
      } else if (menuVisibleRef.current) {
        onMouseLeave();
      }
    }
  }, [
    setExpanded,
    setActiveElement,
    smallBreakpoint,
    expandableId,
    onMouseEnter,
    onMouseLeave,
  ]);

  /**
   * Reports hover state changes to the parent Header component.
   * Only fires when the reported value actually changes to avoid
   * redundant parent re-renders.
   */
  useEffect(() => {
    const nextValue = menuVisible
      ? expandableId
      : undefined;

    if (hoveredItemCallback && nextValue !== lastReported.current) {
      hoveredItemCallback(nextValue);
      lastReported.current = nextValue;
    }
  }, [
    menuVisible,
    expandableId,
    hoveredItemCallback,
    lastReported,
  ]);

  // keep track of expanded heights
  useEffect(() => {
    if (!expandableRef.current || expandableId === undefined) {
      return;
    }

    const height = measureElementHeight(expandableRef.current);

    onHeightChange?.(expandableId, height);
  }, [
    expandableId,
    onHeightChange,
    items,
    expandableRef,
  ]);

  // --- Classes

  const menuClasses = cva([
    styles.expandableMenu,
    className,
    styles[colorMode],
  ], {
    variants: {
      footer: {
        false: '',
        true: styles.footer,
      },
    },
  });

  // --- Render

  let level1AriaCurrent;

  if (smallBreakpoint) {
    if (expandableId === activeElement) {
      level1AriaCurrent = true;
    }
  } else {
    level1AriaCurrent = undefined;
  }

  let hasSubNavigation = false;

  if (items && items?.length > 0) {
    hasSubNavigation = true;
  }

  return (
    <div
      data-testid='navigationItem'
      ref={rootRef}
      onPointerDown={(e: React.PointerEvent): void => {
        if (
          e.pointerType === 'mouse' ||
          smallBreakpoint ||
          !items
        ) {
          lastPointerType.current = null;

          return;
        }

        // Let taps inside the expanded sub-navigation pass through
        if (expandableRef.current?.contains(e.target as Node)) {
          return;
        }

        lastPointerType.current = e.pointerType;

        if (menuVisible) {
          onMouseLeave();
          onExpand?.(undefined);

          return;
        }

        onMouseEnter();
        onExpand?.(expandableId);
      }}
      onBlur={(evt) => {
        if (!smallBreakpoint) {
          handleBlur(evt, rootRef);
        }
      }}
      className={menuClasses({
        footer,
      })}
      // Hover is driven by pointer events restricted to a real mouse.
      // Touch interactions are handled in onPointerDown; the
      // compatibility mouse events browsers emit after a tap (incl. a
      // trailing mouseleave in Chromium) must not toggle the menu.
      onPointerEnter={smallBreakpoint
        ? undefined
        : (e: React.PointerEvent): void => {
          if (e.pointerType !== 'mouse') {
            return;
          }

          if (!footer) {
            if (items) {
              // Items with children use the expand on hover logic
              onMouseEnter();
            } else if (hoveredItemCallback) {
              // Items without children call the callback directly
              hoveredItemCallback('hovered');
            }
          }
        }}
      onPointerLeave={smallBreakpoint
        ? undefined
        : (e: React.PointerEvent): void => {
          if (e.pointerType !== 'mouse') {
            return;
          }

          if (!footer) {
            if (items) {
              // Items with children use the expand on hover logic
              onMouseLeave();
            } else if (hoveredItemCallback) {
              // Items without children call the callback directly
              hoveredItemCallback(undefined);
            }
          }
        }
      }
      onClick={(smallBreakpoint && expandableId
        ? (): void => {
          onToggleClick(expandableId);

          if (expandableId !== undefined) {
            const nextState = expandableId === activeElement
              ? undefined
              : expandableId;

            onExpand?.(nextState);
          }
        }
        : (e: React.MouseEvent<HTMLDivElement | HTMLButtonElement> | React.PointerEvent<HTMLDivElement | HTMLButtonElement>): void => {
          if (lastPointerType.current) {
            lastPointerType.current = null;

            return;
          }

          onToggleClickFromHover(e);
        }
      )}
    >
      <div
        className={styles.buttonWrapper}
      >

        {/* In the footer large viewport we don't want buttons or links */}
        {items && (footer && !smallBreakpoint) &&
          <SafeHtml
            className={styles.footerColumnTitle}
            as='p'
            html={text}
          />
        }

        {/* Render button */}
        {items && !(footer && !smallBreakpoint) &&
          <Button
            text={text}
            style={smallBreakpoint || footer
              ? 'textBright'
              : 'text'
            }
            colorMode={colorMode}
            element='button'
            className={styles.buttonLevel1}
            ariaCurrent={level1AriaCurrent}
            ariaExpanded={smallBreakpoint
              ? expandableId === activeElement
              : menuVisible
            }
            autoFocus={smallBreakpoint
              ? toggleButtonAutofocus
              : toggleButtonAutofocusFromHover
            }
          />
        }

        {/* Render link. In the footer large viewport, the link takes the
            place of the column title. */}
        {!items &&
          <Button
            text={text}
            style={smallBreakpoint || footer
              ? 'textBright'
              : 'text'
            }
            colorMode={colorMode}
            element='link'
            href={link}
            className={footer && !smallBreakpoint
              ? styles.footerColumnTitleLink
              : styles.buttonLevel1
            }
            prefetch={true}
          />
        }

        {(smallBreakpoint && hasSubNavigation) &&
          <Icon
            name='caretDown'
            className={iconClasses({
              active: expandableId === activeElement,
            })}
          />
        }

      </div>

      {/* Expandable content */}
      {hasSubNavigation &&
        <div
          ref={expandableRef}
          className={listClasses({
            active: smallBreakpoint && expandableId === activeElement,
            menuVisible: !smallBreakpoint && menuVisible,
          })}
          inert={smallBreakpoint
            ? expandableId !== activeElement
            : !menuVisible && !footer
          }
        >
          <ul
            className={styles.listWrapper}
            aria-label={items && (footer && !smallBreakpoint)
              ? text
              : undefined
            }
          >
            {items?.map((child, id) => (
              <li key={id}>
                <Button
                  text={child.text}
                  style={footer
                    ? 'textSmall'
                    : 'text'
                  }
                  colorMode={colorMode}
                  element='link'
                  href={child.link}
                  className={styles.item}
                  prefetch={true}
                />
              </li>
            ))}
          </ul>
        </div>
      }
    </div>
  );
};
