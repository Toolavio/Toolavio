# Toolavio Action Engine — PDF integration guide

**English — main** · [Italiano](README.it.md) · [Deutsch](README.de.md)

Embed five PDF tools in an authorized website. [Open the hosted TAE workspace](https://toolavio.com/tae/?lang=en), or use the [main Toolavio catalog](https://toolavio.com/en/).

The hosted service is available. Embedding still requires a configured, verified, active installation for your exact website origin. This guide is for the website owner receiving the integration code. It does not provide the PDF engines, administration application, or a self-hosted package. Current product releases are recorded in [Toolavio Updates](https://toolavio.com/en/updates.html); this documentation is not a software release.

## Module version and sign-in

This guide covers **TAE 0.1.1 · Build 2** with **Toolavio 10.2.4 · Build 1**. The official Updates link above records published product changes.

The platform footer links to TAE and TAE Admin. TAE Admin uses a separate protected sign-in for the designated operator; a Toolavio Pro account does not grant TAE administration access. A website owner receiving the generated embed code does not need that administrator login. The TAE interface supports English, Italian and German and shows its module version separately from the platform version.

## Supported tools

| Tool | Result | Optional `data-tool` |
| --- | --- | --- |
| Merge PDFs | One PDF with documents in the selected order. | `merge-pdf` |
| Extract pages | A PDF containing the selected pages. | `extract-pdf` |
| Remove pages | A PDF without the specified pages. | `remove-pdf` |
| Rotate pages | A PDF with the chosen page rotations. | `rotate-pdf` |
| Reorder pages | A PDF in the specified page order. | `reorder-pdf` |

These operations manipulate PDF pages without converting them into page images. Compression, OCR, redaction, image conversion, and rewriting existing text are outside this TAE scope. The main Toolavio platform has its own broader catalog.

## Before you embed

Ask your designated Toolavio operator to enable the required tools and verify and activate the installation for the exact HTTPS origin. A different scheme, hostname, or port is a different origin. Adding `www` is not automatically covered.

The operator supplies the generated code after activation. Website owners do not need an administrator password to embed the tools. For installation access, contact the operator who provided your code or [contact@toolavio.com](mailto:contact@toolavio.com).

## Add the generated code

Place the container and script where the tools should appear. Use the code supplied for your installation. The placeholder below is deliberately not an active site ID:

```html
<div id="toolavio-action"></div>
<script
  src="https://toolavio.com/tae/embed.js"
  data-container="toolavio-action"
  data-site-id="REPLACE_WITH_SITE_ID_FROM_OPERATOR"
  data-lang="en"
  data-tool="merge-pdf"
  async>
</script>
```

- `data-container` names the existing container. Use a unique ID for each instance.
- `data-site-id` is the installation's **public identifier**, not a password. It does not authorize another origin.
- `data-lang` supports `en`, `it`, and `de`; the default is English.
- `data-tool` is optional. It selects an enabled tool from the table; it cannot enable a disabled tool.

Serve the page over HTTPS, not as `file:` or a chat preview. The snippet needs your authorized installation before it can process files. Do not change the public loader to bypass an access refusal.

If the host uses Content Security Policy, permit the Toolavio origin for the script and frame using the site's existing policy. Do not replace the policy with an unrestricted one. CMS script restrictions, consent systems, and page builders can require additional configuration. No universal WordPress or Shopify compatibility is claimed.

## Use the embedded workspace

Choose a tool → select the PDF files → set pages or rotation → run → inspect → download.

Changing compatible operations can reuse the selected files. Keep the originals and inspect important exports. Cancellation stops an active job where the interface offers it; completed files already downloaded remain under your control.

## Files, requests, and limits

PDF contents, filenames, and generated results are processed locally; they are not sent to Toolavio by the PDF operation or the loader's parent-frame messages. The browser requests scripts, libraries, the frame, and installation authorization from Toolavio. TAE therefore requires a connection and is separate from the main platform's offline packs. The host website's own services and privacy policy also apply.

Limits are **10 files, 64 MiB combined, and 300 pages**. Corrupt files and detected encryption, interactive forms, or signature permissions can be rejected. Detection is not universal cryptographic signature validation. Preservation of bookmarks, attachments, annotations, metadata, signatures, and every special PDF structure is not guaranteed. Technical checks do not replace review of content or appearance.

## When the tools do not open

1. Confirm the page uses the exact authorized HTTPS origin and the generated site ID.
2. Ask the operator whether the installation is active and the selected tool enabled.
3. Check the connection and the host's script/frame policy, then retry initialization.
4. If a PDF is rejected, read the displayed reason and test a small fictional PDF before sharing a report.

Suspension or tool changes take effect at subsequent access checks. They do not erase files already downloaded. Do not treat domain authorization as DRM or the public site ID as a secret.

The loader checks the message origin, iframe window, and instance channel for ready/resize messages. It does not expose PDF contents through that protocol. For applications that remove an embed dynamically, dispatch `tae:destroy` on its container before removing it to release the loader's listeners.

## Scope and help

This guide documents the published five-tool scope. It does not certify every PDF, browser, physical device, or customer CMS. A successful standalone operation is not proof that a specific customer's site is correctly configured; verify that integration separately with fictional documents.

Read the [privacy information](https://toolavio.com/en/privacy.html) and [official updates](https://toolavio.com/en/updates.html). Send private installation questions to your operator or [contact@toolavio.com](mailto:contact@toolavio.com). Never post credentials, customer documents, or private software archives publicly. The public loader does not grant rights to Toolavio's private engines.
