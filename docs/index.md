---
slug: /
sidebar_position: 1
title: Executive Summary
---

# OpenClaw Security Report

**A Technical Analysis of Vulnerability Surfaces in OpenClaw**

## Executive Summary

This report presents a comprehensive analysis of **73 security advisories** disclosed against the OpenClaw project between January and February 2026. The advisories span a wide range of vulnerability classes — from critical remote code execution flaws in the core gateway to authentication bypasses across dozens of third-party channel integrations.

The vulnerabilities have been systematically categorized into **six attack surface areas** to identify structural patterns, recurring weakness classes, and areas of highest risk concentration.

### Key Findings

- **73 total advisories** disclosed in a concentrated January–February 2026 window
- **4 Critical**, **39 High**, **22 Moderate**, **3 Low**, and **5 unrated** severity findings
- **Channel Integration** surfaces account for the largest share of vulnerabilities (24 advisories)
- The **Gateway & API** surface contains the highest-severity findings including the sole Critical-rated RCE
- Systemic patterns emerge around allowlist bypass, missing authentication, and path traversal

### Vulnerability Surface Categories

| Category | Advisory Count | Critical | High | Description |
|----------|:-:|:-:|:-:|-------------|
| [Gateway & API](/docs/gateway-api/) | 14 | 1 | 10 | Core gateway server, WebSocket API, auth |
| [Channel Integration](/docs/channel-integration/) | 24 | 1 | 14 | Third-party messaging platform integrations |
| [Browser Tooling](/docs/browser-tooling/) | 8 | 0 | 7 | Browser relay, CDP, browser control |
| [File & Process System](/docs/file-process-system/) | 13 | 0 | 5 | File I/O, media, archives, process mgmt |
| [Agent & Prompt Runtime](/docs/agent-prompt-runtime/) | 8 | 0 | 5 | Exec approvals, prompt injection, sessions |
| [Plugin & Skill System](/docs/plugin-skill-system/) | 6 | 1 | 1 | Plugin install, hooks, skill mirroring |

### Disclosure Timeline

All 73 advisories were published between **January 31, 2026** and **February 16, 2026** — a 17-day mass disclosure event primarily driven by two security researchers: **steipete** and **mitsuhiko**.

---

*This report was prepared as part of a technical security analysis. See [Methodology](/docs/methodology) for categorization criteria and [Statistics](/docs/statistics) for cross-category analysis.*
