import 'server-only';
import React from 'react';
import { TypedLocale } from 'payload';
import {
  Footer, InterfaceFooterPropTypes,
} from '@/components/global/Footer/Footer';
import { preRenderConsentOverlayProps } from '@/components/global/ConsentOverlay/ConsentOverlay.server';
import { getLocale } from 'next-intl/server';
import { getPayloadCached } from '@/utilities/getPayloadCached';
import { CMSConfigError } from '@/app/(frontend)/utilities/CMSConfigError';
import {
  getTenantById, getTenantHomeUrl,
} from '@/utilities/tenant';
import { getServerSideURL } from '@/utilities/getUrl';
import { rte1ToPlaintext } from '@/utilities/rte1ToPlaintext';
import { resolveMailto } from '@/app/actions/resolveMailto';

type InterfaceFooterRendererProps = {
  tenant: string;
}

export const RenderFooter = async ({
  tenant,
}: InterfaceFooterRendererProps): Promise<React.JSX.Element> => {
  const payload = await getPayloadCached();
  const locale = (await getLocale()) as TypedLocale;
  const tenantObject = await getTenantById({
    id: tenant,
  });
  const fg = tenantObject.slug !== 'sagw';

  // get host origin
  const origin = getServerSideURL()
    .replace(/\/+$/u, '');

  // get footer data
  const footerData = await payload.find({
    collection: 'footer',
    depth: 1,
    limit: 1,
    locale,
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (!footerData.docs || footerData.docs.length !== 1) {
    return <CMSConfigError message='No footer data' />;
  }

  // get header data
  const headerData = await payload.find({
    collection: 'header',
    depth: 1,
    limit: 1,
    locale,
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (!headerData.docs || headerData.docs.length !== 1) {
    return <CMSConfigError message='No header data' />;
  }

  // get nav data
  const navData = headerData.docs[0].navigation;

  if (!navData || navData.navItems.length < 1) {
    return <CMSConfigError message='No nav items in header data' />;
  }

  // get metanav data
  const metanavData = headerData.docs[0].metanavigation;

  // get footer contact data. The mail address is stripped here so it
  // never reaches the client (it would otherwise be part of the RSC
  // payload); it is resolved on click via the resolveMailto server action.
  const {
    mail: footerContactMail,
    ...footerContactData
  } = footerData.docs[0].contact;

  if (!footerContactData.title || !footerContactData.address1 || !footerContactData.countryCode || !footerContactData.zipCode || !footerContactData.city) {
    return <CMSConfigError message='Footer Contact data incomplete' />;
  }

  // get footer legal data
  const footerLegalData = footerData.docs[0].legal;

  if (!footerLegalData.dataPrivacy || !footerLegalData.impressum || !footerLegalData.copyright) {
    return <CMSConfigError message='Footer Legal data incomplete' />;
  }

  // get footer data-privacy page
  const footerDataPrivacyPage = await payload.find({
    collection: 'dataPrivacyPage',
    depth: 1,
    limit: 1,
    locale,
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (!footerDataPrivacyPage || footerDataPrivacyPage.docs.length !== 1) {
    return <CMSConfigError message='Data Privacy page missing' />;
  }

  // get footer impressum page
  const footerImpressumPage = await payload.find({
    collection: 'impressumPage',
    depth: 1,
    limit: 1,
    locale,
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (!footerImpressumPage || footerImpressumPage.docs.length !== 1) {
    return <CMSConfigError message='Impressum page missing' />;
  }

  // get consent data
  const consentCollectionData = await payload.find({
    collection: 'consent',
    depth: 1,
    limit: 1,
    locale,
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (!consentCollectionData || consentCollectionData.docs.length !== 1) {
    return <CMSConfigError message='No consent Data' />;
  }

  const [consentData] = consentCollectionData.docs;

  // Pre-render ConsentOverlay props
  const consentOverlayProps = await preRenderConsentOverlayProps(consentData.overlay);

  const footerProps: InterfaceFooterPropTypes = {
    consentOverlay: consentOverlayProps,
    contact: footerContactData,
    dataPrivacyPageId: footerDataPrivacyPage.docs[0].id,
    fg,
    hasMail: Boolean(rte1ToPlaintext(footerContactMail)),
    hideNavigation: footerData.docs[0].hideNavigation === true,
    homeLink: `${origin}/${locale}`,
    impressumPageId: footerImpressumPage.docs[0].id,
    legal: footerLegalData,
    metaNav: metanavData,
    navigation: navData,
    resolveMailtoAction: resolveMailto,
    socialLinks: footerData.docs[0].socialLinks,
    structuredDataImage: `${getServerSideURL()}/favicons/${tenantObject.slug}/${tenantObject.slug}-logo.svg`,
    structuredDataUrl: `${getServerSideURL()}${getTenantHomeUrl({
      locale,
      tenantSlug: tenantObject.slug,
    })}`,
    tenantId: tenant,
  };

  return (
    <Footer
      {...footerProps}
    />
  );
};
