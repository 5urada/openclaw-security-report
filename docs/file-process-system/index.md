---
sidebar_position: 4
title: "File & Process System"
---

# File & Process System

## Attack Surface Definition

Vulnerabilities in file I/O operations, media handling, archive extraction, path traversal in file operations, process management, and system-level interactions.

## Summary Statistics

- **Total Advisories:** 19
- **Critical:** 0 | **High:** 8 | **Moderate:** 9 | **Low:** 2

## Advisory Table

| GHSA ID | Title | Severity | CVE |
|---------|-------|----------|-----|
| [GHSA-q284-4pvr-m585](/docs/file-process-system/ghsa-q284-4pvr-m585) | OS Command Injection via Project Root Path in sshNodeCommand | High | TODO |
| [GHSA-mc68-q9jw-2h3v](/docs/file-process-system/ghsa-mc68-q9jw-2h3v) | Command Injection in Clawdbot Docker Execution via PATH Env Variable | High | TODO |
| [GHSA-r8g4-86fx-92mq](/docs/file-process-system/ghsa-r8g4-86fx-92mq) | OpenClaw may disclose local files via MEDIA: path staging | Moderate | TODO |
| [GHSA-jrvc-8ff5-2f9f](/docs/file-process-system/ghsa-jrvc-8ff5-2f9f) | SSRF guard bypass via full-form IPv4-mapped IPv6 | High | TODO |
| [GHSA-v892-hwpg-jwqp](/docs/file-process-system/ghsa-v892-hwpg-jwqp) | Path traversal (Zip Slip) in archive extraction during explicit installation commands | Moderate | TODO |
| [GHSA-j27p-hq53-9wgc](/docs/file-process-system/ghsa-j27p-hq53-9wgc) | Denial of service via unbounded URL-backed media fetch | Low | TODO |
| [GHSA-w2cg-vxx6-5xjg](/docs/file-process-system/ghsa-w2cg-vxx6-5xjg) | Denial of service through large base64 media files allocating large buffers before limit checks | High | TODO |
| [GHSA-h89v-j3x9-8wqj](/docs/file-process-system/ghsa-h89v-j3x9-8wqj) | DoS through unguarded archive extraction allowing high expansion/resource abuse | Moderate | TODO |
| [GHSA-q447-rj3r-2cgh](/docs/file-process-system/ghsa-q447-rj3r-2cgh) | Denial of service via unbounded webhook request body buffering | Moderate | TODO |
| [GHSA-jqpq-mgvm-f9r6](/docs/file-process-system/ghsa-jqpq-mgvm-f9r6) | Command hijacking via unsafe PATH handling (bootstrapping + node-host) | High | TODO |
| [GHSA-xvhf-x56f-2hpp](/docs/file-process-system/ghsa-xvhf-x56f-2hpp) | Exec approvals: safeBins could bypass stdin-only constraints via shell expansion | Moderate | TODO |
| [GHSA-h3f9-mjwj-w476](/docs/file-process-system/ghsa-h3f9-mjwj-w476) | Node host system.run rawCommand/command mismatch bypasses allowlist | Moderate | TODO |
| [GHSA-wfp2-v9c7-fh79](/docs/file-process-system/ghsa-wfp2-v9c7-fh79) | SSRF via attachment/media URL hydration | Moderate | TODO |
| [GHSA-56f2-hvwg-5743](/docs/file-process-system/ghsa-56f2-hvwg-5743) | SSRF in Image Tool Remote Fetch | Moderate | TODO |
| [GHSA-3hcm-ggvf-rch5](/docs/file-process-system/ghsa-3hcm-ggvf-rch5) | Exec allowlist bypass via command substitution/backticks inside double quotes | High | TODO |
| [GHSA-qj77-c3c8-9c3q](/docs/file-process-system/ghsa-qj77-c3c8-9c3q) | Windows cmd.exe parsing may bypass exec allowlist/approval gating | High | TODO |
| [GHSA-jfv4-h8mc-jcp8](/docs/file-process-system/ghsa-jfv4-h8mc-jcp8) | Process Safety - Unvalidated PID Kill via SIGKILL in Process Cleanup | Low | TODO |
| [GHSA-4564-pvr2-qq4h](/docs/file-process-system/ghsa-4564-pvr2-qq4h) | Shell injection in macOS keychain credential write | High | TODO |
| [GHSA-p25h-9q54-ffvw](/docs/file-process-system/ghsa-p25h-9q54-ffvw) | Zip Slip path traversal in tar archive extraction | Moderate | TODO |

## Pattern Analysis

TODO: Provide narrative analysis of the vulnerability patterns observed in this category.

## Advisories

- [GHSA-q284-4pvr-m585: OS Command Injection via Project Root Path in sshNodeCommand](/docs/file-process-system/ghsa-q284-4pvr-m585)
- [GHSA-mc68-q9jw-2h3v: Command Injection in Clawdbot Docker Execution via PATH Env Variable](/docs/file-process-system/ghsa-mc68-q9jw-2h3v)
- [GHSA-r8g4-86fx-92mq: OpenClaw may disclose local files via MEDIA: path staging](/docs/file-process-system/ghsa-r8g4-86fx-92mq)
- [GHSA-jrvc-8ff5-2f9f: SSRF guard bypass via full-form IPv4-mapped IPv6](/docs/file-process-system/ghsa-jrvc-8ff5-2f9f)
- [GHSA-v892-hwpg-jwqp: Path traversal (Zip Slip) in archive extraction during explicit installation commands](/docs/file-process-system/ghsa-v892-hwpg-jwqp)
- [GHSA-j27p-hq53-9wgc: Denial of service via unbounded URL-backed media fetch](/docs/file-process-system/ghsa-j27p-hq53-9wgc)
- [GHSA-w2cg-vxx6-5xjg: Denial of service through large base64 media files allocating large buffers before limit checks](/docs/file-process-system/ghsa-w2cg-vxx6-5xjg)
- [GHSA-h89v-j3x9-8wqj: DoS through unguarded archive extraction allowing high expansion/resource abuse](/docs/file-process-system/ghsa-h89v-j3x9-8wqj)
- [GHSA-q447-rj3r-2cgh: Denial of service via unbounded webhook request body buffering](/docs/file-process-system/ghsa-q447-rj3r-2cgh)
- [GHSA-jqpq-mgvm-f9r6: Command hijacking via unsafe PATH handling (bootstrapping + node-host)](/docs/file-process-system/ghsa-jqpq-mgvm-f9r6)
- [GHSA-xvhf-x56f-2hpp: Exec approvals: safeBins could bypass stdin-only constraints via shell expansion](/docs/file-process-system/ghsa-xvhf-x56f-2hpp)
- [GHSA-h3f9-mjwj-w476: Node host system.run rawCommand/command mismatch bypasses allowlist](/docs/file-process-system/ghsa-h3f9-mjwj-w476)
- [GHSA-wfp2-v9c7-fh79: SSRF via attachment/media URL hydration](/docs/file-process-system/ghsa-wfp2-v9c7-fh79)
- [GHSA-56f2-hvwg-5743: SSRF in Image Tool Remote Fetch](/docs/file-process-system/ghsa-56f2-hvwg-5743)
- [GHSA-3hcm-ggvf-rch5: Exec allowlist bypass via command substitution/backticks inside double quotes](/docs/file-process-system/ghsa-3hcm-ggvf-rch5)
- [GHSA-qj77-c3c8-9c3q: Windows cmd.exe parsing may bypass exec allowlist/approval gating](/docs/file-process-system/ghsa-qj77-c3c8-9c3q)
- [GHSA-jfv4-h8mc-jcp8: Process Safety - Unvalidated PID Kill via SIGKILL in Process Cleanup](/docs/file-process-system/ghsa-jfv4-h8mc-jcp8)
- [GHSA-4564-pvr2-qq4h: Shell injection in macOS keychain credential write](/docs/file-process-system/ghsa-4564-pvr2-qq4h)
- [GHSA-p25h-9q54-ffvw: Zip Slip path traversal in tar archive extraction](/docs/file-process-system/ghsa-p25h-9q54-ffvw)
