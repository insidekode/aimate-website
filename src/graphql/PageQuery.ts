export const StaticPageQuery = (
  slug: string
) => `*[_type == "pages" && slug.current == '${slug}'][0]{
  title,
  slug,
  heading,
  subHeading,
  content,
  seo{
    title,
    description,
    image
  }
}`;

export const SitemapQuery = `*[_type == "pages"]{
  slug,
  _updatedAt
}`;

export const AppPreviewsQuery = `*[_type == "home"][0]{
  appPreviews[]{
    previewImage,
    previewAltText
  }
}`;
