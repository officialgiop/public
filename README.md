# Urban-Flow Toolbox Portal – interactive mockup

A clickable mockup of the future Urban-Flow Local Digital Twin Toolbox portal.

- **Sign-in (Keycloak, simulated):** pick one of the five user archetypes (Municipality, City Officer, Citizen, Stakeholder, Platform Operator). No credentials are requested. Each profile has different permissions, so some modules show a padlock and an "Access restricted" page.
- **Portal:** home dashboard, left sidebar menu grouped by architecture layer (collapsible), one page per module with a workspace preview, description, technology, repositories and links to connected modules.
- **Marketplace:** the Analyse · Simulate · Forecast layer, shown as one row per domain (Climate resilience, Energy, Space & infrastructures, EV charging infra, CCAV fleet, with the colours of the WP6 slide) with the 19 pilot tools directly under their domain. Click a tool for partner, cities, WP/task, GitHub links and, where available, its demo video.
- **Tools & partners:** the list of all tools with the partner that develops them and a domain tag. The 19 Marketplace tools come first, then the other tools; tools not developed by a project partner carry an "External tool" label. Filters by Tool, Partner and Domain (with a Marketplace option), plus free-text search. Click a tool for its details and demo video.
- **Valdarena (Urban-Flow Use Case):** a fictional use case told as a comic for non-technical audiences (`#/comic`), reachable from the "Urban-Flow Use Case" button in the header and from the left menu. Characters and speech bubbles, highlighted words that light up the matching parts of a simplified "city platform" map, and a Play button (or the ← → keys) that advances panel by panel.
- **WP3 deadlines:** a page (`#/wp3`, "WP3" in the left menu under Platform, after Tools & partners) with the WP3 general objectives, the six tasks (T3.1–T3.6) with lead, participants and goal, their linked deliverables and milestones, and a table of all deadlines by date with a status calculated from today's date. Data from the Grant Agreement; all content is in `config/wp3.js`.
- **Roadmap for the cities:** a page for the municipalities of the pilot cities (`#/roadmap`, "Roadmap" in the header and in the left menu). It explains in simple English what the Toolbox is, the goal (one Toolbox in each city by April 2028, M28), the four steps with a timeline (what the city does, what it does not have to do, who helps), a screenshot of the Toolbox and the key dates. The ready-made A4 PDF summary (all timeline items open) is `assets/Urban-Flow_Roadmap_for_the_cities.pdf`.
- **Reference Architecture:** the Urban-Flow reference architecture with every block clickable (summary, D3.1 reference, partner, GitHub links, "open module"). Tool cards show a "Watch video" button for the tools with a demo (Decidim, KPI Manager, Idra, GeoCacher).

All figures, maps and tables are sample data for illustration.

## Editing the tools and the architecture cards (no coding needed)

Almost everything you see in the mockup about tools lives in one file: **`config/architecture-tools.js`**.
It feeds the architecture cards (click a block), the Marketplace layer, the **Tools & partners** list and the tool detail windows:
block titles, summaries, tools, partners, cities (flags), work packages, GitHub links and demo videos.

**How to change it**

1. Open `config/architecture-tools.js` with any text editor (VS Code, or TextEdit in plain-text mode).
2. Change or add entries. The part after `window.UF_CONFIG =` is plain JSON: use double quotes `"`, and no comma after the last item of a list. The comment at the top of the file explains every field.
3. Save and reload `index.html` in the browser (Cmd+Shift+R in Chrome, Cmd+Option+R in Safari).

The **"i" button** next to each layer title opens an explanation of the layer. Its text is in the `"layers"` section of the same file.

**Common changes**

| I want to… | What to do |
| --- | --- |
| Add a tool to a block | In `"blocks"`, find the block and add an object to its `"tools"` list (example below). The tool also appears in **Tools & partners**. |
| Show the three city flags | `"cities": ["All"]` (or a list such as `["Valencia", "Florence"]`). |
| Add a demo video to a tool | Put the file in `assets/videos/`, then add `"video": { "src": "assets/videos/MyTool.mp4", "title": "My tool – demo video", "label": "Watch video" }` to the tool. A "Watch video" button appears on its card and in its detail window. |
| Mark a tool as external (not developed by a project partner) | Add `"openSource": true` to the tool. It gets the "External tool" label. |
| Change the name shown on a Marketplace button | Set `"shortName"` on the tool. Use `"order"` (1, 2, 3…) to decide its position inside its domain. |
| Add a new Marketplace block | Add an entry to `"newMarketplaceBlocks"` with a new `"id"` and one of the existing domains (example below). Its tools appear under that domain. |

**Example – a new tool**

```json
{
  "name": "New tool",
  "partner": "ETRA",
  "reference": "D3.1 §4.3.10",
  "description": "One or two sentences about the tool.",
  "cities": ["Valencia"],
  "wp": "WP4",
  "tasks": "T4.3",
  "repositories": [{ "label": "GitHub", "url": "https://github.com/…" }]
}
```

Only `"name"` is required; leave out the fields you do not need.

**Example – a new Marketplace block**

```json
{
  "id": "my_block",
  "domain": "Energy Communities",
  "title": "My new block",
  "summary": "What this block does.",
  "tools": [ { "name": "My new tool", "shortName": "NEW TOOL", "partner": "ETRA" } ]
}
```

The `"id"` must be new (lowercase, no spaces). The `"domain"` must be one of: Climate Resilience / Adaptation, Energy Communities, Space & Infrastructures, EV Charging Infrastructure, CCAV Fleet.

**If something is wrong** (unknown block id, JSON error, missing file), the Home and Architecture pages show a yellow **Configuration issues** box that says what to fix.

## Editing the WP3 deadlines (no coding needed)

Edit **`config/wp3.js`** (plain JSON after `window.UF_WP3 =`; the comment at the top lists every field). Change a due month with `month` (M1 = January 2026), add `"status": "Submitted"` to a deliverable or milestone to override the automatic status, and link items to tasks with `items`. Reload with Cmd+Shift+R.

## Editing the Roadmap for the cities (no coding needed)

All the text of the page is in **`config/roadmap.js`** (plain JSON after `window.UF_ROADMAP =`; the comment at the top lists every field): goal and numbers, the four steps (`steps`, with `bar` = first month and last month + 1 on the timeline, 0 = October 2026), milestones and the "We are here" marker (`timeline`), the comic (`comic`), the tool groups (`tools`) and the key dates (`dates`). The Marketplace tools of each city are read from `cityMatrix` in `config/architecture-tools.js`.

After changing the content, regenerate the PDF by printing the page to A4 with backgrounds on and "print" media (for example with Playwright: `page.emulate_media(media="print")`, `page.pdf(format="A4", print_background=True, prefer_css_page_size=True)`), and save it as `assets/Urban-Flow_Roadmap_for_the_cities.pdf`.
