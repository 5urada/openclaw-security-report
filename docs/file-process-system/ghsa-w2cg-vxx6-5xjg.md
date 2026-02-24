---
title: "GHSA-w2cg-vxx6-5xjg: Denial of service through large base64 media files allocating large buffers before limit checks"
sidebar_label: "GHSA-w2cg-vxx6-5xjg"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# Denial of service through large base64 media files allocating large buffers before limit checks

<SeverityBadge severity="High" />

## Overview

TODO: Write 1-2 sentence summary of this vulnerability.

> Large base64 media decoded before limit checks, allowing memory exhaustion.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-w2cg-vxx6-5xjg |
| **CVE** | TODO |
| **Severity** | High |
| **CVSS Score** | TODO |
| **Published** | Feb 15, 2026 |
| **Published By** | steipete |

## Affected Versions

- **Affected:** openclaw - media handling
- **Fixed In:** Patched

## Technical Details

TODO: Explain the vulnerability mechanism, root cause, and affected code/component.

**Vulnerability Type:** DoS - Memory Exhaustion

## Impact

TODO: Describe what an attacker can achieve by exploiting this vulnerability.

## Proof of Concept

TODO: Note if PoC is publicly available or unknown.

**PoC Status:** Unknown

## Remediation

TODO: Describe the fix that was applied.

**Fix Version:** Patched

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-w2cg-vxx6-5xjg)
- TODO: NVD link if CVE assigned
