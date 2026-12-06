# Previously documented Toolavio releases

**English — main** · [Italiano](RELEASE_HISTORY_IT.md) · [Deutsch](RELEASE_HISTORY_DE.md)

This page preserves the release text previously displayed in the main README, including its original dates. It is an archive of that documentation, not a second independently maintained product changelog. The [official Updates page](https://toolavio.com/en/updates.html) remains the reference for published product changes.

[Back to the project](../README.md)

**Version at the time of this archived snapshot:** Toolavio 11.0.0 · Build 2, published 2026-12-03T16:32:37.959Z and verified 2026-12-03T16:32:57.483Z (UTC). The sections below preserve earlier releases; the official Updates page remains authoritative.

## Toolavio 10.5.3 · Build 1

**Published: 2026-12-03T04:49:11.035Z (UTC); verified: 2026-12-03T04:49:29.404Z (UTC).** More reliable spreadsheet exports, text tools and calculations.

- Fixed spreadsheet date display and duplicate sheet filenames in ZIP exports. Sheet splitting or extraction stops when formula references cannot be preserved safely.
- SQL and CSS formatting preserves quoted text. Input checks more clearly reject invalid values and unsupported XML/YAML structures.
- Fixed decimal rounding in tile and wallpaper counts and improved averages and distances with very large or very small numbers.
- New validation and file-processing errors are shown in the selected language.

## Toolavio 10.5.2 · Build 1

**Published: 2026-12-02T23:44:50.689Z (UTC); verified: 2026-12-02T23:45:08.775Z (UTC).** More relevant photo searches, clearer conversion explanations and an easier way to try Pro.

- Searches about reducing photos more reliably surface resizing and compression tools.
- Unit conversions explain the calculation more clearly, and table-result descriptions use more natural wording.
- The Pro demo and document-opening entry appear before pricing, with clearer guidance on access, downloading results and keeping originals unchanged.
- Public search-result and workspace-opening statistics respect the existing analytics consent, without sending search text or document content.

## Toolavio 10.5.1 · Build 2 / TAE 0.4.1 · Build 2

**Toolavio 10.5.1 · Build 2 / TAE 0.4.1 · Build 2.** Published: **2026-12-02T19:17:25.512Z (UTC)**. [Official updates](https://toolavio.com/en/updates.html)

A clearer Premium workspace and tool navigation.

- Premium places the tool navigator beside the workspace on wide screens. On small screens, the tool list collapses while the current tool stays visible.
- Tool choices show short descriptions. Search and category filters have a clear reset action; pages remain limited to 12 tools.
- Selecting the current tool again preserves its input, options and result.
- The five Free tools and existing site authorization rules are unchanged.
- Tool selection, file controls and language selection stay disabled until the widget is ready.

After updating, download the offline packs you use again. Favorites, presets and local projects are preserved.

## Toolavio 10.5.0 · Build 1 / TAE 0.4.0 · Build 1

**Toolavio 10.5.0 · Build 1 / TAE 0.4.0 · Build 1.** Published: **2026-12-02T08:59:05.329Z (UTC)**. [Official updates](https://toolavio.com/en/updates.html).

Separate Free and Premium embedding code and a compact Premium catalog: search, enabled categories and up to 12 tools per page. Existing snippets keep working; billing and authorization checks are unchanged. After updating, download the offline packs you use again. Favorites, presets and local projects are preserved.

<a id="current-release"></a>
## Previous documented release · Toolavio 10.4.5 Build 1

**Toolavio 10.4.5 · Build 1 and TAE 0.3.2 · Build 1. Published: 2026-12-02T02:48:14.118Z (UTC).** [Read the official release notes](https://toolavio.com/en/updates.html).

Clearer input errors, more relevant search and safer data conversions.

- Normalized CSV column names remain unique, including names that already end in a numeric suffix.
- Flattening JSON preserves empty objects; flattening and rebuilding nested objects reject conflicting paths. JSON conversions to CSV or XLSX stop when numbers would lose precision.
- Invalid fields identify the relevant limit and receive keyboard focus. Editing or resetting clears the error association.
- Improved matching of everyday requests and spelling mistakes in tool search.
- Pro demo documents are generated in the selected language. Creating a blank page adds it to the demo without enabling personal-file imports.
- Clarified the initial resource-loading requirement in offline metadata for the original PDF and image tools.
- When updating footers in generated pages, the previous page is replaced only after the new page has been written completely.
- The privacy panel takes up less space on small screens. Choices, consent settings and text size are unchanged; multiline button labels wrap without overlapping.

After updating, download the offline packs you use again. Favorites, presets and local projects are preserved.

## Previous documented release · Toolavio 10.4.4 Build 1

**Toolavio 10.4.4 · Build 1 and TAE 0.3.2 · Build 1. Published: 2026-12-01T22:20:05.115Z (UTC).** [Read the official release notes](https://toolavio.com/en/updates.html).

PDF Studio keeps added elements and redaction areas in the selected position when exporting rotated or cropped pages; visible signatures on PDF pages retain their proportions. Renaming a JSON key to the same name preserves its data, while an existing destination name produces a clear error. Transformations and comparisons stop when a number would lose precision instead of silently rounding it; JSON formatting preserves the original numeric text. Comparison distinguishes arrays from objects, and new errors explain how to continue in the selected language. PDF and image workspace markup has also been cleaned up.

After updating, download the offline packs you use again. Favorites, presets and local projects are preserved.

## Previous documented release · Toolavio 10.4.3 Build 1

**Toolavio 10.4.3 · Build 1 and TAE 0.3.2 · Build 1. Published: 2026-12-01T19:18:39.542Z (UTC).** [Read the official release notes](https://toolavio.com/en/updates.html).

Tool descriptions and privacy messages use clearer contrast. The Toolavio mark and name are centered above each tool’s purpose section. The footer keeps the existing links in three groups, and Pro’s existing light and dark views use more readable helper text.

After updating, download the offline packs you use again. Favorites, presets and local projects are preserved.

## Previous documented release · Toolavio 10.4.2 Build 1

**Toolavio 10.4.2 · Build 1 and TAE 0.3.2 · Build 1. Published: 2026-12-01T16:58:36.496Z (UTC).** [Read the official release notes](https://toolavio.com/en/updates.html).

The homepage now has a separate direct link for each of the 12 categories and clearer tool cards. Whenever your tools section is shown, both Recent and Favorites remain available, including an explanation for saving your first favorite. Page and workspace styles are more consistent, and Pro uses a clear Sign in label. Free5 retains the same five PDF tools, integration code and 17 languages.

Selected tool pages also retain **203 examples checked with their processing engines** and **354 equations derived from configured unit conversions**. These checks cover stated inputs and configured relations; they do not certify every operation or independently calibrate conversions. Save important results before updating an already open page.

After updating, download the offline packs you use again. Favorites, presets and local projects are preserved.

## Previous documented release

**Toolavio 10.4.1 · Build 2 and TAE 0.3.1 · Build 2. Published: 2026-12-01T10:22:59.013Z (UTC).** [Read the official release notes](https://toolavio.com/en/updates.html).

This update makes common tasks easier to find and complete: quick actions are separated from optional advanced features, tool forms and result actions are clearer, and PDF Studio explains the create-then-download step. It also corrects input validation, text/date conversions, search and cached resources. Free5 stays five public PDF tools; registered extras still require explicit per-site selection.

