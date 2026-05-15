/**
 * Configuration for SSG Portfolio
 * Customize these settings to match your project needs
 */

export default {
  // Input/Output Directories
  contentDir: './content',
  templateDir: './src/templates',
  outputDir: './dist',
  staticDir: './src/static',

  // Markdown Parser Options
  markdown: {
    breaks: true,           // Convert line breaks to <br>
    gfm: true              // GitHub Flavored Markdown
  },

  // Site Metadata (available in all templates)
  site: {
    title: 'My Portfolio',
    description: 'Web developer portfolio built with SSG',
    author: 'Your Name',
    url: 'https://example.com',
    language: 'en'
  },

  // Build Options
  build: {
    verbose: false,        // Show detailed build logs
    copyAssets: true,      // Copy images and static files
    optimizeImages: false  // Future: compress images on build
  },

  // Development Server Options
  server: {
    port: 3000,
    host: 'localhost',
    autoReload: true       // Auto-reload browser on changes
  },

  // Content Configuration
  content: {
    // Date format for blog posts (used in templates)
    dateFormat: 'MMMM DD, YYYY',
    // Supported content types and their layouts
    types: {
      blog: {
        folder: 'blog',
        layout: 'blog',
        route: '/blog/:slug/'
      },
      projects: {
        folder: 'projects',
        layout: 'project',
        route: '/projects/:slug/'
      },
      pages: {
        folder: 'pages',
        layout: 'default',
        route: '/:slug/'
      }
    }
  },

  // Image Configuration
  images: {
    sourceDir: 'images',   // Relative to contentDir
    outputDir: 'images',   // Relative to outputDir
    supportedFormats: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg']
  }
};
