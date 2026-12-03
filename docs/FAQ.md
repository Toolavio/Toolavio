# Frequently asked questions

**English — main** · [Italiano](FAQ_IT.md) · [Deutsch](FAQ_DE.md)

[Overview](../README.md) · [Quick start](QUICK_START.md) · [Support](../SUPPORT.md)

## Where are Recent and Favorites?

When your tools section is shown on the homepage, both **Recent** and **Favorites** are available, even if one list is empty. Recent tools depend on whether history is enabled.

To save your first favorite, open a tool and choose **☆ Add to favorites** in its workspace. Return to the homepage and choose **Favorites**. A favorite is a shortcut to the tool; it does not save your file or result.

## What do the homepage category cards open?

Each of the 12 category cards opens that category directly. Use a quick action for a common task, search for a particular operation, or choose a file to find compatible tools. [See the category links and first steps](QUICK_START.md).

## How do I update an already open page?

Keep originals and download important results first. Follow the site's update control when you are ready, then reload an old page if needed. Toolavio 11.0.0 retains downloaded offline packs, but packs prepared for an older app remain stored as outdated and are not ready for the new app until you explicitly update them online. A cancelled or failed download keeps the previous stored copy. Browser storage remains subject to its normal limits and is not a backup.

For example, if the JSON formatter reports invalid JSON, correct the text and run it again; its input and indentation setting remain available. Download important work before a page update. A validation error is not a successful output.

## Does a documented example verify my result?

No. The 203 checked examples compare specified inputs with their expected outputs. The 354 unit equations describe configured conversions rather than independent calibration. Read the actual result checks and inspect your output; the technical sheet and an example do not certify your own operation.

## What is Toolavio?

A browser-based collection of digital tools for documents, images, text, data, calculations, and related everyday tasks. The catalog brings multiple operations into one interface. It is not a claim to replace every specialist professional application.

## Is this the application's source code?

No. This repository contains the public overview, user guidance, roadmap, and feedback forms. Toolavio's application source, processing engines, deployment packages, and internal technical documentation are not distributed here. Downloading or cloning this repository does not install Toolavio.

## Are 1,000 operations the same as 1,000 independent applications?

No. Toolavio uses shared processing components for multiple configured operations. The useful question is whether the particular tool accepts your input and produces the result you need. Read its formats and limits before processing important data.

## Are my files uploaded?

Tools that support local processing handle their inputs in your browser rather than uploading the contents to Toolavio for that operation. The website still needs network requests for pages, resources, and services such as account access. Do not interpret local file processing as a promise of zero network activity. Refer to each tool and the official [Privacy page](https://toolavio.com/en/privacy.html).

## Does the local workspace keep my files forever?

No. Explicitly saved local projects and results belong to the current browser's storage. Expiry, private browsing, storage limits, or clearing site data can remove them. Local storage is not cloud synchronization or a guaranteed backup. Keep original files and download results you need to retain.

## Do I need an account?

Many public tools are available without signing in. Account-based and Pro features have their own requirements. Check the current website for availability and commercial terms; this repository does not duplicate pricing or entitlement rules.

## Can I use Toolavio on a phone or install it?

Toolavio is designed for desktop and mobile browsers. Web-app installation and file sharing depend on the browser and operating system. Follow the instructions offered by the [Offline page](https://toolavio.com/en/offline/). This repository does not distribute native app installers or claim universal platform support.

## Does everything work offline?

No. Prepare supported toolkits while online and verify the tools you intend to use. In Toolavio 11.0.0, older packs remain stored but must be explicitly updated before use with the new app; a verified complete download replaces the previous copy. Larger resources may need their own download. Account services and network-dependent operations remain separate from locally available tools.

## What does a successful result check prove?

Only the checks actually performed, such as valid JSON syntax or a readable image format. It is not universal certification of meaning, visual fidelity, OCR accuracy, legal validity, or suitability for professional decisions. Review important results yourself.

## Can I combine tools and share the process?

[Flow](https://toolavio.com/en/flow/) connects compatible operations. A shared workflow is a reusable configuration; recipients supply their own inputs. Sharing a public tool link is different from explicitly sharing a generated file.

## Are Toolavio Core and Toolavio Action Engine available to install?

Toolavio Core remains a separate development initiative; no installable Core package is offered here. TAE is a hosted integration, not an application to install on your server.

**TAE 0.4.2 Build 1 / Toolavio 11.0.0 Build 2:** Free5 embeds the five original PDF tools on any HTTPS website without an account or domain approval. Widget and administration support 17 languages. Registered sites retain exact-origin authorisation and activation; their catalog contains 998 compatible entries including the five defaults. Other compatible tools must be explicitly selected and saved for each site. A catalog flag does not certify every input or browser. Camera capture and photo-to-text OCR are excluded. The [TAE Updates page](https://toolavio.com/tae/updates.html?lang=en&return_lang=en) shows component versions and confirmed publication status. The footer version check covers the five Free PDF tools only.

Free uses `/tae/free/embed.js`; Premium uses `/tae/premium/embed.js` and the existing registered-site permissions. Its enabled-tool catalog offers search, categories and replacing pages of up to 12 tools. Existing `/tae/embed.js` snippets remain compatible; billing and authorization checks do not change.

Start with **copy the generated code → paste it into a supported HTML area → publish the HTTPS page**. No customer-side application or database setup is needed. The [integration guide](../tae/README.md) explains the two modes, file limits and network requests. Processing engines and administration source remain private.

## Where should I report a problem?

Use [public issue forms](https://github.com/Toolavio/Toolavio/issues/new/choose) for reproducible bugs and suggestions that contain no private data. For account matters, contact [support](../SUPPORT.md). Send suspected security issues privately following [SECURITY.md](../SECURITY.md), not in a public issue.

## Where are the current release notes?

On the official [Toolavio Updates page](https://toolavio.com/en/updates.html). The website is the product's release-history reference; GitHub commits here describe changes to the public documentation, not software releases.
