---
title: "GHSA-8mh7-phf8-xgfm: skills.status could leak secrets to operator.read clients"
sidebar_label: "GHSA-8mh7-phf8-xgfm"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# skills.status could leak secrets to operator.read clients

<SeverityBadge severity="High" />

## Overview

TODO: Write 1-2 sentence summary of this vulnerability.

> skills.status returned secrets to clients with only operator.read permission.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-8mh7-phf8-xgfm |
| **CVE** | TODO |
| **Severity** | High |
| **CVSS Score** | TODO |
| **Published** | Feb 15, 2026 |
| **Published By** | steipete |

## Affected Versions

- **Affected:** openclaw - skills.status endpoint
- **Fixed In:** Patched

## Technical Details

TODO: Explain the vulnerability mechanism, root cause, and affected code/component.

**Vulnerability Type:** Information Disclosure

## Impact

TODO: Describe what an attacker can achieve by exploiting this vulnerability.

## Proof of Concept

TODO: Note if PoC is publicly available or unknown.

**PoC Status:** Unknown

## Remediation

TODO: Describe the fix that was applied.

**Fix Version:** Patched

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-8mh7-phf8-xgfm)
- TODO: NVD link if CVE assigned
