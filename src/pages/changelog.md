---
title: Changelog
description: Significant updates to the AI-Augmented Tech Writer website.
---

# Changelog

Significant updates to the website, newest first.

## December 14, 2026

- Added a **Writing for translation** page to **Docs craft**, with rules for writing unambiguous English, before-and-after examples that show what goes wrong in Ukrainian, Spanish, and German, and recommendations for AI translation.
- Added a `/translation-check` skill that reviews text against the rules on the "Writing for translation" page, and used it to clarify the **Run Vale in VS Code** page.

## December 10, 2026

- Added a **Documenting GraphQL** page to **Docs craft**, with notes on what GraphQL is, how it differs from REST, how to read a query, and how to write the schema descriptions and guides that a GraphQL API needs.
- Redrew the AI head logo with a smiling eye, and animated it in the top navigation bar. When you point to the logo, its wires move, the smile widens, and blue ripples spread from the circuit nodes. Visitors who turn on reduced motion in their system settings see a still logo.
- Replaced the house icon in the breadcrumbs with a circuit-style house that matches the logo, and added a **Home** label that appears when you point to it.
- Changed how a table row looks under the pointer. Instead of a blue background, the row gets blue lines along its top and bottom edges and a blue bar at each end, so the gray stripes stay visible. The list of endpoints on the "Synonyms API reference" page matches.

## December 6, 2026

- Added a **What is MDX?** page to **Docs craft**, with notes on what MDX is, where it's used, how to write it, and the caveats that break builds.
- Restyled tables with a blue frame, a light blue header row, gray stripes, and a blue highlight on the row under the pointer. The list of endpoints on the "Synonyms API reference" page now matches the other tables.
- Replaced the tables in the expandable boxes on the vector search key concepts page with lists, so the model types, similarity metrics, and search methods are easier to read.
- Expanded the **Welcome**, **AI and docs**, and **Docs craft** sections in the **Notes** sidebar by default.
- Restyled the career path on the **About me** page with dotted lines that stop just short of each year.

## December 2, 2026

- Redesigned the homepage to use the full width, with my photo beside a left-aligned introduction, the portfolio cards on the first screen, and a **More about me** link.
- Reorganized the top navigation bar. **Portfolio** is now the first item and has its own sidebar, **Docs** is renamed **Notes**, and **About me** and a GitHub icon sit on the right. The current section is underlined.
- Replaced the color mode button with a menu of **Light**, **Dark**, and **System**, each with its own icon. **System** is the default.
- Highlighted the current page in the sidebar with a light blue background, and aligned the first sidebar section with the breadcrumbs.
- Added the short links `/portfolio` and `/docs/portfolio`, which open the "About my portfolio" page.
- Simplified the blog for a single author: posts and the blog list no longer repeat an author block, each post shows "by Anna Korolivska" after the reading time, and that link opens a short author card at the end of the post. Removed the author pages, and the year in the blog sidebar now links to the main blog page.
- Added a section map to the "About my portfolio" page that shows how the samples are organized, with a link to each section and page, and added a short introduction to each group of samples by type.
- Made the "Synonyms API reference" page available as Markdown for AI tools, so its **Copy for LLM** button now works, and added a note that every synonym entry belongs to a synonym set.
- Restyled the expandable boxes with a light blue background, rounded borders, and a stronger outline when a box is open, and made the footer more compact, with its links on one row and LinkedIn and GitHub icons.
- Renamed the **'How-to' sample** page in the sidebar to **Flare to Zendesk how-to**.
- Added a GitHub Actions workflow that tags each update to the main branch as a dated backup.

## November 30, 2026

- Redesigned the **About me** page as a quick reference, with interactive sections for my principles, career path, and skills, and added my languages, education, and recent AI work.
- Added a **Jira with Claude** page to **AI and docs**, still in progress, about connecting Claude to Jira with the Atlassian MCP server.
- Restyled the **On this page** column with a rail that highlights the current heading and its parents, and added a **Scroll to top** link below it.
- Added more space between the top-level sidebar sections, and options to set an image's width or give it a border.
- Removed code import lines from the Markdown copies of pages that AI tools read, so the copies contain only the page text.

## November 23, 2026

- Rewrote the Synonyms API sample to follow current API design practices, with an **API reference** page that covers request conventions, pagination, errors, and rate limits, and errors in the standard Problem Details format (RFC 9457). Claude recommended adding an **Expand a search query** endpoint, so the sample shows how an app uses synonyms at search time, not only how it stores them.
- Rewrote the vector search sample in plain language, with a concrete example in each section and advice on the **Challenges** page about what to do about each problem.
- Added a new diagram of the indexing and querying phases, with light and dark versions, to the [How vector search works](/docs/portfolio/vector-search/how-it-works) page.
- Renamed the **Docs that AI can read** section to **Chunking for RAG**, refocused it on retrieval-augmented generation and why it matters for docs, and added a **Key points** box to the top of each page.
- Added click-to-enlarge for images in docs and blog posts, an **Example** box for examples, and icons for the top-level sidebar sections, and restyled Markdown tables with rounded borders and striped rows.

## November 19, 2026

- Added a **Cross-functional collaboration** section to **Docs craft**, with notes on how technical writers work with product marketing, sales, and support, and a diagram of how the teams connect.
- Rewrote the vector search sample in Simplified Technical English (ASD-STE100), with shorter sentences, active voice, and one term for each idea.
- Added support for Mermaid diagrams, with colors and fonts that match the site in light and dark mode.
- Added icons to the **Copy for LLM** menu and a divider between **View as Markdown** and the options to open the page in an AI chat.
- Left-aligned table headers and aligned table cells to the top, so rows with long text are easier to read.

## November 9, 2026

- Added a **Docs that AI can read** section with notes, still in progress, on how AI chunks and reads documentation, a practical guide to writing docs that survive chunking, and how I check my docs with afdocs.
- Added a **Copy for LLM** button to docs pages and blog posts. It copies the page as Markdown, and its menu has **View as Markdown**, **Open in Claude**, and **Open in ChatGPT**.
- Switched the `llms.txt` file to a plugin that rebuilds it on every build, lists blog posts, and links to a Markdown copy of each page, and updated the "What is llms.txt?" page to explain why.
- Renamed the **AI stuff** section to **AI and docs** and the **TW stuff** section to **Docs craft**, and moved the GitHub Copilot report about this site to **AI and docs**, with a note on when it was written.
- Added a **Challenges** page to the vector search sample about running vector search in production.
- Added a "Last updated" date to each doc page and a custom 404 page with links to the main sections of the site.

## November 4, 2026

- Published a blog post about my first n8n workflow, a Diátaxis auditor that sorts my portfolio pages by type with two local AI models, and added an **n8n** blog tag.
- Darkened the teal and pink code highlighting colors in light mode so they meet WCAG AA contrast.
- Fixed a broken code block in the Synonyms API quickstart and replaced the placeholder alt text on the MadCap Flare to Zendesk screenshot.

## November 3, 2026

- Published part 1 of a blog post about translating Diátaxis into Ukrainian with AI, and added **Localization** and **Diátaxis** blog tags.
- Added landing pages for the **Portfolio**, **AI stuff**, and **TW stuff** sections, with cards that link to each page, and gave the cards custom icons.
- Added color-coded method labels, such as **GET** and **POST**, to the Synonyms API endpoints in the sidebar and on their cards.
- Redesigned the blog layout to match the docs, with a sidebar of posts grouped by year and a wider table of contents.
- Updated the homepage headline and tagline, renamed the Vale blog post, and toned down the search button colors.
- Upgraded Docusaurus to 3.10.2 and the OpenAPI plugins to 5.2, and added Dependabot and a `/deps-check` skill to keep dependencies up to date.

## November 2, 2026

- Added visit counting with GoatCounter, which doesn't use cookies, and Google Analytics, which runs only if you say yes in a new consent banner.
- Added a **Privacy** page that explains what each tool collects and lets you turn Google Analytics on or off.
- Made the **Close** button in the search dialog visible on phones and tablets.
- Refined the sidebar, code, navigation bar, and homepage styles, and updated the site tagline.

## October 30, 2026

- Added a homepage with a short introduction and links to the API documentation and vector search samples.
- Added an `llms.txt` file for AI tools, and a page about what it is and how it was written.
- Improved how search engines and AI tools identify the site and its author, and removed the leftover Docusaurus tutorial pages.
- Expanded the AI-journey page with the MCP servers I use, and refined the footer, navigation bar, sidebar, and theme icons.
- Added Vale rules for straight quotes and stacked headings, rendered quotes as curly on the site, and cleaned up list punctuation across pages.

## October 22, 2026

- Published a blog post about tuning Vale for a personal site, and simplified blog post URLs.
- Extended Vale checks to the blog, with personal exceptions to Google style, a custom list rule, and stricter rules for writing samples.
- Rewrote the AI-journey page and refined portfolio, vector search, and AI workflow content.
- Added a `/blog-post` skill for drafting and publishing posts.
- Fixed the site URL used in the RSS feed and page metadata.

## October 16, 2026

- Added the **TW Stuff** section and updated sidebar labels.
- Refined expandable details and sidebar link styling.
- Updated portfolio, API, vector search, external links, and AI workflow content.

## October 6, 2026

- Added resources about Vale linting and a report on the site.
- Added automated prose and external-link checks.

## October 5, 2026

- Added a prompt workflow agent guide, custom documentation cards, and AI/GitHub icons.
- Refreshed styling, navigation, and introductory, portfolio, and AI-journey content.
- Added IBM Plex Sans and IBM Plex Mono font dependencies.

## March 25, 2026

- Revised the author and AI-journey content.
- Removed an outdated CRUD example from the Synonyms API overview.

## March 22, 2026

- Clarified the site's introduction, linked to the published documentation, and standardized the site name.
- Added GitHub Actions workflows to publish the site to GitHub Pages.

## March 20, 2026

- Created the Docusaurus site with welcome, author, AI-journey, portfolio, and blog content.
- Added Synonyms API reference pages and endpoint navigation.
- Set the homepage to open the welcome documentation.
