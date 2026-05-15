/**
 * Renderer Module - src/lib/renderer.js
 * Renders HTML using Handlebars templates with partials and helpers
 */

import Handlebars from 'handlebars';
import { readFileSync, readdirSync } from 'fs';
import path from 'path';
import logger from './logger.js';

/**
 * Load all template files from a directory
 * @param {string} dir - Directory path
 * @returns {Object} { fileName: templateContent }
 */
function loadTemplatesFromDir(dir) {
  const templates = {};
  try {
    const files = readdirSync(dir);
    files.forEach(file => {
      if (file.endsWith('.hbs')) {
        const key = file.replace('.hbs', '');
        const filePath = path.join(dir, file);
        templates[key] = readFileSync(filePath, 'utf8');
      }
    });
  } catch (error) {
    logger.warn(`Could not load templates from ${dir}: ${error.message}`);
  }
  return templates;
}

/**
 * Setup Handlebars engine
 * Register partials, helpers, and layouts
 * @param {string} templateDir - Path to templates directory
 * @returns {Promise<Object>} { compile, layouts, compiled }
 */
export async function setupHandlebars(templateDir) {
  const layoutsDir = path.join(templateDir, 'layouts');
  const partialsDir = path.join(templateDir, 'partials');
  const helpersDir = path.join(templateDir, 'helpers');

  // Load layouts
  const layouts = loadTemplatesFromDir(layoutsDir);
  logger.info(`Loaded ${Object.keys(layouts).length} layouts`);

  // Load and register partials
  const partials = loadTemplatesFromDir(partialsDir);
  Object.entries(partials).forEach(([name, content]) => {
    Handlebars.registerPartial(name, content);
  });
  logger.info(`Registered ${Object.keys(partials).length} partials`);

  // Load and register helpers
  try {
    // Import and register date helper
    try {
      const dateHelper = await import('../templates/helpers/date.js');
      if (dateHelper.default) {
        Handlebars.registerHelper('formatDate', dateHelper.default);
      }
    } catch (error) {
      logger.warn(`Could not load date helper: ${error.message}`);
    }

    // Import and register URL helper
    try {
      const urlHelper = await import('../templates/helpers/url.js');
      if (urlHelper.default) {
        Handlebars.registerHelper('generateUrl', urlHelper.default);
      }
    } catch (error) {
      logger.warn(`Could not load url helper: ${error.message}`);
    }

    logger.info(`Registered helpers`);
  } catch (error) {
    logger.warn(`Could not load helpers: ${error.message}`);
  }

  // Compile and return
  return {
    compile: (templateName) => {
      if (!layouts[templateName]) {
        throw new Error(`Layout '${templateName}' not found`);
      }
      return Handlebars.compile(layouts[templateName]);
    },
    layouts,
    registerPartial: Handlebars.registerPartial,
    registerHelper: Handlebars.registerHelper
  };
}

/**
 * Render a content item with its layout
 * @param {Object} page - Processed content object
 * @param {Object} engine - From setupHandlebars()
 * @param {Object} globalData - Global site data
 * @returns {string} Rendered HTML
 */
export function renderPage(page, engine, globalData = {}) {
  try {
    // Get template
    const template = engine.compile(page.layout);

    // Prepare data for template
    const data = {
      ...page,
      site: globalData.site || {},
      content: page.html // Handlebars uses triple braces to render HTML
    };

    // Render
    const html = template(data);
    logger.debug(`Rendered: ${page.slug}`);

    return html;
  } catch (error) {
    logger.error(`Failed to render ${page.slug}: ${error.message}`);
    throw error;
  }
}

/**
 * Render multiple pages
 * @param {Object[]} pages - Processed content array
 * @param {Object} engine - From setupHandlebars()
 * @param {Object} globalData - Global site data
 * @returns {Object[]} Array of { page, html }
 */
export function renderMultiple(pages, engine, globalData) {
  return pages.map(page => {
    try {
      const html = renderPage(page, engine, globalData);
      return { page, html };
    } catch (error) {
      logger.error(`Skipping render: ${page.slug}`);
      return null;
    }
  }).filter(Boolean);
}

export default {
  setupHandlebars,
  renderPage,
  renderMultiple
};
