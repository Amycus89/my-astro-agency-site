# Graph Report - .  (2026-08-30)

## Corpus Check
- Corpus is ~2,587 words - fits in a single context window. You may not need a graph.

## Summary
- 188 nodes · 201 edges · 21 communities (14 shown, 7 thin omitted)
- Extraction: 91% EXTRACTED · 8% INFERRED · 1% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Dev Build Tooling
- WordPress Content Data
- Site Shell and Header
- Package Metadata
- Blog Routes
- Astro Documentation
- Default Astro Welcome
- Starter Documentation
- WordPress Page SEO
- TypeScript Configuration
- Astro Tailwind Dependencies
- Astro Logo Assets
- Vite Tailwind Configuration
- Left Gradient Asset
- Right Gradient Asset
- Legacy WordPress Types
- Favicon Asset
- Background Overlay Asset
- VS Code Extension

## God Nodes (most connected - your core abstractions)
1. `my-astro-agency-site Package` - 12 edges
2. `Astro Package` - 11 edges
3. `fetchWPGraphQL()` - 10 edges
4. `Welcome component` - 9 edges
5. `Astro Documentation` - 8 edges
6. `Astro Documentation` - 8 edges
7. `postsCollection` - 7 edges
8. `initSmartHeader()` - 7 edges
9. `Layout component` - 7 edges
10. `Header component` - 6 edges

## Surprising Connections (you probably didn't know these)
- `npm install Command` --references--> `my-astro-agency-site Package`  [INFERRED]
  README.md → package.json
- `Astro Documentation` --conceptually_related_to--> `Astro Package`  [INFERRED]
  AGENTS.md → package.json
- `Astro Documentation` --conceptually_related_to--> `Astro Package`  [INFERRED]
  CLAUDE.md → package.json
- `astro dev --background Command` --references--> `Astro Package`  [EXTRACTED]
  AGENTS.md → package.json
- `astro dev --background Command` --references--> `Astro Package`  [EXTRACTED]
  CLAUDE.md → package.json

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Astro Starter Project Tree** — readme_project_structure, readme_public_directory, readme_src_directory, readme_assets_directory, readme_components_directory, readme_layouts_directory, readme_pages_directory, readme_package_json [EXTRACTED 1.00]
- **Development Server Workflow** — vscode_launch_development_server, package_dev_script, agents_background_astro_dev_command, claude_background_astro_dev_command [INFERRED 0.75]
- **Scroll-responsive header flow** — header_header, header_initsmartheader, header_smart_header, header_requestanimationframe, header_domclasslist [EXTRACTED 1.00]
- **Welcome landing-page structure** — welcome_welcome, welcome_hero_section, welcome_resource_links, welcome_news_card, welcome_responsivelandinglayout [EXTRACTED 1.00]
- **WordPress posts ingestion flow** — src_content_config_postscollection, content_config_getallposts, src_lib_wpgraphql_fetchwpgraphql, src_content_config_postschema, content_config_collections [EXTRACTED 1.00]
- **Headless blog posts listing-to-detail flow** — src_pages_index_postscollection, src_pages_index_sortedposts, src_pages_index_readmorelink, src_pages_blog_slug_getstaticpaths, src_pages_blog_slug_postdata [EXTRACTED 1.00]
- **WordPress URI fetch and render flow** — src_pages_uri, src_pages_uri_getpagedata, src_pages_uri_pageresponse, src_pages_uri_seofullhead, src_pages_uri_404redirect [EXTRACTED 1.00]
- **Astro Logo Components** — src_assets_astro_logo, src_assets_astro_mark, src_assets_astro_wordmark [EXTRACTED 1.00]
- **Abstract Gradient Background Composition** — src_assets_background_abstract_gradient_background, src_assets_background_left_gradient_blob, src_assets_background_right_gradient_blob, src_assets_background_translucent_overlay [EXTRACTED 1.00]

## Communities (21 total, 7 thin omitted)

### Community 0 - "Dev Build Tooling"
Cohesion: 0.09
Nodes (30): astro dev --background Command, Background-Mode Development Server Instruction, astro dev --background Command, Background-Mode Development Server Instruction, Astro Package, npm run astro Script, npm run build Script, npm run dev Script (+22 more)

### Community 1 - "WordPress Content Data"
Cohesion: 0.12
Nodes (19): Astro content collection, collections export, GetAllPosts GraphQL query, collections, postSchema, postsCollection, fetchWPGraphQL(), Embedded featured media shape (+11 more)

### Community 2 - "Site Shell and Header"
Cohesion: 0.11
Nodes (19): Footer component, ScriptNorth, Event listener registration, astro:page-load event, Header transform class updates, GeneratePress, Header component, initSmartHeader() (+11 more)

### Community 3 - "Package Metadata"
Cohesion: 0.12
Nodes (15): allowScripts, esbuild, devDependencies, @tailwindcss/typography, engines, node, name, scripts (+7 more)

### Community 4 - "Blog Routes"
Cohesion: 0.21
Nodes (12): getStaticPaths(), WordPress Gutenberg markup, Blog post data, post.id to slug mapping, Blog post props, posts content collection for blog paths, Posts loader, Descending post-date sort (+4 more)

### Community 5 - "Astro Documentation"
Cohesion: 0.14
Nodes (14): Astro Components Guide, Astro Documentation, Content Collections Guide, Framework Components Guide, Internationalization Guide, Adding Pages, Dynamic Routes, or Middleware Guide, Astro Styling Guide, Astro Components Guide (+6 more)

### Community 6 - "Default Astro Welcome"
Cohesion: 0.15
Nodes (13): Advanced routing, AI agent support, Astro 7.0, Astro Discord, Astro documentation, Astro framework, Hero section, Astro news card (+5 more)

### Community 7 - "Starter Documentation"
Cohesion: 0.17
Nodes (12): src/assets Directory, Astro Discord Server, Astro Basics Scaffold Command, Astro Starter Kit: Basics, src/components Directory, src/layouts Directory, package.json File, src/pages Directory (+4 more)

### Community 8 - "WordPress Page SEO"
Cohesion: 0.20
Nodes (8): Missing-page 404 redirect branch, formattedUri, GET_PAGE_DATA GraphQL query, nodeByUri GraphQL field, Page GraphQL inline fragment, WordPress page response, seo.fullHead metadata, Yoast/RankMath SEO tags

### Community 9 - "TypeScript Configuration"
Cohesion: 0.25
Nodes (7): **/*, astro/tsconfigs/strict, .astro/types.d.ts, dist, exclude, extends, include

### Community 10 - "Astro Tailwind Dependencies"
Cohesion: 0.29
Nodes (7): astro, dependencies, astro, tailwindcss, @tailwindcss/vite, tailwindcss, @tailwindcss/vite

### Community 11 - "Astro Logo Assets"
Cohesion: 0.40
Nodes (5): Magenta Gradient Accent, Astro Logo, Astro Mark, Astro Wordmark, Abstract Gradient Background

## Ambiguous Edges - Review These
- `postsCollection` → `WPPost interface`  [AMBIGUOUS]
  src/content.config.ts · relation: shares_data_with
- `Smart header DOM element` → `overlayHeader prop`  [AMBIGUOUS]
  src/layouts/Layout.astro · relation: conceptually_related_to
- `post.id to slug mapping` → `Posts loader`  [AMBIGUOUS]
  src/pages/blog/[slug].astro · relation: references

## Knowledge Gaps
- **90 isolated node(s):** `name`, `type`, `version`, `node`, `dev` (+85 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `postsCollection` and `WPPost interface`?**
  _Edge tagged AMBIGUOUS (relation: shares_data_with) - confidence is low._
- **What is the exact relationship between `Smart header DOM element` and `overlayHeader prop`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `post.id to slug mapping` and `Posts loader`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **Why does `Astro Package` connect `Dev Build Tooling` to `Astro Documentation`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `fetchWPGraphQL()` connect `WordPress Content Data` to `WordPress Page SEO`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Astro Package` (e.g. with `Astro Documentation` and `Astro Documentation`) actually correct?**
  _`Astro Package` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `Astro Documentation` (e.g. with `Astro Documentation` and `Astro Package`) actually correct?**
  _`Astro Documentation` has 2 INFERRED edges - model-reasoned connections that need verification._