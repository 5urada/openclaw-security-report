---
sidebar_position: 2
title: Methodology
---

# Methodology

## Data Collection

All 73 security advisories were collected from the [OpenClaw GitHub Security Advisories](https://github.com/openclaw/openclaw/security/advisories) page. Each advisory was reviewed for:

- GHSA identifier and CVE assignment (if any)
- Severity rating (Critical / High / Moderate / Low)
- Affected versions and fixed versions
- Vulnerability type classification
- Technical details and root cause
- Remediation approach

## Categorization Framework

Advisories were classified into six **vulnerability surface categories** based on the primary architectural component affected:

### 1. Gateway & API
Core gateway server functionality including the WebSocket API, authentication and connection handling, SSRF guards, configuration management, and bootstrapping/startup paths.

### 2. Channel Integration
Third-party messaging platform integrations including Slack, Telegram, MS Teams, Twitch, Google Chat, Matrix, iMessage, Nostr, Nextcloud Talk, Feishu, BlueBubbles, Tlon/Urbit, and voice-call providers.

### 3. Browser Tooling
Browser automation features including the browser relay, Chrome DevTools Protocol (CDP) endpoints, Chrome extension relay, browser control HTTP endpoints, and browser file upload/download paths.

### 4. File & Process System
File I/O operations, media handling, archive extraction, path traversal in file operations, process lifecycle management, and system-level interactions.

### 5. Agent & Prompt Runtime
Agent execution runtime including prompt injection vectors, exec approval and allowlist bypass mechanisms, session isolation failures, and platform-specific command parsing inconsistencies.

### 6. Plugin & Skill System
Plugin/skill installation and management subsystem including path traversal in plugin archives, hook module loading and transform paths, skill mirroring, developer tooling scripts, and authentication mechanisms for hooks.

## Severity Assessment

Severity ratings used in this report are taken directly from the published GitHub Security Advisories. Where severity was not explicitly rated, advisories are categorized as "Unrated."

## Limitations

- This analysis is based solely on publicly disclosed advisory information
- Some advisories contain limited technical detail
- CVE assignments were not available for all advisories at time of analysis
- PoC availability is noted where publicly known but was not independently verified
