# Product Requirements Document (PRD)
## Static Site Generator Portfolio

**Version**: 1.0  
**Date**: May 15, 2026  
**Status**: In Planning

---

## 1. Executive Summary

The Static Site Generator (SSG) Portfolio is a custom-built JavaScript and NPM-based tool designed to generate a portfolio website from markdown content. It enables quick and efficient management of portfolio projects, blog articles, and other website content without requiring a database or complex backend infrastructure.

---

## 2. Goals & Objectives

### Primary Goals
- Create a fast, lightweight portfolio website from markdown files
- Maintain clean separation between content and development documentation
- Enable easy maintenance and updates of portfolio content
- Provide a scalable foundation for future website features

### Objectives
- Build a custom SSG with JavaScript/Node.js
- Support markdown-based content for blog posts and projects
- Generate static HTML files ready for deployment
- Maintain organized folder structure for content and documentation

---

## 3. Product Scope

### In Scope
- Static HTML generation from markdown files
- Portfolio content management (blog posts, projects)
- Development documentation system
- Simple configuration for site generation

### Out of Scope (v1.0)
- Backend API or database
- User authentication
- Real-time content updates
- Dynamic form handling
- Admin dashboard

---

## 4. Folder Structure & Organization

### Content Organization
```
ssg-portfolio/
├── content/                    # Website content (to be generated to HTML)
│   ├── blog/                  # Blog articles
│   ├── projects/              # Portfolio projects
│   ├── pages/                 # Static pages
│   └── images/                # All website images
│       ├── blog/              # Blog images (optional nesting)
│       ├── projects/          # Project images (optional nesting)
│       └── pages/             # Page images (optional nesting)
├── docs/                       # Development documentation
│   ├── PRD.md                 # This document
│   ├── TECH.md                # Technical specifications
│   └── notes/                 # Additional planning docs
├── github/
│   └── copilot-instructions.md # Project guidelines
└── [src]/                      # Source code (to be created)
```

### Content Types

#### `/content` - Website Content
- **Blog Articles**: Markdown files with date-based naming
- **Projects**: Portfolio project descriptions with metadata
- **Pages**: Static pages (about, contact, etc.)
- **Images**: All website images (PNG, JPG, GIF, WebP, etc.)
  - Organized in optional nested folders (`images/blog/`, `images/projects/`, etc.)
  - Referenced in markdown as `/images/...` or `/images/subfolder/...`
  - Copied to output directory during build

#### `/docs` - Development Documentation
- **PRD.md**: Product requirements and planning
- **TECH.md**: Technical architecture and specifications
- **ARCHITECTURE.md**: System design and data flow
- **Development notes**: Implementation guides and decisions

---

## 5. Key Features

### v1.0 - MVP
1. **Markdown to HTML Conversion**
   - Parse markdown files from `/content`
   - Generate static HTML pages
   - Support for standard markdown syntax

2. **Content Organization**
   - Blog/article structure
   - Project portfolio management
   - Metadata/frontmatter support

3. **Site Generation**
   - Build command to generate entire site
   - Output to distribution folder
   - Support for templating with Handlebars
   - Reusable partials for navigation, headers, footers
   - Component-based layout system

4. **Documentation System**
   - Development docs in `/docs`
   - Clear project guidelines
   - Configuration documentation

### Future Enhancements (v2.0+)
- Tagging and categorization system
- RSS feed generation
- Image optimization
- Syntax highlighting for code blocks
- Mobile-responsive templates
- Theme system

---

## 6. Technical Requirements

### Technology Stack
- **Language**: JavaScript (Node.js)
- **Package Manager**: NPM
- **Build Tool**: Custom NPM scripts
- **Markdown Parser**: TBD (e.g., marked, gray-matter)
- **Templating**: Handlebars

### Development Environment
- Node.js 16+
- NPM 7+
- Git for version control
- VS Code with Copilot

### Output
- Static HTML files
- CSS stylesheets
- Assets (images, fonts, etc.)
- Ready for deployment to Cloudflare Pages
- Compatible with Cloudflare Pages build requirements

---

## 7. Content Requirements

### Markdown Format
- All content stored in `.md` files
- Support for frontmatter metadata (YAML/JSON)
- Standard markdown syntax for formatting

### Metadata
- Article title
- Creation/publication date
- Author information
- Tags/categories
- Description/summary

### Content Validation
- Validate markdown syntax
- Check for required metadata fields
- Warn on missing or invalid content
- Verify image references are valid

### Image Handling
- **Location**: `/content/images/` directory
- **Organization**: Optional nested folders (e.g., `images/blog/article-name/`, `images/projects/`)
- **Supported Formats**: PNG, JPG, GIF, WebP, SVG
- **References in Markdown**: 
  - Absolute: `![alt](/images/filename.png)`
  - Nested: `![alt](/images/blog/article-name/filename.png)`
- **Build Process**: Images copied to output directory, maintaining folder structure

---

## 8. Success Criteria

### Functional
- ✅ SSG successfully generates HTML from markdown
- ✅ Content organization system works as planned
- ✅ Build process is simple and automated
- ✅ Documentation is clear and maintainable

### Performance
- Website loads quickly (static files)
- Build time < 5 seconds for initial generation
- Generated site is SEO-friendly

### User Experience
- Easy to add new content (just create markdown files)
- Clear folder structure
- Minimal configuration needed

### Maintainability
- Code is well-documented
- Development docs are kept up-to-date
- Clear separation of concerns

---

## 9. Deployment

### Platform: Cloudflare Pages

**Deployment Target**: Cloudflare Pages  
**Prerequisites**:
- Cloudflare account with domain
- Git repository (GitHub, GitLab, Gitea)
- Build environment: Node.js 16+

**Build Configuration**:
- Build command: `npm run build` (outputs to specified directory)
- Output directory: `dist/` or `public/` (TBD)
- Environment: Node.js
- Triggers: Automatic on git push to main branch

**Key Considerations**:
- Zero configuration needed for most Cloudflare Pages features
- Automatic HTTPS and CDN distribution
- Supports environment variables for configuration
- Build logs available in Cloudflare dashboard
- Free tier available with generous limits

**Deployment Steps** (documented in deployment guide):
1. Push source code to Git repository
2. Connect repository to Cloudflare Pages
3. Configure build settings
4. Deploy and monitor

---

## 10. Constraints & Assumptions

### Constraints
- Must use JavaScript/Node.js
- Must use NPM as package manager
- Content must be markdown-based
- No external API dependencies initially

### Assumptions
- Users are comfortable with markdown and CLI
- Static site hosting is available
- Content volume is manageable (< 1000 articles)
- No real-time collaboration needed

---

## 11. Timeline & Milestones

### Phase 1: Planning & Setup
- Define project structure ✅
- Create PRD and TECH documentation
- Set up repository and NPM package

### Phase 2: Core Development
- Build markdown parser
- Implement template system
- Create site generation logic
- Build NPM scripts for build/serve

### Phase 3: Content & Testing
- Create sample content
- Test generation pipeline
- Document usage

### Phase 4: Deployment
- Configure for Cloudflare Pages
- Set up build configuration (wrangler.toml / build scripts)
- Create Cloudflare Pages deployment guide
- Initial release

---

## 12. Risks & Mitigation

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|-----------|
| Markdown parser complexity | High | Medium | Use established libraries (marked, gray-matter) |
| Performance at scale | Medium | Low | Optimize builds, implement caching |
| Content organization changes | Medium | Medium | Keep structure flexible, document well |
| Limited customization | Medium | Medium | Plan for theme system in v2 |

---

## 13. Next Steps

1. **Create TECH.md** - Define technical architecture and implementation approach
2. **Set up NPM project** - Initialize package.json and dependencies
3. **Create sample content** - Add sample markdown files
4. **Implement core generator** - Build the SSG engine
5. **Add CLI commands** - Create build and development scripts

---

## 14. Appendix: Decision Log

### May 15, 2026
- ✅ Decided to use markdown for all content
- ✅ Established folder structure: `/content` for website, `/docs` for development
- ✅ Chose JavaScript/NPM as tech stack
- ✅ Created copilot-instructions.md with project guidelines
- ✅ Removed from scope: plugin system, multi-language support, search, sitemap generation
- ✅ Selected Cloudflare Pages as deployment platform
- ✅ Selected Handlebars as templating engine with partials/components support
- ✅ Centralized image storage in `/content/images/` with optional nested folder organization
