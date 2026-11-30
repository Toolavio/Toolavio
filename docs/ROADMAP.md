# Public roadmap

**English — main** · [Italiano](ROADMAP_IT.md) · [Deutsch](ROADMAP_DE.md)

[Overview](../README.md) · [Try Toolavio](https://toolavio.com/) · [Practical use cases](USE_CASES.md) · [Official product updates](https://toolavio.com/en/updates.html)

This page explains the direction of Toolavio. It is not a release commitment, a delivery schedule, or a list of features that can all be downloaded from this repository.

## Available through the website

The platform provides a browser-based tool catalog, search, compatible file handoff, Flow, technical result checks, local workspace features, favorites, and selected offline toolkits. The tool, input format, browser, and feature access determine what is available in a particular workflow.

This list summarizes product capabilities, not a certification of every input, browser, or tool. The current website and its release notes remain the reference for published changes.

## Current product priorities

**Make common tasks simpler.** Keep the operation immediately accessible, reduce repeated file selection, and use plain-language labels. Advanced workflows should remain optional.

**Improve confidence in results.** Expand independent checks, describe destructive or lossy transformations, and make errors understandable. Do not treat a structurally valid file as proof of a correct document.

**Improve mobile use and accessibility.** Refine small-screen layouts, touch controls, keyboard navigation, loading feedback, and download paths.

**Improve language quality.** Keep the existing multilingual experience consistent and refine wording, instructions, and format-specific limitations.

## Toolavio Core — planned standalone modules

The goal is to extract suitable existing processing components from the website interface and make them independently testable and reusable. The first planned scope is CSV, TSV, and JSON processing.

A standalone module must have clear input/output contracts, documented limitations, and independent tests before it is described as available. No Core source package or public package-manager installation is offered here.

## Toolavio Action Engine — hosted PDF integration

The hosted service at `/tae/` supports five PDF page operations for authorized websites. Each installation requires exact HTTPS-origin verification, activation, and enabled tools. The [integration guide](../tae/README.md) describes the available scope and limits.

Current priorities include clear integration guidance and dependable feedback when access or connectivity changes. PDF processing is local; resources and authorization still require a connection. No additional tools, pricing, dates, or universal CMS compatibility are promised here.

## What would count as progress?

We want to describe progress through usable outcomes rather than tool counts or new feature names. The following are acceptance goals, not results already achieved across the whole product.

| Area | Outcome we want to demonstrate |
| --- | --- |
| First use | A person can identify the relevant tool and complete a supported task without learning the whole platform. |
| File continuity | Compatible steps reuse the selected input or intermediate result without unnecessary download and reselection. |
| Output quality | Representative results are checked against expected content, with transformations and limitations made clear. |
| Mobile use | The main action, settings, feedback, and result remain usable on the tested small-screen layouts. |
| Repeated work | A supported preset can be saved, reopened, understood, and used again with another input. |
| Sharing | A recipient can reconstruct a supported procedure with their own files, without receiving the sender's private input. |
| Core extraction | A selected module works outside the website with documented dependencies and reproducible tests. |
| TAE integration | An authorized external test page can embed and use a supported operation without conflicting with its host page. |

No fixed percentage, delivery date, or certification is implied by this table.

## Development sequence

The direction is to improve the existing product and hosted integration while evaluating a small reusable data module separately. Reuse must be demonstrated before creating independently maintained copies of the same operations.

A successful CSV/JSON extraction would not automatically make every PDF, image, or multimedia engine portable. Likewise, a successful embed on one test page would not establish compatibility with every content-management system.

**Core remains a development initiative; TAE has a published five-tool scope.** Further changes must be described as available only after they are released. This repository does not distribute their private implementation.

## Public presentation, private implementation

The software and internal development materials remain reserved. This repository is for explanation, user guidance, and safe feedback—not for distributing the Core or the website's source.

## Help prioritize useful work

[Suggest an improvement](https://github.com/Toolavio/Toolavio/issues/new?template=feature_request.yml) by describing a real task, the difficulty you encounter, and the result you need. A submitted request does not imply acceptance or a scheduled release.

Useful feedback explains where the workflow becomes unclear: choosing a tool, selecting an input, understanding an option, interpreting a result, or saving the output. Use fictional examples. Account details and security concerns belong in the private channels described in [Support](../SUPPORT.md) and [Security](../SECURITY.md).

For examples of the current documented workflows, read [Practical use cases](USE_CASES.md). Actual product release history stays on the official website rather than being duplicated here.
