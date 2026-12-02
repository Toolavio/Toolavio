<p align="center"><a href="https://toolavio.com/en/"><img src="assets/toolavio-mark.svg" alt="Toolavio" width="80" height="80"></a></p>

# Toolavio

**English — main** · [Italiano](README.it.md) · [Deutsch](README.de.md)

Convert files, organize documents, clean data, and calculate in your browser. Toolavio brings approximately **1,000 operations, 12 categories, and 17 interface languages** into one platform.

**[Open Toolavio →](https://toolavio.com/en/)** · [Quick start](docs/QUICK_START.md) · [Try sample files](examples/README.md)

This public repository contains user guides, fictional examples, and an integration loader. **The application and its processing engines are private.** Cloning this repository does not install Toolavio.

## Current release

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

## Complete one task

Choose a starting point on the [homepage](https://toolavio.com/en/):

- **Search:** describe the task and open the matching suggestion.
- **Choose directly:** select a quick action or one of the 12 category links. Each category opens its own tool list.
- **Start with a file:** choose a file or drop it in the available area, then open a compatible tool. Check that the input appears in its workspace.

Set the options, run the operation, review the result and download what you want to keep.

[Find a tool](docs/QUICK_START.md)

You do not need to learn the workflow system for a single operation. Many public tools work without an account.

| What you need | Start here |
| --- | --- |
| Combine or organize documents | [PDF tools](https://toolavio.com/en/pdf/) |
| Resize or convert a picture | [Image tools](https://toolavio.com/en/images/) |
| Find differences between tables | [Compare CSV files](https://toolavio.com/en/spreadsheet/compare-csv-files/) |
| Format JSON while preserving its data | [JSON formatter](https://toolavio.com/en/developer/json-format/) |
| Connect compatible operations | [Toolavio Flow](https://toolavio.com/en/flow/) |
| Prepare supported tools for offline use | [Offline toolkits](https://toolavio.com/en/offline/) |

Try the [small fictional CSV and JSON files](examples/README.md), or follow the [practical walkthroughs](docs/USE_CASES.md).

## Continue with your work

Search and Universal Drop help find a compatible operation. Flow connects supported steps; My Toolavio provides favorites and recent tools. Private Vault can explicitly save supported work in the same browser. Sharing a workflow sends a procedure, while sharing a result is a separate file-sharing action.

When your tools section is shown on the homepage, both **Recent** and **Favorites** are available, even if one list is empty. Recent tools depend on whether history is enabled.

To save your first favorite, open a tool and choose **☆ Add to favorites** in its workspace. Return to the homepage and choose **Favorites**. A favorite is a shortcut to the tool; it does not save your file or result.

[Read the eight capabilities](docs/FEATURES.md). Availability depends on the operation, format, browser, and access requirements; a technical result check does not certify every aspect of the content.

## Toolavio Pro

Pro provides a dedicated document workspace and PDF Studio for supported page organization, text and visible-signature additions, annotations, templates, and document workflows.

In Pro, **Sign in** opens account access.

In PDF Studio, make your changes, choose **Create PDF**, then download and reopen the prepared file. The public demo is a separate way to try the workflow; it does not unlock a paid account.

**[Explore Pro and current plans](https://toolavio.com/pro/?lang=en)** · [Open the public demo](https://toolavio.com/pro/app/?demo=1&lang=en)

The demo does not grant paid access. Visible signatures are not qualified digital signatures. Adding text does not mean rewriting all existing PDF text. Review sensitive-data detection and important exports. Current plans, account requirements, and service terms are maintained on Toolavio.com.


## Toolavio TAE — tools on your website

Choose the mode you need:

- **Free5:** merge, extract, remove, rotate and reorder PDF pages on any HTTPS website, without an account, site ID or domain approval. All five tools remain available; the first tool and widget language are selectable.
- **Registered installation:** the dedicated operator authorises the exact HTTPS origin and activates the site. The catalog has 998 compatible entries, including the five defaults. Other compatible tools require explicit selection and saving for that site; Free code does not unlock them. This count does not certify every input, browser or operation. Camera capture and photo-to-text OCR are excluded from this embedded catalog.

**[Installation guide](tae/README.md)** · [Free5 code example](tae/example.html) · [Open the code generator](https://toolavio.com/tae/?lang=en)

### Free5 in three steps

1. Open the generator, choose the widget language and first tool, and copy the complete code.
2. Paste both the container and script into your website’s supported custom HTML area. Permit Toolavio scripts and frames.
3. Publish the HTTPS page, reopen it outside the editor and try a small fictional PDF. Keep the original and inspect the download.

You do not install a customer-side application or database. CMS permissions and security policies still apply. The loader and client guides are public; processing engines, server and administration code remain private. A Pro account does not grant administrator access, and copying the Free code creates no automatic payment.

File contents are processed locally. Loading resources and access checks still use the network. The protected Free statistics panel reports browser-declared HTTPS origins, first/last activity and five-minute aggregate estimates—not people or certified installations. Read the guide for the data fields, DNT/GPC and the 90-day inactivity rule. Toolavio Core remains a separate development initiative; no installable Core package is supplied here.

## Files, privacy, and offline use

Tools that support local processing handle file contents in your browser. Loading pages, libraries, account services, and TAE authorization still involves network requests. TAE requires a connection; the main platform's supported offline toolkits must be prepared while online.

Keep originals and inspect important results. Browser storage is not a guaranteed backup. Read the [FAQ](docs/FAQ.md), [privacy information](https://toolavio.com/en/privacy.html), and each tool's limits.

## Guides, updates, and support

[About the project](docs/PROJECT.md) · [Feature guide](docs/FEATURES.md) · [Roadmap](docs/ROADMAP.md) · [Official product updates](https://toolavio.com/en/updates.html)

[Report a reproducible problem](https://github.com/Toolavio/Toolavio/issues/new/choose) using fictional data. Account and other private matters belong in [Support](SUPPORT.md); suspected vulnerabilities must follow [Security](SECURITY.md) privately. Never post customer files, credentials, or private software archives.

English is the main documentation language; Italian and German versions are linked above. Documentation commits are not application releases. This repository does not grant an open-source license to the private Toolavio application or alter third-party licenses.
