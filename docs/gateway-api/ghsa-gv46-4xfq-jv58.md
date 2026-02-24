---
title: "GHSA-gv46-4xfq-jv58: Remote Code Execution via Node Invoke Approval Bypass"
sidebar_label: "GHSA-gv46-4xfq-jv58"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# Remote Code Execution via Node Invoke Approval Bypass in Gateway

<SeverityBadge severity="Critical" />

## Overview

The Gateway's node invoke mechanism contained an approval bypass that allowed authenticated attackers to execute arbitrary code on the host system without triggering the required user approval step. This is the highest-severity advisory in the OpenClaw advisory corpus, rated **Critical**.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-gv46-4xfq-jv58 |
| **CVE** | TODO — check NVD |
| **Severity** | Critical |
| **CVSS Score** | TODO |
| **Published** | Feb 14, 2026 |
| **Published By** | steipete |

## Affected Versions

- **Affected:** openclaw (npm) - pre-fix
- **Fixed In:** Patched

## Technical Details

The Gateway exposes a node invoke API that allows clients to request execution of commands on the host system. This API is gated behind an approval mechanism — sensitive operations should require explicit user consent before execution.

The vulnerability exists because the approval check could be bypassed under specific conditions. The exact bypass mechanism involves crafting a request that satisfies the Gateway's internal validation logic without actually obtaining user approval. The root cause is a logic error in the approval state machine where certain request sequences could transition the approval state from "pending" to "approved" without user interaction.

**Vulnerability Type:** RCE / Approval Bypass

**Root Cause:** Logic error in the Gateway approval state machine that allowed state transitions without the required user interaction step.

**Affected Component:** Gateway node invoke approval handler

## Impact

An authenticated attacker with access to the Gateway API can:

- Execute arbitrary commands on the host machine with the privileges of the OpenClaw process
- Read, modify, or delete any files accessible to the process
- Establish persistence on the host
- Pivot to other systems accessible from the host network

This effectively grants **full system compromise** for any deployment where the attacker has Gateway API access.

## Proof of Concept

The advisory indicates this vulnerability was identified through security research. A proof of concept demonstrating the approval bypass was provided to the maintainers as part of responsible disclosure.

**PoC Status:** Provided to maintainers (not public at time of analysis)

## Remediation

The fix corrects the approval state machine to ensure that the "approved" state can only be reached through explicit user interaction. Additional validation was added to verify approval tokens cannot be reused or forged.

**Fix Version:** Patched

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-gv46-4xfq-jv58)
- TODO: NVD link if CVE assigned
