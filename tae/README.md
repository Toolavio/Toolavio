# Toolavio Action Engine — PDF integration guide

**English — main** · [Italiano](README.it.md) · [Deutsch](README.de.md)

Embed five PDF tools in an authorized website. [Open the hosted TAE workspace](https://toolavio.com/tae/?lang=en), or use the [main Toolavio catalog](https://toolavio.com/en/).

The hosted service is available. Embedding still requires a configured, operator-authorised, active installation for your exact website origin. This guide is for the website owner receiving the integration code. It does not provide the PDF engines, administration application, or a self-hosted package. Current product releases are recorded in [Toolavio Updates](https://toolavio.com/en/updates.html); this documentation is not a software release.

## Module version and sign-in

This guide covers **TAE 0.2.0 · Build 1** with **Toolavio 10.3.0 · Build 1**. The official Updates link above records published product changes.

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

Ask your designated Toolavio operator to enable the required tools and explicitly authorise and activate the installation for the exact HTTPS origin. The new flow requires no DNS change or automated ownership proof. The operator is responsible for granting access; adding an address does not approve it automatically. A different scheme, hostname, or port is a different origin. Adding `www` is not automatically covered.

The operator supplies the generated code after activation. Website owners do not need an administrator password to embed the tools. For installation access, contact the operator who provided your code or [contact@toolavio.com](mailto:contact@toolavio.com).

Existing unexpired authorisations remain usable until their recorded expiry. Expired or pending addresses are not automatically granted access. New operator authorisations have no separate domain-verification expiry, although the operator can set an optional installation expiry.

You can first **Try without a domain** by opening the hosted TAE workspace linked above. It offers the existing five PDF tools on Toolavio without creating an installation or granting permission to embed on another site.

The operator can use **Prepare email** to provide the instructions and complete public snippet. It is a draft reviewed and sent manually in their own email app, with a copy fallback for long messages. Toolavio does not automatically email it or ask you to include administrator credentials.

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

Suspension or tool changes take effect at subsequent access checks. The operator can also **Delete site**, after confirming the installation and addresses. This removes its configuration and authorised origins permanently, preserving the client and activity history; the old code is refused at subsequent checks. Cancel leaves it unchanged. These actions do not erase files already downloaded. Do not treat domain authorization as DRM or the public site ID as a secret.

The loader checks the message origin, iframe window, and instance channel for ready/resize messages. It does not expose PDF contents through that protocol. For applications that remove an embed dynamically, dispatch `tae:destroy` on its container before removing it to release the loader's listeners.

## Scope and help

This guide documents the published five-tool scope. It does not certify every PDF, browser, physical device, or customer CMS. A successful standalone operation is not proof that a specific customer's site is correctly configured; verify that integration separately with fictional documents.

Read the [privacy information](https://toolavio.com/en/privacy.html) and [official updates](https://toolavio.com/en/updates.html). Send private installation questions to your operator or [contact@toolavio.com](mailto:contact@toolavio.com). Never post credentials, customer documents, or private software archives publicly. The public loader does not grant rights to Toolavio's private engines.
