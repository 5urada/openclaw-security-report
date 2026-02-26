---
sidebar_position: 4
title: "File & Process System"
---

# File & Process System

## Attack Surface Definition

Vulnerabilities in file I/O, media handling, archive extraction, and host-level process integration, spanning four sub-patterns: (1) path traversal and symlink exploitation in archive and file operations; (2) SSRF guard bypasses via non-standard IP address representations; (3) denial-of-service via resource exhaustion from unchecked input sizes; and (4) injection of unsanitized content into host-privileged operations including service file generation and task scheduler scripts. The SSRF sub-pattern is architecturally distinct from Gateway SSRF — these bypass the outbound fetch guard rather than the inbound connection handler.

## Summary Statistics

- **Total Advisories:** 31
- **Critical:** 0 | **High:** 5 | **Moderate:** 19 | **Low:** 3 | **Unknown:** 4

## Advisory Table

| GHSA ID | Title | Severity | CVE |
|---------|-------|----------|-----|
| [GHSA-r8g4-86fx-92mq](/docs/file-process-system/ghsa-r8g4-86fx-92mq) | OpenClaw may disclose local files via MEDIA: path staging | Moderate | TODO |
| [GHSA-jrvc-8ff5-2f9f](/docs/file-process-system/ghsa-jrvc-8ff5-2f9f) | SSRF guard bypass via full-form IPv4-mapped IPv6 | High | TODO |
| [GHSA-v892-hwpg-jwqp](/docs/file-process-system/ghsa-v892-hwpg-jwqp) | Path traversal (Zip Slip) in archive extraction during explicit installation commands | Moderate | TODO |
| [GHSA-j27p-hq53-9wgc](/docs/file-process-system/ghsa-j27p-hq53-9wgc) | Denial of service via unbounded URL-backed media fetch | Low | TODO |
| [GHSA-w2cg-vxx6-5xjg](/docs/file-process-system/ghsa-w2cg-vxx6-5xjg) | Denial of service through large base64 media files allocating large buffers before limit checks | High | TODO |
| [GHSA-h89v-j3x9-8wqj](/docs/file-process-system/ghsa-h89v-j3x9-8wqj) | DoS through unguarded archive extraction allowing high expansion/resource abuse | Moderate | TODO |
| [GHSA-q447-rj3r-2cgh](/docs/file-process-system/ghsa-q447-rj3r-2cgh) | Denial of service via unbounded webhook request body buffering | Moderate | TODO |
| [GHSA-wfp2-v9c7-fh79](/docs/file-process-system/ghsa-wfp2-v9c7-fh79) | SSRF via attachment/media URL hydration | Moderate | TODO |
| [GHSA-56f2-hvwg-5743](/docs/file-process-system/ghsa-56f2-hvwg-5743) | SSRF in Image Tool Remote Fetch | Moderate | TODO |
| [GHSA-jfv4-h8mc-jcp8](/docs/file-process-system/ghsa-jfv4-h8mc-jcp8) | Process Safety - Unvalidated PID Kill via SIGKILL in Process Cleanup | Low | TODO |
| [GHSA-4564-pvr2-qq4h](/docs/file-process-system/ghsa-4564-pvr2-qq4h) | Shell injection in macOS keychain credential write | High | TODO |
| [GHSA-p25h-9q54-ffvw](/docs/file-process-system/ghsa-p25h-9q54-ffvw) | Zip Slip path traversal in tar archive extraction | Moderate | TODO |
| [GHSA-33hm-cq8r-wc49](/docs/file-process-system/ghsa-33hm-cq8r-wc49) | Temporary path handling could write outside OpenClaw temp boundary | Moderate | TODO |
| [GHSA-rxxp-482v-7mrh](/docs/file-process-system/ghsa-rxxp-482v-7mrh) | Inbound media downloads could exceed configured byte limits before rejection across multiple channels | Moderate | TODO |
| [GHSA-rx3g-mvc3-qfjf](/docs/file-process-system/ghsa-rx3g-mvc3-qfjf) | Avatar symlink traversal can expose out-of-workspace local files | Moderate | TODO |
| [GHSA-jxrq-8fm4-9p58](/docs/file-process-system/ghsa-jxrq-8fm4-9p58) | Zip extraction symlink traversal could write outside destination | Moderate | TODO |
| [GHSA-659f-22xc-98f2](/docs/file-process-system/ghsa-659f-22xc-98f2) | Hook transform path containment missed symlink-resolved escapes | Low | TODO |
| [GHSA-4rqq-w8v4-7p47](/docs/file-process-system/ghsa-4rqq-w8v4-7p47) | Incomplete IPv4 special-use SSRF blocking in web fetch guard | Moderate | TODO |
| [GHSA-x2g4-7mj7-2hhj](/docs/file-process-system/ghsa-x2g4-7mj7-2hhj) | OC-65: overflow compaction retry counter reset after truncation amplifies bounded retry/cost cycles | Moderate | TODO |
| [GHSA-vffc-f7r7-rx2w](/docs/file-process-system/ghsa-vffc-f7r7-rx2w) | Improper Neutralization of Line Breaks in systemd Unit Generation Enables Local Command Execution (Linux) | High | TODO |
| [GHSA-pj5x-38rw-6fph](/docs/file-process-system/ghsa-pj5x-38rw-6fph) | Command Injection via unescaped environment assignments in Windows Scheduled Task script generation | Unknown | TODO |
| [GHSA-mqr9-vqhq-3jxw](/docs/file-process-system/ghsa-mqr9-vqhq-3jxw) | Windows Scheduled Task script generation allowed local command injection via unsafe cmd argument handling | Moderate | TODO |
| [GHSA-jjgj-cpp9-cvpv](/docs/file-process-system/ghsa-jjgj-cpp9-cvpv) | Local File Exfiltration via MCP Tool Result MEDIA: Directive Injection | Moderate | TODO |
| [GHSA-8fmp-37rc-p5g7](/docs/file-process-system/ghsa-8fmp-37rc-p5g7) | Config env vars allowed startup env injection into service runtime | Moderate | TODO |
| [GHSA-8cp7-rp8r-mg77](/docs/file-process-system/ghsa-8cp7-rp8r-mg77) | SSRF guard bypass via IPv6 transition over ISATAP | Moderate | TODO |
| [GHSA-56pc-6hvp-4gv4](/docs/file-process-system/ghsa-56pc-6hvp-4gv4) | OC-06: Arbitrary file read via $include directive | Unknown | TODO |
| [GHSA-r6h2-5gqq-v5v6](/docs/file-process-system/ghsa-r6h2-5gqq-v5v6) | OC-22: Reject symlinks in local skill packaging script | Moderate | TODO |
| [GHSA-r5fq-947m-xm57](/docs/file-process-system/ghsa-r5fq-947m-xm57) | Path traversal in apply_patch could write/delete files outside the workspace | High | TODO |
| [GHSA-p536-vvpp-9mc8](/docs/file-process-system/ghsa-p536-vvpp-9mc8) | Web Fetch DoS via unbounded response parsing | Unknown | TODO |
| [GHSA-h7f7-89mm-pqh6](/docs/file-process-system/ghsa-h7f7-89mm-pqh6) | Harden skill download target directory validation | Moderate | TODO |
| [GHSA-w45g-5746-x9fp](/docs/file-process-system/ghsa-w45g-5746-x9fp) | Harden cron webhook delivery against SSRF | Low | TODO |

## Pattern Analysis

TODO: Provide narrative analysis of the vulnerability patterns observed in this category.

## Advisories

- [GHSA-r8g4-86fx-92mq: OpenClaw may disclose local files via MEDIA: path staging](/docs/file-process-system/ghsa-r8g4-86fx-92mq)
- [GHSA-jrvc-8ff5-2f9f: SSRF guard bypass via full-form IPv4-mapped IPv6](/docs/file-process-system/ghsa-jrvc-8ff5-2f9f)
- [GHSA-v892-hwpg-jwqp: Path traversal (Zip Slip) in archive extraction during explicit installation commands](/docs/file-process-system/ghsa-v892-hwpg-jwqp)
- [GHSA-j27p-hq53-9wgc: Denial of service via unbounded URL-backed media fetch](/docs/file-process-system/ghsa-j27p-hq53-9wgc)
- [GHSA-w2cg-vxx6-5xjg: Denial of service through large base64 media files allocating large buffers before limit checks](/docs/file-process-system/ghsa-w2cg-vxx6-5xjg)
- [GHSA-h89v-j3x9-8wqj: DoS through unguarded archive extraction allowing high expansion/resource abuse](/docs/file-process-system/ghsa-h89v-j3x9-8wqj)
- [GHSA-q447-rj3r-2cgh: Denial of service via unbounded webhook request body buffering](/docs/file-process-system/ghsa-q447-rj3r-2cgh)
- [GHSA-wfp2-v9c7-fh79: SSRF via attachment/media URL hydration](/docs/file-process-system/ghsa-wfp2-v9c7-fh79)
- [GHSA-56f2-hvwg-5743: SSRF in Image Tool Remote Fetch](/docs/file-process-system/ghsa-56f2-hvwg-5743)
- [GHSA-jfv4-h8mc-jcp8: Process Safety - Unvalidated PID Kill via SIGKILL in Process Cleanup](/docs/file-process-system/ghsa-jfv4-h8mc-jcp8)
- [GHSA-4564-pvr2-qq4h: Shell injection in macOS keychain credential write](/docs/file-process-system/ghsa-4564-pvr2-qq4h)
- [GHSA-p25h-9q54-ffvw: Zip Slip path traversal in tar archive extraction](/docs/file-process-system/ghsa-p25h-9q54-ffvw)
- [GHSA-33hm-cq8r-wc49: Temporary path handling could write outside OpenClaw temp boundary](/docs/file-process-system/ghsa-33hm-cq8r-wc49)
- [GHSA-rxxp-482v-7mrh: Inbound media downloads could exceed configured byte limits before rejection](/docs/file-process-system/ghsa-rxxp-482v-7mrh)
- [GHSA-rx3g-mvc3-qfjf: Avatar symlink traversal can expose out-of-workspace local files](/docs/file-process-system/ghsa-rx3g-mvc3-qfjf)
- [GHSA-jxrq-8fm4-9p58: Zip extraction symlink traversal could write outside destination](/docs/file-process-system/ghsa-jxrq-8fm4-9p58)
- [GHSA-659f-22xc-98f2: Hook transform path containment missed symlink-resolved escapes](/docs/file-process-system/ghsa-659f-22xc-98f2)
- [GHSA-4rqq-w8v4-7p47: Incomplete IPv4 special-use SSRF blocking in web fetch guard](/docs/file-process-system/ghsa-4rqq-w8v4-7p47)
- [GHSA-x2g4-7mj7-2hhj: OC-65: overflow compaction retry counter reset after truncation](/docs/file-process-system/ghsa-x2g4-7mj7-2hhj)
- [GHSA-vffc-f7r7-rx2w: Improper Neutralization of Line Breaks in systemd Unit Generation Enables Local Command Execution](/docs/file-process-system/ghsa-vffc-f7r7-rx2w)
- [GHSA-pj5x-38rw-6fph: Command Injection via unescaped environment assignments in Windows Scheduled Task script generation](/docs/file-process-system/ghsa-pj5x-38rw-6fph)
- [GHSA-mqr9-vqhq-3jxw: Windows Scheduled Task script generation allowed local command injection](/docs/file-process-system/ghsa-mqr9-vqhq-3jxw)
- [GHSA-jjgj-cpp9-cvpv: Local File Exfiltration via MCP Tool Result MEDIA: Directive Injection](/docs/file-process-system/ghsa-jjgj-cpp9-cvpv)
- [GHSA-8fmp-37rc-p5g7: Config env vars allowed startup env injection into service runtime](/docs/file-process-system/ghsa-8fmp-37rc-p5g7)
- [GHSA-8cp7-rp8r-mg77: SSRF guard bypass via IPv6 transition over ISATAP](/docs/file-process-system/ghsa-8cp7-rp8r-mg77)
- [GHSA-56pc-6hvp-4gv4: OC-06: Arbitrary file read via $include directive](/docs/file-process-system/ghsa-56pc-6hvp-4gv4)
- [GHSA-r6h2-5gqq-v5v6: OC-22: Reject symlinks in local skill packaging script](/docs/file-process-system/ghsa-r6h2-5gqq-v5v6)
- [GHSA-r5fq-947m-xm57: Path traversal in apply_patch could write/delete files outside the workspace](/docs/file-process-system/ghsa-r5fq-947m-xm57)
- [GHSA-p536-vvpp-9mc8: Web Fetch DoS via unbounded response parsing](/docs/file-process-system/ghsa-p536-vvpp-9mc8)
- [GHSA-h7f7-89mm-pqh6: Harden skill download target directory validation](/docs/file-process-system/ghsa-h7f7-89mm-pqh6)
- [GHSA-w45g-5746-x9fp: Harden cron webhook delivery against SSRF](/docs/file-process-system/ghsa-w45g-5746-x9fp)
