---
title: "GHSA-mr32-vwc2-5j6h: Browser Relay /cdp WebSocket Missing Auth"
sidebar_label: "GHSA-mr32-vwc2-5j6h"
---

import SeverityBadge from '@site/src/components/SeverityBadge';

# Browser Relay /cdp WebSocket Missing Auth — Cross-Tab Cookie Access

<SeverityBadge severity="High" />

## Overview

The Browser Relay's `/cdp` WebSocket endpoint required no authentication token. Any website visited by the user could connect via a loopback WebSocket and use the Chrome DevTools Protocol to access cookies from other browser tabs or execute JavaScript in other tab contexts.

## Severity & Identifiers

| Field | Value |
|-------|-------|
| **GHSA ID** | GHSA-mr32-vwc2-5j6h |
| **CVE** | TODO — check NVD |
| **Severity** | High |
| **CVSS Score** | TODO |
| **Published** | Feb 14, 2026 |
| **Published By** | steipete |

## Affected Versions

- **Affected:** openclaw - browser relay
- **Fixed In:** Patched

## Technical Details

OpenClaw's Browser Relay component exposes a WebSocket endpoint at `/cdp` that provides Chrome DevTools Protocol access to the browser instance. This endpoint was bound to loopback (127.0.0.1) but did not require any authentication token to connect.

**Attack Scenario:**

1. User has OpenClaw's Browser Relay running (binds `/cdp` on localhost)
2. User visits a malicious website in their browser
3. The malicious page opens a WebSocket connection to `ws://127.0.0.1:<port>/cdp`
4. Connection succeeds because no auth token is required
5. Attacker's JavaScript uses CDP commands to:
   - Enumerate all open tabs
   - Read cookies from any tab (including auth cookies for banking, email, etc.)
   - Execute arbitrary JavaScript in the context of other tabs
   - Capture page content, credentials, or session tokens

**Vulnerability Type:** Missing Authentication / CDP Abuse

**Root Cause:** The `/cdp` endpoint relied solely on loopback binding for security, without requiring an authentication token. Browsers allow JavaScript to make WebSocket connections to loopback addresses.

## Impact

- **Cross-Tab Cookie Theft:** Attacker can read cookies from any open tab, including HttpOnly cookies via CDP
- **Session Hijacking:** Stolen authentication cookies enable account takeover
- **Arbitrary JS Execution:** CDP allows running JavaScript in the context of any tab
- **Zero-Click (after relay start):** Visiting any malicious page triggers the attack

## Proof of Concept

A minimal PoC would involve a web page with:

```javascript
const ws = new WebSocket('ws://127.0.0.1:PORT/cdp');
ws.onopen = () => {
  ws.send(JSON.stringify({id: 1, method: 'Target.getTargets'}));
};
```

**PoC Status:** Straightforward to reproduce from advisory description.

## Remediation

The fix adds authentication token verification to the `/cdp` WebSocket endpoint. Clients must now provide a valid auth token to establish a CDP connection.

**Fix Version:** Patched

## References

- [GitHub Security Advisory](https://github.com/openclaw/openclaw/security/advisories/GHSA-mr32-vwc2-5j6h)
- TODO: NVD link if CVE assigned
