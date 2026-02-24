---
title: "GHSA-mp5h-m6qj-6292: Telegram webhook requests accepted without verifying secret token when webhookSecret missing"
sidebar_label: "GHSA-mp5h-m6qj-6292"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# Telegram webhook requests accepted without verifying secret token when webhookSecret missing

<SeverityBadge severity="Moderate" />

## Overview

TODO: Write 1-2 sentence summary of this vulnerability.

> Telegram webhook mode accepts requests without verifying secret token header when webhookSecret not set.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-mp5h-m6qj-6292 |
| **CVE** | TODO |
| **Severity** | Moderate |
| **CVSS Score** | TODO |
| **Published** | Feb 14, 2026 |
| **Published By** | steipete |

## Affected Versions

- **Affected:** openclaw - Telegram webhook mode
- **Fixed In:** Patched

## Technical Details

TODO: Explain the vulnerability mechanism, root cause, and affected code/component.

**Vulnerability Type:** Missing Auth (Webhook)

## Impact

TODO: Describe what an attacker can achieve by exploiting this vulnerability.

## Proof of Concept

TODO: Note if PoC is publicly available or unknown.

**PoC Status:** Unknown

## Remediation

TODO: Describe the fix that was applied.

**Fix Version:** Patched

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-mp5h-m6qj-6292)
- TODO: NVD link if CVE assigned
