---
sidebar_position: 3
title: "Browser Tooling"
---

# Browser Tooling

## Attack Surface Definition

Vulnerabilities in browser automation features including the browser relay, Chrome DevTools Protocol (CDP) endpoints, Chrome extension relay, browser control endpoints, and browser file upload/download functionality.

## Summary Statistics

- **Total Advisories:** 8
- **Critical:** 0 | **High:** 8 | **Moderate:** 0 | **Low:** 0

## Advisory Table

| GHSA ID | Title | Severity | CVE |
|---------|-------|----------|-----|
| [GHSA-mr32-vwc2-5j6h](/docs/browser-tooling/ghsa-mr32-vwc2-5j6h) | Browser Relay /cdp websocket missing auth - cross-tab cookie access | High | TODO |
| [GHSA-3fqr-4cg8-h96q](/docs/browser-tooling/ghsa-3fqr-4cg8-h96q) | Cross-Site request forgery (CSRF) through loopback browser mutation endpoints | High | TODO |
| [GHSA-cv7m-c9jx-vg7q](/docs/browser-tooling/ghsa-cv7m-c9jx-vg7q) | Path traversal in browser upload allows local file read | High | TODO |
| [GHSA-qw99-grcx-4pvm](/docs/browser-tooling/ghsa-qw99-grcx-4pvm) | Chrome extension relay binds publicly due to wildcard treated as loopback | High | TODO |
| [GHSA-gq9c-wg68-gwj2](/docs/browser-tooling/ghsa-gq9c-wg68-gwj2) | Path traversal in browser trace/download output paths - arbitrary file writes | High | TODO |
| [GHSA-h9g4-589h-68xv](/docs/browser-tooling/ghsa-h9g4-589h-68xv) | Authentication bypass in sandbox browser bridge server | High | TODO |
| [GHSA-qpjj-47vm-64pj](/docs/browser-tooling/ghsa-qpjj-47vm-64pj) | Missing authentication for local browser-control endpoints | High | TODO |
| [GHSA-xwjm-j929-xq7c](/docs/browser-tooling/ghsa-xwjm-j929-xq7c) | Path Traversal in Browser Download Functionality | High | TODO |

## Pattern Analysis

TODO: Provide narrative analysis of the vulnerability patterns observed in this category.

## Advisories

- [GHSA-mr32-vwc2-5j6h: Browser Relay /cdp websocket missing auth - cross-tab cookie access](/docs/browser-tooling/ghsa-mr32-vwc2-5j6h)
- [GHSA-3fqr-4cg8-h96q: Cross-Site request forgery (CSRF) through loopback browser mutation endpoints](/docs/browser-tooling/ghsa-3fqr-4cg8-h96q)
- [GHSA-cv7m-c9jx-vg7q: Path traversal in browser upload allows local file read](/docs/browser-tooling/ghsa-cv7m-c9jx-vg7q)
- [GHSA-qw99-grcx-4pvm: Chrome extension relay binds publicly due to wildcard treated as loopback](/docs/browser-tooling/ghsa-qw99-grcx-4pvm)
- [GHSA-gq9c-wg68-gwj2: Path traversal in browser trace/download output paths - arbitrary file writes](/docs/browser-tooling/ghsa-gq9c-wg68-gwj2)
- [GHSA-h9g4-589h-68xv: Authentication bypass in sandbox browser bridge server](/docs/browser-tooling/ghsa-h9g4-589h-68xv)
- [GHSA-qpjj-47vm-64pj: Missing authentication for local browser-control endpoints](/docs/browser-tooling/ghsa-qpjj-47vm-64pj)
- [GHSA-xwjm-j929-xq7c: Path Traversal in Browser Download Functionality](/docs/browser-tooling/ghsa-xwjm-j929-xq7c)
