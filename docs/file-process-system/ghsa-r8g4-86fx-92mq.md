---
title: "GHSA-r8g4-86fx-92mq: OpenClaw may disclose local files via MEDIA: path staging"
sidebar_label: "GHSA-r8g4-86fx-92mq"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# OpenClaw may disclose local files via MEDIA: path staging

<SeverityBadge severity="Moderate" />

## Overview

TODO: Write 1-2 sentence summary of this vulnerability.

> isValidMedia() allows arbitrary file paths enabling file exfiltration.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-r8g4-86fx-92mq |
| **CVE** | TODO |
| **Severity** | Moderate |
| **CVSS Score** | TODO |
| **Published** | Feb 4, 2026 |
| **Published By** | mitsuhiko |

## Affected Versions

- **Affected:** openclaw (npm) &lt;= 2026.1.29
- **Fixed In:** 2026.1.30

## Technical Details

TODO: Explain the vulnerability mechanism, root cause, and affected code/component.

**Vulnerability Type:** Local File Inclusion (LFI)

## Impact

TODO: Describe what an attacker can achieve by exploiting this vulnerability.

## Proof of Concept

TODO: Note if PoC is publicly available or unknown.

**PoC Status:** Unknown

## Remediation

TODO: Describe the fix that was applied.

**Fix Version:** 2026.1.30

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-r8g4-86fx-92mq)
- TODO: NVD link if CVE assigned
