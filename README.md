<p align="center"><a href="https://toolavio.com/en/"><img src="assets/toolavio-mark.svg" alt="Toolavio" width="80" height="80"></a></p>

# Toolavio

**English — main** · [Italiano](README.it.md) · [Deutsch](README.de.md)

Convert files, organize PDFs, clean data and calculate in your browser.

**[Try Toolavio →](https://toolavio.com/en/)** · **[Try 5 free PDF tools](https://toolavio.com/tae/?lang=en)** · **[Add them to your website](tae/README.md)**

Around **1,000 operations · 12 categories · 17 interface languages**. Find an operation, add your input, run it, then download or copy the result.

## Add five free PDF tools to your website

Merge, extract, remove, rotate and reorder PDF pages. Free5 needs no account, site ID or domain approval.

```html
<div id="toolavio-free"></div>
<script src="https://toolavio.com/tae/free/embed.js" data-container="toolavio-free" data-lang="en" async></script>
```

Paste both lines into a supported custom HTML area, then publish the **HTTPS** page. Your site must allow Toolavio scripts and frames. Toolavio hosts the tools; no application or database installation is needed on your website.

[Full installation guide](tae/README.md) · [HTML example](tae/example.html) · [Choose the widget language and first tool](https://toolavio.com/tae/?lang=en)

**External website demonstration:** [Try Free and Premium on an independent page](https://toolavio.github.io/Toolavio/tae/example.html?lang=en&mode=premium#demo). The page loads the official Toolavio widgets when you choose Open. Its dedicated Premium installation offers a selection of enabled tools and is restricted to the demo origin; it does not activate tools for your own website.

Premium is the registered integration: the operator must authorize the exact HTTPS origin and enable tools for that site. Its catalog offers search, enabled categories and pages of up to 12 results. Existing `/tae/embed.js` snippets keep working. Premium does not introduce a subscription plan or grant administrator access.

## See Toolavio in use

![Toolavio homepage with search and file selection in English](assets/screenshots/toolavio-home-en.jpg)

Toolavio homepage — actual English interface.

![Five PDF tools and file picker on the English Free5 public page](assets/screenshots/toolavio-tae-free5-en.jpg)

Free5 on Toolavio’s public page — actual English interface.

## Start with one task

- **Find a tool:** search for what you want to do, or open a category on [Toolavio](https://toolavio.com/en/).
- **Try a small example:** follow the [quick start](docs/QUICK_START.md) with [fictional CSV and JSON files](examples/README.md).
- **Keep the result:** check the output, then download or copy it. Keep your original files.

## Edit a document in Toolavio Pro

[Explore Pro](https://toolavio.com/pro/?lang=en) or [try PDF Studio with a generated demo](https://toolavio.com/pro/app/?demo=1&lang=en). Make supported changes, choose **Create PDF**, then download and reopen the output. The demo does not enable personal-file imports or paid access. Visible signatures are not qualified digital signatures.

## Current release

**Toolavio 11.0.1 · Build 1.** Published: **2026-12-06T09:54:42.012Z (UTC)**; verified: **2026-12-06T09:54:58.016Z (UTC)**. [Official updates](https://toolavio.com/en/updates.html) · [Previously documented releases](docs/RELEASE_HISTORY.md).

The **TAE 0.4.2 · Build 1** integration has a [dedicated Updates page](https://toolavio.com/tae/updates.html?lang=en&return_lang=en) that reports component versions and confirmed publication status.

Consistent public tool pages, clearer button feedback, safer local generators and controlled offline updates.

- The 46 existing and 954 generated public tool pages share navigation, breadcrumbs, introductory information, privacy explanations and spacing.
- Password and passphrase generation stops when secure randomness is unavailable; password alphabets with fewer than two distinct characters are rejected.
- TAE PDF and image workspaces keep their content clear of the edges on mobile and desktop. The footer version check reports progress and outcome for the five TAE Free PDF tools only.
- Pro device-list refresh now shows progress, completion or a retry message; the displayed limit comes from the account service.
- Downloaded offline packs remain stored during an app update. Older packs are marked outdated and require an explicit verified replacement before the new app can use them. A cancelled or failed download keeps the previous stored copy. Favorites, presets and local projects are preserved.

<a id="previous-documented-release--toolavio-1044-build-1"></a>
<a id="previous-documented-release--toolavio-1043-build-1"></a>
<a id="previous-documented-release--toolavio-1042-build-1"></a>
<a id="previous-documented-release"></a>

Earlier release sections now continue in the [documentation archive](docs/RELEASE_HISTORY.md).

## Guides and help

[Quick start](docs/QUICK_START.md) · [Practical walkthroughs](docs/USE_CASES.md) · [Features](docs/FEATURES.md) · [FAQ](docs/FAQ.md) · [Project](docs/PROJECT.md) · [Roadmap](docs/ROADMAP.md)

[Report a reproducible problem](https://github.com/Toolavio/Toolavio/issues/new/choose) · [Support](SUPPORT.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

This repository contains public guides, fictional examples and the integration loader. **The Toolavio application and processing engines are private.** Cloning this repository does not install Toolavio. Keep private documents and credentials out of public issues.

## MIT license for the public integration files

The [MIT license](tae/LICENSE) covers only these five files: [`tae/embed.js`](tae/embed.js), [`tae/example.html`](tae/example.html), [`tae/README.md`](tae/README.md), [`tae/README.it.md`](tae/README.it.md) and [`tae/README.de.md`](tae/README.de.md).

The Toolavio application, processing engines, server and administration code, hosted service and brand assets are outside this grant. Free5 and registered-installation access rules stay unchanged; the license does not activate tools or subscriptions.

<details>
<summary>More about tools, files, Pro, integration and privacy</summary>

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

</details>
