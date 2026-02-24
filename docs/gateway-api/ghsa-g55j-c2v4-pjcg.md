---
title: "GHSA-g55j-c2v4-pjcg: Unauthenticated Local RCE via WebSocket config.apply"
sidebar_label: "GHSA-g55j-c2v4-pjcg"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# Unauthenticated Local RCE via WebSocket config.apply

<SeverityBadge severity="High" />

## Overview

TODO: Write 1-2 sentence summary of this vulnerability.

> Unauthenticated local client can use Gateway WebSocket API to write config via config.apply and set unsafe cliPath values.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-g55j-c2v4-pjcg |
| **CVE** | TODO |
| **Severity** | High |
| **CVSS Score** | TODO |
| **Published** | Feb 4, 2026 |
| **Published By** | steipete |

## Affected Versions

- **Affected:** openclaw (npm) - pre-fix
- **Fixed In:** 2026.1.20+

## Technical Details

TODO: Explain the vulnerability mechanism, root cause, and affected code/component.

**Vulnerability Type:** Unauthenticated RCE

## Impact

TODO: Describe what an attacker can achieve by exploiting this vulnerability.

## Proof of Concept

TODO: Note if PoC is publicly available or unknown.

**PoC Status:** Unknown

## Remediation

TODO: Describe the fix that was applied.

**Fix Version:** 2026.1.20+

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-g55j-c2v4-pjcg)
- TODO: NVD link if CVE assigned
