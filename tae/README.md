# Toolavio Action Engine — website integration guide

**Toolavio 11.0.1 Build 1 / TAE 0.4.2 Build 1. Published: 2026-12-06T09:54:42.012Z (UTC); verified: 2026-12-06T09:54:58.016Z (UTC).** See [Toolavio Updates](https://toolavio.com/en/updates.html) and [TAE Updates](https://toolavio.com/tae/updates.html?lang=en&return_lang=en).

Free and Premium have separate embedding code. Free keeps the five PDF tools; Premium shows only tools enabled for the registered site, with search, enabled categories and up to 12 results per page. Existing snippets keep working.

Premium places the tool navigator beside the workspace on wide screens. On small screens, the tool list collapses while the current tool stays visible. Selecting the current tool again preserves its input, options and result. Tool selection, file controls and language selection stay disabled until the widget is ready.

TAE 0.4.2 adds a dedicated Updates page. In Free5, the footer version check shows progress and the outcome for the five Free PDF tools only; it is not a certification of the registered catalog. Pro account device refresh reports progress, completion or a retry message separately from the embedded widget.

**English — main** · [Italiano](README.it.md) · [Deutsch](README.de.md)

[Open Toolavio TAE](https://toolavio.com/tae/?lang=en) or the [main Toolavio catalog](https://toolavio.com/en/). This client guide explains the public integration code; it does not distribute the private application, processing engines or an administrator account.

[Use the five tools now](#use-now) · [Add them to your website](#copy-installation) · [Request more tools](#additional-tools)

**External website demonstration:** [Try Free and Premium on an independent page](https://toolavio.github.io/Toolavio/tae/example.html?lang=en&mode=premium#demo). The page loads the official Toolavio widgets when you choose Open. Its dedicated Premium installation offers a selection of enabled tools and is restricted to the demo origin; it does not activate tools for your own website.

<a id="use-now"></a>
## Use the five tools now

1. Open [Toolavio TAE](https://toolavio.com/tae/?lang=en) and choose one of the five PDF tasks below. No account is needed.
2. Choose your PDFs, then set the pages, order or rotation needed for that task. For Merge PDFs, choose at least two files.
3. Press the main action button, inspect the result and choose **Download PDF**. Reopen the download and check its pages. Your original files stay unchanged.

Search and category filters are optional; the five Free tasks stay directly available. Inside an embedded widget, **Back to Toolavio** opens a new tab so the current widget stays open. It does not create an account or activate extra tools.

## Five free PDF tools

Free5 mode embeds all five original PDF tools on any HTTPS website, without a Toolavio account, site registration or domain approval.

| Tool | Result | Optional first tool, `data-tool` |
| --- | --- | --- |
| Merge PDFs | One PDF with documents in the chosen order. | `merge-pdf` |
| Extract pages | A PDF with the selected pages, in the specified order. | `extract-pdf` |
| Remove pages | A PDF without the specified pages. | `remove-pdf` |
| Rotate pages | A PDF with the chosen page rotations. | `rotate-pdf` |
| Reorder pages | A PDF in the specified page order. | `reorder-pdf` |

These five operations manipulate PDF pages without converting them into page images. They do not add a PDF watermark. Keep the originals and inspect the output.

<a id="copy-installation"></a>
## Copy the free integration code

1. **Copy.** Open the [TAE code generator](https://toolavio.com/tae/?lang=en), choose the widget language and first tool, and copy the complete code.
2. **Paste.** Add both the container and script to your CMS’s supported custom HTML area. Use a block that executes JavaScript, not a text, Markdown or code-display block. Keep both `<div>` and `<script>` on the saved page. Allow Toolavio scripts and frames.
3. **Publish and try.** Save or publish the HTTPS page, reopen it outside the editor and try a small fictional PDF. Keep the original and inspect the download.

You do not install the application or set up a customer database. Free5 needs an HTTPS page that permits the Toolavio script and frame. Other compatible tools require a registered installation and explicit per-site selection.

```html
<div id="toolavio-free"></div>
<script src="https://toolavio.com/tae/free/embed.js" data-container="toolavio-free" data-lang="en" async></script>
```

- `/tae/free/embed.js` fixes the widget to the five Free PDF tools. Do not add a site ID or administrator credentials. Existing `/tae/embed.js` code with `data-mode="free"` remains compatible.
- `data-container` must match the container ID. Use distinct matching IDs for multiple widgets.
- `data-lang` supports `en`, `de`, `it`, `es`, `fr`, `pt`, `nl`, `pl`, `tr`, `ru`, `ja`, `zh`, `ar`, `hi`, `id`, `ko`, `sq`; an unsupported value falls back to English.
- `data-tool` is optional and accepts the five IDs in the table. It changes the first displayed tool; **all five remain available**. Omitting it starts with Merge PDFs.

The generator is on Toolavio's public page, not inside the customer widget. If automatic copying is unavailable, the code is selected for manual copying. Place the actual script in the page, not escaped HTML text, `file:` or a chat preview.

<a id="additional-tools"></a>
## Premium: registered installation

1. **Request activation.** Ask the Toolavio operator to authorize the exact HTTPS origin and enable the tools for your site.
2. **Copy.** Use the complete Premium code supplied by the operator, including the public site ID.
3. **Paste, publish and try.** Add both lines to the supported HTML area, publish the HTTPS page and test outside the editor with fictional input.

The registered catalog contains **1,000 entries, of which 998 are marked compatible with the embedded runtime**. The five original PDF tools are included in those 998 and remain the only defaults. Other compatible tools must be explicitly selected and saved for each site by its dedicated Toolavio operator. Catalog compatibility is not independent certification of every function, document, browser or language. Camera capture and photo-to-text OCR are excluded from this embedded update.

Only the tools enabled for this site appear. Search and categories filter those enabled tools. Each page contains up to 12 results; moving between pages replaces the list instead of extending it. The selected tool and files stay in place, and browsing does not change permissions.

Ask the operator to authorise your exact HTTPS origin and activate the registered installation. No DNS ownership check is required; this is an explicit access decision. A different scheme, hostname or port is a different origin, and `www` is not included automatically. A Toolavio Pro account does not grant administrator access.

Use the registered code supplied by the operator. This placeholder is deliberately not an active site ID:

```html
<div id="toolavio-action"></div>
<script src="https://toolavio.com/tae/premium/embed.js" data-container="toolavio-action" data-site-id="REPLACE_WITH_SITE_ID_FROM_OPERATOR" data-lang="en" async></script>
```

`data-site-id` is a public installation identifier, not a password. `/tae/premium/embed.js` requires a registered installation and uses only its enabled tools; do not set `data-mode="free"`. An optional `data-tool` must identify an enabled tool. A denied or deleted registered installation does not silently fall back to Free. Existing `/tae/embed.js` snippets remain compatible in their original valid Free or registered mode. This is separate integration code, not a new subscription plan.

The operator can provide instructions through **Prepare email**, which creates a draft for manual review and sending in their own mail app; a copy fallback is available. Toolavio does not automatically send the message. Suspension, expiry, tool changes or **Delete site** affect the registered code at subsequent access checks. Deletion removes the installation and its origins while retaining the customer and audit history. These controls do not revoke the separate public Free5 mode or erase downloaded files.

## HTTPS, CMS and security policy

The hosting page must use HTTPS and permit scripts and embedded frames from `https://toolavio.com`. In an existing Content Security Policy, allow that origin in the relevant `script-src` and `frame-src` directives without replacing the site's policy with an unrestricted one. The iframe has its own policy for its resources, local Workers and processing modules. Keep the loader's sandbox intact; do not embed the administration panel.

CMS permissions, consent settings and page builders may remove scripts or require their supported custom-code area. Check the saved, published page, not only an editor preview. Universal WordPress, Shopify or physical-device compatibility is not claimed. For a dynamically removed widget, dispatch `tae:destroy` on its container before removing it to release the loader's listeners.

If your CMS removes the script or does not allow JavaScript in that area, use its supported custom-code feature or ask the site administrator. A loader that never runs cannot display its own error message. You can instead add a normal link: [Open the free PDF tools on Toolavio](https://toolavio.com/tae/?lang=en). That link opens Toolavio; it does not embed the widget.

## Use, privacy and limits

Choose a tool → select its input → set the operation → run → inspect → download. Changing pages, order or rotation invalidates the previous native PDF result. File reuse depends on the selected tool and input type. An available Cancel action stops its active job; check the result independently before use.

For the **five native PDF tools**, the limits are **10 files, 64 MiB combined and 300 pages**. Other catalog tools have their own input types and limits; these PDF limits do not describe the entire catalog. Corrupt PDFs and detected encryption, interactive forms or signature permissions can be rejected. Detection is not universal signature validation, and preservation of every bookmark, attachment, annotation, metadata field or special PDF structure is not guaranteed.

The five PDF operations process contents, filenames and results locally without uploading them for processing. The browser still requests the loader, frame, libraries and technical configuration/authorisation from Toolavio. For an embed, those requests include its HTTPS parent origin and applicable tool ID; registered mode also uses the public site ID. Normal connection metadata reaches Toolavio and its hosting provider. Parent-frame messages carry readiness/size information, not PDF contents. Do not claim that no data is transmitted.

Free widget requests can contribute to Toolavio’s site-level statistics: the browser-declared HTTPS origin, first and last activity and estimated counts deduplicated into five-minute windows. These do not identify people or certify installations. No file data, visitor IP addresses or cookie identifiers are stored in those counters; DNT and GPC signals are respected. Origins inactive for 90 days are excluded from statistics, with progressive technical cleanup during checks. Activity from before the counter was introduced is not reconstructed. A database or collection failure does not block the five free operations.

TAE requires an Internet connection and is separate from the main platform's offline packs. The host website's own services and privacy policy also apply. Read the [privacy information](https://toolavio.com/en/privacy.html).

## Troubleshooting and help

1. For Free, check HTTPS, `/tae/free/embed.js`, a matching container and no `data-site-id`. Existing generic Free snippets still require `data-mode="free"`.
2. For registered code, check the exact authorised origin, active installation, expiry and enabled tools with the operator.
3. Check connectivity, script/frame policy and CMS sanitisation, then retry. Do not remove access controls or use a different mode to disguise a refused registered installation.
4. For a rejected PDF, read the specific reason and test a small fictional PDF. Reopen downloads to check page count, order, content and rotations.

Contact your operator or [contact@toolavio.com](mailto:contact@toolavio.com) with the public page URL, mode and non-sensitive reproduction steps. Include the public integration snippet actually saved by the CMS, the browser/device and the visible message or screenshot. Do not include passwords, login links or customer files. Include a public site ID only for registered mode. Never publish credentials, customer documents or private software archives. Successful standalone use does not certify a particular customer's integration.

## Licence for the public integration files

The [MIT licence](LICENSE) applies only to these five public integration files: `embed.js`, `example.html`, `README.md`, `README.it.md` and `README.de.md`. It permits reuse, modification and commercial redistribution under its notice requirement.

It does not cover the private Toolavio application, processing engines, server or administration code, the hosted service, third-party components, or brand assets outside these five files. It grants no service access, activation or subscription entitlement and implies no trademark endorsement. Free5 and registered-installation access rules remain unchanged.
