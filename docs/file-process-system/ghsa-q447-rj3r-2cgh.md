---
title: "GHSA-q447-rj3r-2cgh: Denial of service via unbounded webhook request body buffering"
sidebar_label: "GHSA-q447-rj3r-2cgh"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# Denial of service via unbounded webhook request body buffering

<SeverityBadge severity="Moderate" />

## Overview

TODO: Write 1-2 sentence summary of this vulnerability.

> Webhook endpoints buffered request bodies without size limits.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-q447-rj3r-2cgh |
| **CVE** | TODO |
| **Severity** | Moderate |
| **CVSS Score** | TODO |
| **Published** | Feb 15, 2026 |
| **Published By** | steipete |

## Affected Versions

- **Affected:** openclaw - webhook endpoints
- **Fixed In:** Patched

## Technical Details

TODO: Explain the vulnerability mechanism, root cause, and affected code/component.

**Vulnerability Type:** DoS - Unbounded Buffering

## Impact

TODO: Describe what an attacker can achieve by exploiting this vulnerability.

## Proof of Concept

TODO: Note if PoC is publicly available or unknown.

**PoC Status:** Unknown

## Remediation

TODO: Describe the fix that was applied.

**Fix Version:** Patched

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-q447-rj3r-2cgh)
- TODO: NVD link if CVE assigned
