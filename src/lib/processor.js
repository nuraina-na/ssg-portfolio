/**
 * Processor Module - src/lib/processor.js
 * Processes parsed markdown into content objects with metadata and routing
 */

import path from 'path';
import logger from './logger.js';

/**
 * Determine content type from file path
 * @param {string} filePath - Relative path within content directory
 * @returns {string} Content type: 'blog', 'projects', or 'pages'
 */
export function getContentType(filePath) {
  if (filePath.includes('blog/')) return 'blog';
  if (filePath.includes('projects/')) return 'projects';
  if (filePath.includes('pages/')) return 'pages';
  return 'pages'; // Default to pages
}

/**
 * Calculate URL slug from file name
 * @param {string} fileName - File name (e.g., 'my-post.md')
 * @returns {string} URL slug (e.g., 'my-post')
 */
export function calculateSlug(fileName) {
  return path.basename(fileName, '.md');
}

/**
 * Calculate the URL route from file path and content type
 * @param {string} filePath - Relative file path within content
 * @param {string} contentType - Type of content
 * @returns {string} URL route (e.g., '/blog/my-post/')
 */
export function calculateRoute(filePath, contentType) {
  const slug = calculateSlug(filePath);

  switch (contentType) {
    case 'blog':
      return `/blog/${slug}/`;
    case 'projects':
      return `/projects/${slug}/`;
    case 'pages':
      return slug === 'home' ? '/' : `/${slug}/`;
    default:
      return `/${slug}/`;
  }
}

/**
 * Calculate output file path for generated HTML
 * @param {string} route - URL route
 * @param {string} outputDir - Output directory
 * @returns {string} File system path (e.g., 'dist/blog/my-post/index.html')
 */
export function calculateOutputPath(route, outputDir) {
  // Remove leading/trailing slashes and convert route to file path
  const routePath = route.replace(/^\/|\/$/g, '');
  const fileName = routePath ? `${routePath}/index.html` : 'index.html';
  return path.join(outputDir, fileName);
}

/**
 * Get the layout template for a content type
 * @param {Object} metadata - File metadata from frontmatter
 * @param {string} contentType - Type of content
 * @returns {string} Layout name
 */
export function getLayout(metadata, contentType) {
  // If frontmatter specifies layout, use it
  if (metadata.layout) return metadata.layout;

  // Otherwise, determine from content type
  switch (contentType) {
    case 'blog':
      return 'blog';
    case 'projects':
      return 'project';
    default:
      return 'default';
  }
}

/**
 * Process a parsed content item
 * @param {Object} parsed - Output from parser.parseMarkdown()
 * @param {string} filePath - Relative file path within content
 * @param {string} outputDir - Output directory
 * @returns {Object} Processed content with metadata and routing
 */
export function processContent(parsed, filePath, outputDir) {
  const { data, content, raw } = parsed;

  // Determine content type
  const contentType = getContentType(filePath);

  // Calculate slug and route
  const slug = calculateSlug(filePath);
  const route = calculateRoute(filePath, contentType);

  // Calculate output path
  const outputPath = calculateOutputPath(route, outputDir);

  // Get layout
  const layout = getLayout(data, contentType);

  // Combine into content object
  const processed = {
    // Metadata from frontmatter
    ...data,
    
    // Generated metadata
    slug,
    contentType,
    route,
    url: route,
    outputPath,
    layout,
    
    // Content
    html: content,
    markdown: raw,
    filePath
  };

  logger.debug(`Processed ${contentType}: ${slug} → ${route}`);

  return processed;
}

/**
 * Process multiple content items
 * @param {Object[]} parsedItems - Array from parser.parseMultiple()
 * @param {string[]} filePaths - Corresponding file paths
 * @param {string} outputDir - Output directory
 * @returns {Object[]} Processed content array
 */
export function processMultiple(parsedItems, filePaths, outputDir) {
  return parsedItems.map((parsed, index) => {
    try {
      return processContent(parsed, filePaths[index], outputDir);
    } catch (error) {
      logger.error(`Failed to process ${filePaths[index]}: ${error.message}`);
      return null;
    }
  }).filter(Boolean);
}

/**
 * Group processed content by type
 * @param {Object[]} processed - Array from processMultiple()
 * @returns {Object} Content grouped by type
 */
export function groupByType(processed) {
  const grouped = {
    blog: [],
    projects: [],
    pages: []
  };

  processed.forEach(item => {
    if (item.contentType in grouped) {
      grouped[item.contentType].push(item);
    }
  });

  // Sort blog posts by date (newest first)
  grouped.blog.sort((a, b) => {
    if (!a.date || !b.date) return 0;
    return new Date(b.date) - new Date(a.date);
  });

  return grouped;
}

export default {
  getContentType,
  calculateSlug,
  calculateRoute,
  calculateOutputPath,
  getLayout,
  processContent,
  processMultiple,
  groupByType
};
