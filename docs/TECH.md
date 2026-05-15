# Technical Specification Document (TECH.md)
## Static Site Generator Portfolio

**Version**: 1.0  
**Date**: May 15, 2026  
**Status**: Implementation Guide

---

## 1. Architecture Overview

### System Architecture
```
┌─────────────────────────────────────────────────────────────────┐
│                    Content & Templates                          │
│  ┌────────────────┐              ┌──────────────────────────┐  │
│  │  /content      │              │  /templates (src/)       │  │
│  │  ├── blog/     │              │  ├── layouts/            │  │
│  │  ├── projects/ │              │  ├── partials/           │  │
│  │  ├── pages/    │              │  └── helpers/            │  │
│  │  └── images/   │              └──────────────────────────┘  │
│  └────────────────┘                                             │
└─────────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                   SSG Build Engine                              │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────────────┐   │
│  │  Parser     │→ │  Processor   │→ │  Renderer           │   │
│  │  (Markdown) │  │  (Metadata)  │  │  (Handlebars)       │   │
│  └─────────────┘  └──────────────┘  └─────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                    Output Generation                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │
│  │  HTML Files  │  │  Assets      │  │  Directory Structure │ │
│  │  (dist/)     │  │  (CSS, JS)   │  │  (Mirrored)          │ │
│  └──────────────┘  └──────────────┘  └──────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                           ↓
                    Cloudflare Pages Deploy
```

---

## 2. Technology Stack

### Core Dependencies
```json
{
  "dependencies": {
    "marked": "^11.0.0",           // Markdown parser
    "gray-matter": "^4.0.0",       // Frontmatter parser (YAML/JSON)
    "handlebars": "^4.7.0",        // Template engine
    "fs-extra": "^11.0.0",         // File system utilities
    "glob": "^10.0.0"              // File globbing
  },
  "devDependencies": {
    "nodemon": "^3.0.0",           // Auto-reload for dev
    "concurrently": "^8.0.0"       // Run multiple npm scripts
  }
}
```

### Runtime Requirements
- Node.js 16+ (for ES6 modules support)
- NPM 7+
- Cloudflare account (for deployment)

---

## 3. Project Structure

### Directory Layout
```
ssg-portfolio/
├── src/                                # Source code (SSG engine)
│   ├── index.js                        # Entry point
│   ├── build.js                        # Main build orchestrator
│   ├── config.js                       # Configuration loader
│   │
│   ├── lib/                            # Core modules
│   │   ├── parser.js                   # Markdown/frontmatter parsing
│   │   ├── processor.js                # Content processing
│   │   ├── renderer.js                 # Template rendering
│   │   ├── fileSystem.js               # File I/O operations
│   │   └── logger.js                   # Logging utility
│   │
│   ├── templates/                      # Handlebars templates
│   │   ├── layouts/
│   │   │   ├── default.hbs             # Default page layout
│   │   │   ├── blog.hbs                # Blog post layout
│   │   │   └── project.hbs             # Project page layout
│   │   │
│   │   ├── partials/
│   │   │   ├── header.hbs              # Header component
│   │   │   ├── footer.hbs              # Footer component
│   │   │   ├── navigation.hbs          # Navigation menu
│   │   │   └── card.hbs                # Reusable card component
│   │   │
│   │   └── helpers/
│   │       ├── date.js                 # Date formatting helper
│   │       └── url.js                  # URL generation helper
│   │
│   └── cli/                            # CLI commands
│       ├── build.js                    # Build command
│       ├── serve.js                    # Development server
│       └── commands.js                 # Command registration
│
├── content/                            # Content (Markdown + Images)
│   ├── blog/
│   │   ├── first-post.md
│   │   └── second-post.md
│   ├── projects/
│   │   ├── project-one.md
│   │   └── project-two.md
│   ├── pages/
│   │   ├── about.md
│   │   ├── contact.md
│   │   └── home.md
│   └── images/
│       ├── blog/
│       │   └── first-post/
│       │       └── header.png
│       ├── projects/
│       │   └── project-one/
│       │       └── screenshot.png
│       └── pages/
│           └── home/
│               └── hero.png
│
├── dist/                               # Build output (Generated)
│   ├── index.html
│   ├── blog/
│   │   ├── first-post.html
│   │   └── second-post.html
│   ├── projects/
│   ├── pages/
│   ├── images/                         # Copied from content/images
│   └── css/
│       └── style.css
│
├── docs/                               # Development documentation
│   ├── PRD.md                          # Product Requirements
│   ├── TECH.md                         # This file
│   └── notes/
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 4. Build Pipeline

### Processing Flow

#### Phase 1: Discovery
```javascript
// 1. Scan content directory for markdown files
const files = globSync('content/**/*.md');

// 2. Categorize by type (blog, projects, pages)
const content = {
  blog: [],
  projects: [],
  pages: []
};
```

#### Phase 2: Parsing
```javascript
// 1. Read markdown file
const fileContent = fs.readFileSync('content/blog/article.md', 'utf8');

// 2. Extract frontmatter and content
const { data, content } = matter(fileContent);
// data: { title, date, author, description, tags }
// content: markdown body

// 3. Parse markdown to HTML
const html = marked(content);
```

#### Phase 3: Processing
```javascript
// 1. Determine route/URL
const route = calculateRoute(filePath);
// content/blog/my-article.md → /blog/my-article/

// 2. Process metadata
const metadata = {
  ...data,
  slug: 'my-article',
  category: 'blog',
  url: '/blog/my-article/',
  outputPath: 'dist/blog/my-article/index.html'
};

// 3. Process frontmatter data validation
validateMetadata(metadata);

// 4. Collect all processed content
contentMap[metadata.url] = {
  ...metadata,
  html,
  layout: data.layout || 'default'
};
```

#### Phase 4: Rendering
```javascript
// 1. Load Handlebars templates and register partials
const layouts = loadTemplates('src/templates/layouts');
const partials = loadTemplates('src/templates/partials');
registerPartials(partials);

// 2. Compile template
const template = Handlebars.compile(layouts[page.layout]);

// 3. Render HTML
const html = template({
  content: page.html,
  title: page.title,
  meta: page,
  // Global data available to all templates
  site: {
    title: 'My Portfolio',
    url: 'https://example.com'
  }
});

// 4. Write output file
ensureDir(page.outputPath);
fs.writeFileSync(page.outputPath, html);
```

#### Phase 5: Asset Copy
```javascript
// 1. Copy images from content/images to dist/images
copyDir('content/images/', 'dist/images/');

// 2. Copy static assets (CSS, JS, fonts)
copyDir('src/static/', 'dist/');

// 3. Update image paths if needed
// Convert: /images/blog/article/image.png
// To:      ../../../images/blog/article/image.png (relative)
// Or keep absolute for CDN
```

---

## 5. Content Processing

### Markdown Frontmatter Format

#### Blog Posts (`content/blog/*.md`)
```markdown
---
title: My First Blog Post
date: 2026-05-15
author: John Doe
description: A brief description of the post
tags: [javascript, ssg, web-dev]
layout: blog
---

# Content starts here

Your markdown content...
```

#### Projects (`content/projects/*.md`)
```markdown
---
title: Project Title
description: Project description
tags: [react, nodejs]
link: https://github.com/user/repo
featured: true
layout: project
---

Project details...
```

#### Pages (`content/pages/*.md`)
```markdown
---
title: About Me
layout: default
---

Page content...
```

### Required Metadata Fields
- `title` (string, required)
- `date` (ISO string, optional for pages)
- `layout` (string, defaults to 'default')
- `description` (string, optional)

### Optional Metadata Fields
- `author` (string)
- `tags` (array)
- `featured` (boolean)
- `link` (string)
- `customField` (any - available in templates)

---

## 6. Template System (Handlebars)

### Template Structure

#### Layouts (`src/templates/layouts/`)
Base HTML structure that wraps content

**default.hbs**
```handlebars
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>{{title}} - {{site.title}}</title>
  <meta name="description" content="{{description}}">
</head>
<body>
  {{> navigation}}
  
  <main class="content">
    {{{content}}}
  </main>
  
  {{> footer}}
</body>
</html>
```

**blog.hbs**
```handlebars
<!DOCTYPE html>
<html>
<head>
  <title>{{title}} - Blog</title>
  <meta name="description" content="{{description}}">
</head>
<body>
  {{> navigation}}
  
  <article class="blog-post">
    <header>
      <h1>{{title}}</h1>
      <time>{{formatDate date}}</time>
      <span class="author">By {{author}}</span>
    </header>
    
    <div class="blog-content">
      {{{content}}}
    </div>
    
    {{#if tags}}
    <footer class="tags">
      {{#each tags}}
        <span class="tag">{{this}}</span>
      {{/each}}
    </footer>
    {{/if}}
  </article>
  
  {{> footer}}
</body>
</html>
```

#### Partials (`src/templates/partials/`)
Reusable components included in layouts

**header.hbs**
```handlebars
<header class="site-header">
  <h1>{{site.title}}</h1>
</header>
```

**navigation.hbs**
```handlebars
<nav class="main-nav">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/blog/">Blog</a></li>
    <li><a href="/projects/">Projects</a></li>
  </ul>
</nav>
```

**card.hbs**
```handlebars
<div class="card {{class}}">
  <h3>{{title}}</h3>
  <p>{{description}}</p>
  <a href="{{link}}" class="btn">Read More</a>
</div>
```

#### Helpers (`src/templates/helpers/`)
Custom functions for template logic

**date.js**
```javascript
module.exports = function(date, format = 'YYYY-MM-DD') {
  // Format date using date library
  return formatDate(date, format);
};
```

**usage in template**
```handlebars
<time>{{formatDate date 'MMMM DD, YYYY'}}</time>
```

---

## 7. Image Handling

### Image Processing Pipeline

#### Input Structure
```
content/images/
├── blog/
│   └── my-article/
│       ├── header.png
│       └── diagram.jpg
├── projects/
│   └── project-name/
│       └── screenshot.png
└── pages/
    └── home/
        └── hero.jpg
```

#### Image References in Markdown
```markdown
![Article Header](/images/blog/my-article/header.png)

![Diagram](/images/blog/my-article/diagram.jpg)
```

#### Build Process
1. Parse image paths from rendered HTML
2. Verify images exist in `/content/images/`
3. Copy images to `/dist/images/` maintaining structure
4. (Optional) Optimize images (compress, resize)
5. Update references if necessary

#### Output Structure
```
dist/
├── images/
│   ├── blog/
│   │   └── my-article/
│   │       ├── header.png
│   │       └── diagram.jpg
│   ├── projects/
│   └── pages/
```

---

## 8. CLI Commands

### NPM Scripts

**package.json**
```json
{
  "scripts": {
    "build": "node src/cli/build.js",
    "dev": "nodemon --watch src --watch content --watch templates src/index.js",
    "serve": "npm run build && node src/cli/serve.js",
    "clean": "rimraf dist/",
    "prebuild": "npm run clean"
  }
}
```

### Build Command
```bash
npm run build

# What it does:
# 1. Clean dist/ directory
# 2. Read all markdown files from content/
# 3. Parse and process markdown
# 4. Render to HTML using Handlebars
# 5. Copy images from content/images/ to dist/images/
# 6. Copy static assets (CSS, JS) to dist/
# 7. Generate directory structure
# 8. Output summary to console
```

### Development Command
```bash
npm run dev

# What it does:
# 1. Start nodemon watching src/, content/, templates/
# 2. Rebuild on any file change
# 3. Display build summary
# 4. Ready for testing
```

### Serve Command
```bash
npm run serve

# What it does:
# 1. Run npm run build
# 2. Start local HTTP server on port 3000 (or configurable)
# 3. Serve dist/ directory
# 4. Auto-reload on changes (optional)
# 5. Open browser to http://localhost:3000
```

---

## 9. Configuration

### config.js
```javascript
module.exports = {
  // Input/Output
  contentDir: './content',
  templateDir: './src/templates',
  outputDir: './dist',
  
  // Markdown
  markdown: {
    breaks: true,
    gfm: true  // GitHub Flavored Markdown
  },
  
  // Site metadata (available in all templates)
  site: {
    title: 'My Portfolio',
    description: 'Web developer portfolio',
    author: 'John Doe',
    url: 'https://example.com'
  },
  
  // Build options
  build: {
    verbose: false,
    copyAssets: true,
    optimizeImages: false  // Future enhancement
  },
  
  // Server (dev)
  server: {
    port: 3000,
    autoReload: true
  }
};
```

---

## 10. Build Process Pseudocode

```javascript
// src/build.js
async function build() {
  try {
    // 1. Load configuration
    const config = loadConfig();
    console.log('Building site...');
    
    // 2. Clear output directory
    emptyDir(config.outputDir);
    
    // 3. Discover content files
    const files = findMarkdownFiles(config.contentDir);
    
    // 4. Parse and process content
    const pages = [];
    for (const file of files) {
      const page = parseMarkdown(file);
      processMetadata(page);
      pages.push(page);
    }
    
    // 5. Setup template engine
    registerPartials(config.templateDir + '/partials');
    registerHelpers(config.templateDir + '/helpers');
    
    // 6. Render all pages
    for (const page of pages) {
      const layout = loadLayout(page.layout);
      const html = renderTemplate(layout, page);
      writePage(page.outputPath, html);
    }
    
    // 7. Copy images
    copyDir(
      config.contentDir + '/images',
      config.outputDir + '/images'
    );
    
    // 8. Copy static assets
    copyDir(
      config.templateDir + '/../static',
      config.outputDir
    );
    
    // 9. Report results
    console.log(`✅ Build complete!`);
    console.log(`📁 Output: ${config.outputDir}`);
    console.log(`📄 Pages: ${pages.length}`);
    
  } catch (error) {
    console.error('❌ Build failed:', error);
    process.exit(1);
  }
}
```

---

## 11. Deployment to Cloudflare Pages

### Configuration

#### wrangler.toml
```toml
name = "ssg-portfolio"
type = "javascript"
main = "src/index.js"

[env.production]
```

#### Build Configuration (Cloudflare Dashboard)
- **Framework preset**: None (custom)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory**: `/` (or where package.json is)

### GitHub Workflow (Optional)
```yaml
# .github/workflows/deploy.yml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: cloudflare/pages-action@1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: ssg-portfolio
          directory: dist
```

---

## 12. Development Workflow

### Setting Up Local Development

```bash
# 1. Clone repository
git clone <repo>
cd ssg-portfolio

# 2. Install dependencies
npm install

# 3. Build the site
npm run build

# 4. Start development server
npm run dev

# 5. Open browser to http://localhost:3000
# Changes to markdown, templates, or images auto-rebuild
```

### Adding New Content

1. **Create markdown file** in appropriate folder:
   - Blog: `content/blog/my-post.md`
   - Project: `content/projects/my-project.md`
   - Page: `content/pages/my-page.md`

2. **Add frontmatter** with required metadata

3. **Write markdown content**

4. **Add images** (if needed):
   - Create folder: `content/images/blog/my-post/`
   - Add images: `content/images/blog/my-post/image.png`
   - Reference in markdown: `![alt](/images/blog/my-post/image.png)`

5. **Save file** - dev server auto-rebuilds

6. **View in browser** - changes visible at http://localhost:3000

### Modifying Templates

1. Edit templates in `src/templates/layouts/` or `src/templates/partials/`
2. Dev server detects changes and rebuilds
3. View updates in browser (may need manual refresh)

---

## 13. Error Handling & Logging

### Logger Module
```javascript
// src/lib/logger.js
const logger = {
  info: (msg) => console.log(`ℹ️  ${msg}`),
  success: (msg) => console.log(`✅ ${msg}`),
  warn: (msg) => console.warn(`⚠️  ${msg}`),
  error: (msg) => console.error(`❌ ${msg}`),
  debug: (msg) => (DEBUG && console.log(`🐛 ${msg}`))
};
```

### Error Cases to Handle
- Missing required frontmatter fields
- Invalid markdown syntax
- Missing image references
- Invalid layout specified
- File system errors (permissions, disk space)
- Template compilation errors
- Invalid configuration

---

## 14. Performance Considerations

### Optimization Strategies
- **Caching**: Cache parsed markdown AST between builds
- **Incremental builds**: Only rebuild changed files (future enhancement)
- **Image optimization**: Compress/resize on build (future enhancement)
- **Minification**: Minify HTML/CSS/JS output (future enhancement)

### Current Targets (v1.0)
- Build time < 5 seconds for ~100 pages
- Generated files size minimal (no bloat)
- Template compilation fast

---

## 15. Future Enhancements

### v2.0 Candidates
- Tagging and categorization system
- RSS feed generation
- Image optimization
- Syntax highlighting for code blocks
- Mobile-responsive template system
- Theme system
- Incremental builds
- Markdown preview in VS Code

---

## Appendix: Dependencies Reference

### marked (v11.0.0)
Fast markdown parser
```javascript
const marked = require('marked');
const html = marked.parse('# Hello\n\nWorld');
```

### gray-matter (v4.0.0)
Extract YAML/JSON frontmatter
```javascript
const matter = require('gray-matter');
const { data, content } = matter(fileContent);
// data: frontmatter object
// content: remaining markdown
```

### handlebars (v4.7.0)
Logic-less templates
```javascript
const Handlebars = require('handlebars');
const template = Handlebars.compile('Hello {{name}}');
const html = template({ name: 'World' });
```

### fs-extra (v11.0.0)
Enhanced file system operations
```javascript
const fs = require('fs-extra');
await fs.copy('src', 'dest');
await fs.ensureDir('path/to/dir');
```

### glob (v10.0.0)
File pattern matching
```javascript
const { globSync } = require('glob');
const files = globSync('content/**/*.md');
```

---

**Document Version**: 1.0  
**Last Updated**: May 15, 2026  
**Next Review**: After Phase 2 (Core Development)
