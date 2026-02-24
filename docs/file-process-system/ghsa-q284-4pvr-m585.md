---
title: "GHSA-q284-4pvr-m585: OS Command Injection via Project Root Path in sshNodeCommand"
sidebar_label: "GHSA-q284-4pvr-m585"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# OS Command Injection via Project Root Path in sshNodeCommand

<SeverityBadge severity="High" />

## Overview

TODO: Write 1-2 sentence summary of this vulnerability.

> Two vulns in macOS SSH handling: sshNodeCommand interpolates unescaped project path into echo statement.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-q284-4pvr-m585 |
| **CVE** | TODO |
| **Severity** | High |
| **CVSS Score** | TODO |
| **Published** | Jan 31, 2026 |
| **Published By** | mitsuhiko |

## Affected Versions

- **Affected:** clawdbot/clawdbot macOS app &lt; v2026.1.29
- **Fixed In:** v2026.1.29

## Technical Details

TODO: Explain the vulnerability mechanism, root cause, and affected code/component.

**Vulnerability Type:** OS Command Injection

## Impact

TODO: Describe what an attacker can achieve by exploiting this vulnerability.

## Proof of Concept

TODO: Note if PoC is publicly available or unknown.

**PoC Status:** Unknown

## Remediation

TODO: Describe the fix that was applied.

**Fix Version:** v2026.1.29

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-q284-4pvr-m585)
- TODO: NVD link if CVE assigned
