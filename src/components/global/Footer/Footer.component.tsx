'use client';

import React, {
  useRef, useState,
} from 'react';
import { cva } from 'cva';
import styles from '@/components/global/Footer/Footer.module.scss';
import {
  InterfaceFooterContact,
  InterfaceFooterLegal,
  InterfaceFooterSocialLinks,
  InterfaceHeaderMetaNavigation,
  InterfaceHeaderNavigation,
} from '@/payload-types';

import { FooterContact } from '@/components/base/FooterContact/FooterContact';
import {
  InterfaceNavigationPropTypes, InterfaceNavigationSection, Navigation,
} from '@/components/base/Navigation/Navigation';
import {
  InterfaceMetanavItem, InterfaceMetanavPropTypes, Metanav,
} from '@/components/base/Metanav/Metanav';
import { FooterLogo } from '@/components/base/FooterLogo/FooterLogo';
import {
  InterfaceSocialLinksPropTypes, SocialLinks,
} from '@/components/base/SocialLinks/SocialLinks';
import { rte1ToPlaintext } from '@/utilities/rte1ToPlaintext';
import { rteToHtml } from '@/utilities/rteToHtml';
import { SafeHtml } from '@/components/base/SafeHtml/SafeHtml';
import {
  ConsentOverlayClient, type InterfaceConsentOverlayClientPropTypes,
} from '../ConsentOverlay/ConsentOverlay.client';
import { useScrollLock } from '@/hooks/useScrollLock';
import { openConsentOverlayEventName } from '@/components/helpers/cookies';
import { type InterfaceResolveMailtoAction } from '@/components/helpers/writeEmail';
import { useTranslations } from 'next-intl';

// A level 1 navigation entry which links to a page of this collection is
// the home link.
const homePageCollectionSlug = 'homePage';

export type InterfaceFooterComponentPropTypes = {
  consentOverlay: Omit<InterfaceConsentOverlayClientPropTypes, 'onClose' | 'onConsentGiven'>;
  // mail is stripped server-side (RenderFooter) so the address never
  // reaches the client. hasMail + tenantId drive the "write email"
  // button, which resolves the address on click via a server action.
  contact: Omit<InterfaceFooterContact, 'mail'>;
  dataPrivacyUrl: string;
  fg?: boolean;
  hasMail?: boolean;
  hideNavigation?: boolean;
  homeLink?: string;
  impressumUrl: string;
  legal: InterfaceFooterLegal;
  linkUrls: Record<string, string>;
  metaNav?: InterfaceHeaderMetaNavigation;
  navigation: InterfaceHeaderNavigation;
  resolveMailtoAction?: InterfaceResolveMailtoAction;
  socialLinks?: InterfaceFooterSocialLinks;
  structuredDataImage: string;
  structuredDataUrl: string;
  tenantId: string;
};

export const FooterComponent = ({
  consentOverlay,
  contact,
  dataPrivacyUrl,
  fg,
  hasMail,
  hideNavigation,
  legal,
  homeLink,
  impressumUrl,
  linkUrls,
  metaNav,
  navigation,
  resolveMailtoAction,
  socialLinks,
  structuredDataImage,
  structuredDataUrl,
  tenantId,
}: InterfaceFooterComponentPropTypes): React.JSX.Element => {
  const i18nA11y = useTranslations('a11y');
  const i18nLandmarks = useTranslations('landmarks');
  const overlayDialogRef = useRef<HTMLDialogElement>(null);
  const [
    isOverlayOpen,
    setIsOverlayOpen,
  ] = useState(false);

  // Aggregate copyright text with copyright sign and current year
  const today = new Date();
  const copyrightText = rteToHtml(legal.copyright);
  const legalCopyrightText = `© ${copyrightText} ${today.getFullYear()}`;

  // scroll lock when overlay is open
  useScrollLock(isOverlayOpen);

  // Listen for event to open overlay from ConsentBanner
  React.useEffect(() => {
    const handleOpenOverlay = (): void => {
      overlayDialogRef.current?.showModal();
      setIsOverlayOpen(true);
    };

    window.addEventListener(openConsentOverlayEventName, handleOpenOverlay);

    return (): void => {
      window.removeEventListener(openConsentOverlayEventName, handleOpenOverlay);
    };
  }, []);

  const footerClasses = cva([styles.footer], {
    variants: {
      fg: {
        false: undefined,
        true: [styles.fg],
      },
    },
  });

  const contactProps = {
    address1: {
      plain: rte1ToPlaintext(contact.address1),
      rte: rteToHtml(contact.address1),
    },
    address2: {
      plain: rte1ToPlaintext(contact.address2),
      rte: rteToHtml(contact.address2),
    },
    city: rte1ToPlaintext(contact.city),
    countryCode: rte1ToPlaintext(contact.countryCode),
    hasMail,
    imageUrl: structuredDataImage,
    phone: rte1ToPlaintext(contact.phone),
    poBox: rte1ToPlaintext(contact.poBox),
    resolveMailtoAction,
    tenantId,
    title: {
      plain: rte1ToPlaintext(contact.title),
      rte: rteToHtml(contact.title),
    },
    url: structuredDataUrl,
    zip: rte1ToPlaintext(contact.zipCode),
  };

  const metanavProps: InterfaceMetanavPropTypes = {
    colorMode: 'dark',
    items: metaNav?.metaLinks
      ? metaNav.metaLinks?.map((item) => {
        if (item.linkExternal) {
          const navItem: InterfaceMetanavItem = {
            link: item.linkExternal.externalLink || '',
            target: '_blank',
            text: rteToHtml(item.linkExternal.externalLinkText),
          };

          return navItem;
        }

        const documentId = item.linkInternal?.internalLink?.documentId;
        const href = documentId
          ? linkUrls[documentId] || ''
          : '';

        const navItem: InterfaceMetanavItem = {
          link: href,
          target: '_blank',
          text: rteToHtml(item.linkInternal?.linkText),
        };

        return navItem;

      })
      : [],
  };

  const legalProps: InterfaceMetanavPropTypes = {
    colorMode: 'dark',
    items: [
      {
        link: dataPrivacyUrl,
        target: '_self',
        text: rteToHtml(legal.dataPrivacy),
      },
      {
        link: impressumUrl,
        target: '_self',
        text: rteToHtml(legal.impressum),
      },
      {
        clickCallback: (): void => {
          overlayDialogRef.current?.showModal();
          setIsOverlayOpen(true);
        },
        text: rteToHtml(legal.cookieSettings),
      },
    ],
  };

  const socialLinkProps: InterfaceSocialLinksPropTypes = {
    items: socialLinks?.items
      ? socialLinks.items?.map((item) => ({
        icon: item.icon,
        link: item.externalLink,
        text: i18nA11y(`socialLinks.${item.icon}`),
      }))
      : [],
  };

  // The footer navigation is only shown if at least one level 1 entry
  // has sub-navigation entries and the authors did not hide it.
  const hasSubNavigation = navigation.navItems.some((navItem) => navItem.subNavItems && navItem.subNavItems.length > 0);
  const showNavigation = !hideNavigation && hasSubNavigation;

  const getLinkUrl = (documentId?: string | null): string => (documentId
    ? linkUrls[documentId] || ''
    : '');

  const navigationProps: InterfaceNavigationPropTypes = {
    colorMode: 'dark',
    footer: true,
    sections: navigation.navItems.map((navItem, index): InterfaceNavigationSection => {
      const text = rteToHtml(navItem.navItemText) || '';

      // level 1 with subnav items
      if (navItem.subNavItems && navItem.subNavItems.length > 0) {
        return {
          colorMode: 'dark',
          expandableId: `expandable-id-${index}`,
          footer: true,
          items: navItem.subNavItems.map((subnavItem) => ({
            link: getLinkUrl(subnavItem.navItemLink?.documentId),
            text: rteToHtml(subnavItem.navItemText),
          })),
          setExpanded: undefined,
          text,
        };
      }

      // level 1 without subnav items: rendered as a direct link.
      // Exception: the link to the home page is only shown on small
      // viewports.
      return {
        colorMode: 'dark',
        footer: true,
        hideOnLargeViewport: navItem.navItemLink?.slug === homePageCollectionSlug,
        link: getLinkUrl(navItem.navItemLink?.documentId),
        text,
      };
    }),
  };

  const logoProps = {
    link: '',
    linkText: '',
  };

  if (fg) {
    logoProps.linkText = i18nA11y('footerLogoLinkText');
    logoProps.link = homeLink || '/';
  }

  return (
    <footer
      aria-label={i18nLandmarks('footer')}
      className={footerClasses({
        fg: Boolean(fg),
      })}
    >
      <div className={styles.navWrapper}>
        <FooterContact
          {...contactProps}
          className={styles.contact}
        />

        {showNavigation &&
          <Navigation
            {...navigationProps}
            className={styles.navigation}
          />
        }
      </div>

      <div className={styles.meta}>
        {fg &&
          <FooterLogo
            {...logoProps}
            className={styles.footerLogo}
          />
        }
        <Metanav
          {...legalProps}
          className={styles.legal}
        />
        <Metanav
          {...metanavProps}
          className={styles.metanav}
        />

        <SafeHtml
          as='p'
          className={styles.copyright}
          html={legalCopyrightText}
        />

        {socialLinkProps.items.length > 0 &&
          <SocialLinks
            {...socialLinkProps}
            className={styles.socialLinks}
          />
        }

        <ConsentOverlayClient
          ref={overlayDialogRef}
          {...consentOverlay}
          onClose={(): void => {
            setIsOverlayOpen(false);
          }}
        />
      </div>

    </footer>
  );
};

