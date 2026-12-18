import { site, instagramUrl } from '../data/site';

export interface Crumb {
  name: string;
  /** Site-relative path, such as /tatuagem/. */
  path: string;
}

export interface GalleryImage {
  id: string;
  /** Site-relative URL of the image file. */
  src: string;
  alt: string;
}

interface Page {
  siteUrl: URL;
  canonical: string;
  title: string;
  description: string;
  /** Absolute URL of the business photo. */
  businessImage: string;
  breadcrumb?: Crumb[];
  /** Turns the page into an ImageGallery with one ImageObject per image. */
  gallery?: GalleryImage[];
}

/** JSON-LD graph for a page: the business, the website, the page and its images. */
export function toStructuredData(page: Page): object {
  const { siteUrl, canonical, breadcrumb, gallery } = page;
  const home = new URL('/', siteUrl).href;
  const businessId = `${home}#business`;
  const websiteId = `${home}#website`;
  const breadcrumbId = `${canonical}#breadcrumb`;
  const images = (gallery ?? []).map((image) => toImageObject(image, page, businessId));

  const business = {
    '@type': 'LocalBusiness',
    '@id': businessId,
    name: site.name,
    description: site.intro,
    url: home,
    image: page.businessImage,
    logo: new URL('/apple-touch-icon.png', siteUrl).href,
    telephone: `+${site.phone}`,
    address: { '@type': 'PostalAddress', ...site.address },
    sameAs: [instagramUrl(site.instagram.main), instagramUrl(site.instagram.tattoo)],
  };

  // Google takes the site name shown in results from this node.
  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: home,
    name: site.name,
    inLanguage: 'pt-BR',
    publisher: { '@id': businessId },
  };

  const webPage = {
    '@type': gallery ? 'ImageGallery' : 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: page.title,
    description: page.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': websiteId },
    about: { '@id': businessId },
    ...(breadcrumb && { breadcrumb: { '@id': breadcrumbId } }),
    ...(gallery && { associatedMedia: images.map((image) => ({ '@id': image['@id'] })) }),
  };

  const breadcrumbList = breadcrumb && {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: breadcrumb.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, siteUrl).href,
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [business, website, webPage, ...(breadcrumbList ? [breadcrumbList] : []), ...images],
  };
}

/** Credit and copyright let Google Images show the atelier as the author of each work. */
function toImageObject(image: GalleryImage, page: Page, businessId: string) {
  return {
    '@type': 'ImageObject',
    '@id': `${page.canonical}#${image.id}`,
    contentUrl: new URL(image.src, page.siteUrl).href,
    caption: image.alt,
    creator: { '@id': businessId },
    creditText: site.name,
    copyrightNotice: site.name,
  };
}
