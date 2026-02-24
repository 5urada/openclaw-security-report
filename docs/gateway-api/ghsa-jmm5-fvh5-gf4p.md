---
title: "GHSA-jmm5-fvh5-gf4p: Non-constant-time token comparison in hooks authentication"
sidebar_label: "GHSA-jmm5-fvh5-gf4p"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# Non-constant-time token comparison in hooks authentication

<SeverityBadge severity="Moderate" />

## Overview

TODO: Write 1-2 sentence summary of this vulnerability.

> Hooks auth used non-constant-time string comparison, enabling timing attacks.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-jmm5-fvh5-gf4p |
| **CVE** | TODO |
| **Severity** | Moderate |
| **CVSS Score** | TODO |
| **Published** | Feb 15, 2026 |
| **Published By** | steipete |

## Affected Versions

- **Affected:** openclaw - hooks auth
- **Fixed In:** Patched

## Technical Details

TODO: Explain the vulnerability mechanism, root cause, and affected code/component.

**Vulnerability Type:** Timing Attack / Weak Auth

## Impact

TODO: Describe what an attacker can achieve by exploiting this vulnerability.

## Proof of Concept

TODO: Note if PoC is publicly available or unknown.

**PoC Status:** Unknown

## Remediation

TODO: Describe the fix that was applied.

**Fix Version:** Patched

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-jmm5-fvh5-gf4p)
- TODO: NVD link if CVE assigned
