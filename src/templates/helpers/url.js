/**
 * URL Helper - src/templates/helpers/url.js
 * Generate URLs for navigation and links
 */

export default function generateUrl(slug, type = 'page') {
  if (!slug) return '/';

  // Remove leading/trailing slashes
  const cleanSlug = slug.replace(/^\/|\/$/g, '');

  switch (type) {
    case 'blog':
      return `/blog/${cleanSlug}/`;
    case 'project':
    case 'projects':
      return `/projects/${cleanSlug}/`;
    case 'page':
    default:
      return cleanSlug === 'home' ? '/' : `/${cleanSlug}/`;
  }
}
