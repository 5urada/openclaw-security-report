---
sidebar_position: 2
title: "Channel Integration"
---

# Channel Integration

## Attack Surface Definition

Vulnerabilities in third-party messaging platform integrations spanning three sub-patterns: (1) allowlist authorization bypasses where sender identity checks rely on mutable platform fields (display names, usernames) rather than immutable identifiers; (2) webhook authentication failures where inbound platform requests are accepted without cryptographic verification, often exploitable via loopback or proxy trust exceptions; and (3) channel-scoped information disclosure and injection, where authenticated channel adapters leak credentials or accept malicious content into the processing pipeline. The Feishu extension accounts for a disproportionate share of sub-pattern 3, reflecting the complexity of its media and mention handling.

## Summary Statistics

- **Total Advisories:** 35
- **Critical:** 1 | **High:** 11 | **Moderate:** 15 | **Low:** 5 | **Unknown:** 3

## Advisory Table

| GHSA ID | Title | Severity | CVE |
|---------|-------|----------|-----|
| [GHSA-mp5h-m6qj-6292](/docs/channel-integration/ghsa-mp5h-m6qj-6292) | Telegram webhook requests accepted without verifying secret token when webhookSecret missing | Moderate | TODO |
| [GHSA-3m3q-x3gj-f79x](/docs/channel-integration/ghsa-3m3q-x3gj-f79x) | Optional voice-call plugin: webhook verification bypass behind proxy | High | TODO |
| [GHSA-33rq-m5x2-fvgf](/docs/channel-integration/ghsa-33rq-m5x2-fvgf) | Twitch allowFrom not enforced - unauthorized users trigger agent pipeline | High | TODO |
| [GHSA-pchc-86f6-8758](/docs/channel-integration/ghsa-pchc-86f6-8758) | BlueBubbles webhook auth bypass via loopback proxy trust | Moderate | TODO |
| [GHSA-8jpq-5h99-ff5r](/docs/channel-integration/ghsa-8jpq-5h99-ff5r) | Local file disclosure via sendMediaFeishu in Feishu extension | High | TODO |
| [GHSA-rq6g-px6m-c248](/docs/channel-integration/ghsa-rq6g-px6m-c248) | Google Chat shared-path webhook target ambiguity - cross-account misrouting | High | TODO |
| [GHSA-mj5r-hh7j-4gxf](/docs/channel-integration/ghsa-mj5r-hh7j-4gxf) | Telegram allowlist authorization accepted mutable usernames | High | TODO |
| [GHSA-g34w-4xqq-h79m](/docs/channel-integration/ghsa-g34w-4xqq-h79m) | iMessage group allowlist inherited DM pairing-store identities | Moderate | TODO |
| [GHSA-c37p-4qqg-3p76](/docs/channel-integration/ghsa-c37p-4qqg-3p76) | Twilio voice-call webhook auth bypass when ngrok loopback compatibility is enabled | High | TODO |
| [GHSA-pg2v-8xwh-qhcc](/docs/channel-integration/ghsa-pg2v-8xwh-qhcc) | SSRF in optional Tlon (Urbit) extension authentication | High | TODO |
| [GHSA-4hg8-92x6-h2f3](/docs/channel-integration/ghsa-4hg8-92x6-h2f3) | Missing Webhook Authentication in Telnyx Provider | Moderate | TODO |
| [GHSA-v773-r54f-q32w](/docs/channel-integration/ghsa-v773-r54f-q32w) | Slack: dmPolicy=open allowed any DM sender to run privileged slash commands | High | TODO |
| [GHSA-mv9j-6xhh-g383](/docs/channel-integration/ghsa-mv9j-6xhh-g383) | Unauthenticated Nostr profile HTTP endpoints allow remote profile tampering | Moderate | TODO |
| [GHSA-4rj2-gpmh-qq5x](/docs/channel-integration/ghsa-4rj2-gpmh-qq5x) | Inbound allowlist policy bypass in voice-call extension | High | TODO |
| [GHSA-7vwx-582j-j332](/docs/channel-integration/ghsa-7vwx-582j-j332) | MS Teams inbound attachment downloader leaks bearer tokens to allowlisted suffix domains | Critical | TODO |
| [GHSA-r5h9-vjqc-hq3r](/docs/channel-integration/ghsa-r5h9-vjqc-hq3r) | Nextcloud Talk allowlist bypass via actor.name display name spoofing | High | TODO |
| [GHSA-rmxw-jxxx-4cpc](/docs/channel-integration/ghsa-rmxw-jxxx-4cpc) | Matrix allowlist bypass via displayName and cross-homeserver localpart matching | High | TODO |
| [GHSA-rwj8-p9vq-25gv](/docs/channel-integration/ghsa-rwj8-p9vq-25gv) | LFI in BlueBubbles media path handling | High | TODO |
| [GHSA-x22m-j5qq-j49m](/docs/channel-integration/ghsa-x22m-j5qq-j49m) | Two SSRF via sendMediaFeishu and markdown image fetching in Feishu extension | High | TODO |
| [GHSA-chm2-m3w2-wcxm](/docs/channel-integration/ghsa-chm2-m3w2-wcxm) | Google Chat spoofing - allowlist authorized mutable email despite sender-ID mismatch | High | TODO |
| [GHSA-mc68-q9jw-2h3v](/docs/channel-integration/ghsa-mc68-q9jw-2h3v) | Command Injection in Clawdbot Docker Execution via PATH Environment Variable | Low | TODO |
| [GHSA-h656-5vcf-cm23](/docs/channel-integration/ghsa-h656-5vcf-cm23) | Telegram: Unauthorized Senders Trigger Media Download and Disk Write Before Access Check | Moderate | TODO |
| [GHSA-vqx8-9xxw-f2m7](/docs/channel-integration/ghsa-vqx8-9xxw-f2m7) | voice-call Twilio webhook replay could bypass manager dedupe because normalized event IDs were randomized per parse | Moderate | TODO |
| [GHSA-mfg5-7q5g-f37j](/docs/channel-integration/ghsa-mfg5-7q5g-f37j) | voice-call media stream validated streams after upgrade, which could allow pre-start unauthenticated sockets to increase resource pressure | Moderate | TODO |
| [GHSA-j4xf-96qf-rx69](/docs/channel-integration/ghsa-j4xf-96qf-rx69) | Feishu allowFrom authorization bypass via display-name collision | Moderate | TODO |
| [GHSA-4cqv-h74h-93j4](/docs/channel-integration/ghsa-4cqv-h74h-93j4) | Discord `allowFrom` slug-collision authorization bypass | Moderate | TODO |
| [GHSA-xwcr-v472-8hhr](/docs/channel-integration/ghsa-xwcr-v472-8hhr) | TTS model directives allowed provider switching by default | Moderate | TODO |
| [GHSA-vj3g-5px3-gr46](/docs/channel-integration/ghsa-vj3g-5px3-gr46) | Path traversal in Feishu media temp-file naming allows writes outside os.tmpdir() | Moderate | TODO |
| [GHSA-c6hr-w26q-c636](/docs/channel-integration/ghsa-c6hr-w26q-c636) | ReDoS and regex injection via unescaped Feishu mention metadata in RegExp construction | Moderate | TODO |
| [GHSA-5mx2-2mgw-x8rm](/docs/channel-integration/ghsa-5mx2-2mgw-x8rm) | BlueBubbles beta plugin webhook auth hardening (remove passwordless fallback) | Moderate | TODO |
| [GHSA-2prf-9cw7-fq62](/docs/channel-integration/ghsa-2prf-9cw7-fq62) | OC-91: WhatsApp reaction action bypasses JID authorization for allowFrom-restricted targets | Low | TODO |
| [GHSA-2mc2-g238-722j](/docs/channel-integration/ghsa-2mc2-g238-722j) | iMessage remote attachment SCP hardening (strict host-key checks and remoteHost validation) | Moderate | TODO |
| [GHSA-wh94-p5m6-mr7j](/docs/channel-integration/ghsa-wh94-p5m6-mr7j) | Discord moderation authorization used untrusted sender identity in tool-driven flows | Low | TODO |
| [GHSA-chf7-jq6g-qrwv](/docs/channel-integration/ghsa-chf7-jq6g-qrwv) | OC-17: Telegram bot token exposure via logs | Low | TODO |
| [GHSA-6hf3-mhgc-cm65](/docs/channel-integration/ghsa-6hf3-mhgc-cm65) | OC-07: Session tool visibility hardening and Telegram webhook secret fallback | Moderate | TODO |

## Pattern Analysis

TODO: Provide narrative analysis of the vulnerability patterns observed in this category.

## Advisories

- [GHSA-mp5h-m6qj-6292: Telegram webhook requests accepted without verifying secret token when webhookSecret missing](/docs/channel-integration/ghsa-mp5h-m6qj-6292)
- [GHSA-3m3q-x3gj-f79x: Optional voice-call plugin: webhook verification bypass behind proxy](/docs/channel-integration/ghsa-3m3q-x3gj-f79x)
- [GHSA-33rq-m5x2-fvgf: Twitch allowFrom not enforced - unauthorized users trigger agent pipeline](/docs/channel-integration/ghsa-33rq-m5x2-fvgf)
- [GHSA-pchc-86f6-8758: BlueBubbles webhook auth bypass via loopback proxy trust](/docs/channel-integration/ghsa-pchc-86f6-8758)
- [GHSA-8jpq-5h99-ff5r: Local file disclosure via sendMediaFeishu in Feishu extension](/docs/channel-integration/ghsa-8jpq-5h99-ff5r)
- [GHSA-rq6g-px6m-c248: Google Chat shared-path webhook target ambiguity - cross-account misrouting](/docs/channel-integration/ghsa-rq6g-px6m-c248)
- [GHSA-mj5r-hh7j-4gxf: Telegram allowlist authorization accepted mutable usernames](/docs/channel-integration/ghsa-mj5r-hh7j-4gxf)
- [GHSA-g34w-4xqq-h79m: iMessage group allowlist inherited DM pairing-store identities](/docs/channel-integration/ghsa-g34w-4xqq-h79m)
- [GHSA-c37p-4qqg-3p76: Twilio voice-call webhook auth bypass when ngrok loopback compatibility is enabled](/docs/channel-integration/ghsa-c37p-4qqg-3p76)
- [GHSA-pg2v-8xwh-qhcc: SSRF in optional Tlon (Urbit) extension authentication](/docs/channel-integration/ghsa-pg2v-8xwh-qhcc)
- [GHSA-4hg8-92x6-h2f3: Missing Webhook Authentication in Telnyx Provider](/docs/channel-integration/ghsa-4hg8-92x6-h2f3)
- [GHSA-v773-r54f-q32w: Slack: dmPolicy=open allowed any DM sender to run privileged slash commands](/docs/channel-integration/ghsa-v773-r54f-q32w)
- [GHSA-mv9j-6xhh-g383: Unauthenticated Nostr profile HTTP endpoints allow remote profile tampering](/docs/channel-integration/ghsa-mv9j-6xhh-g383)
- [GHSA-4rj2-gpmh-qq5x: Inbound allowlist policy bypass in voice-call extension](/docs/channel-integration/ghsa-4rj2-gpmh-qq5x)
- [GHSA-7vwx-582j-j332: MS Teams inbound attachment downloader leaks bearer tokens to allowlisted suffix domains](/docs/channel-integration/ghsa-7vwx-582j-j332)
- [GHSA-r5h9-vjqc-hq3r: Nextcloud Talk allowlist bypass via actor.name display name spoofing](/docs/channel-integration/ghsa-r5h9-vjqc-hq3r)
- [GHSA-rmxw-jxxx-4cpc: Matrix allowlist bypass via displayName and cross-homeserver localpart matching](/docs/channel-integration/ghsa-rmxw-jxxx-4cpc)
- [GHSA-rwj8-p9vq-25gv: LFI in BlueBubbles media path handling](/docs/channel-integration/ghsa-rwj8-p9vq-25gv)
- [GHSA-x22m-j5qq-j49m: Two SSRF via sendMediaFeishu and markdown image fetching in Feishu extension](/docs/channel-integration/ghsa-x22m-j5qq-j49m)
- [GHSA-chm2-m3w2-wcxm: Google Chat spoofing - allowlist authorized mutable email despite sender-ID mismatch](/docs/channel-integration/ghsa-chm2-m3w2-wcxm)
- [GHSA-mc68-q9jw-2h3v: Command Injection in Clawdbot Docker Execution via PATH Environment Variable](/docs/channel-integration/ghsa-mc68-q9jw-2h3v)
- [GHSA-h656-5vcf-cm23: Telegram: Unauthorized Senders Trigger Media Download and Disk Write Before Access Check](/docs/channel-integration/ghsa-h656-5vcf-cm23)
- [GHSA-vqx8-9xxw-f2m7: voice-call Twilio webhook replay could bypass manager dedupe](/docs/channel-integration/ghsa-vqx8-9xxw-f2m7)
- [GHSA-mfg5-7q5g-f37j: voice-call media stream validated streams after upgrade](/docs/channel-integration/ghsa-mfg5-7q5g-f37j)
- [GHSA-j4xf-96qf-rx69: Feishu allowFrom authorization bypass via display-name collision](/docs/channel-integration/ghsa-j4xf-96qf-rx69)
- [GHSA-4cqv-h74h-93j4: Discord allowFrom slug-collision authorization bypass](/docs/channel-integration/ghsa-4cqv-h74h-93j4)
- [GHSA-xwcr-v472-8hhr: TTS model directives allowed provider switching by default](/docs/channel-integration/ghsa-xwcr-v472-8hhr)
- [GHSA-vj3g-5px3-gr46: Path traversal in Feishu media temp-file naming allows writes outside os.tmpdir()](/docs/channel-integration/ghsa-vj3g-5px3-gr46)
- [GHSA-c6hr-w26q-c636: ReDoS and regex injection via unescaped Feishu mention metadata in RegExp construction](/docs/channel-integration/ghsa-c6hr-w26q-c636)
- [GHSA-5mx2-2mgw-x8rm: BlueBubbles beta plugin webhook auth hardening (remove passwordless fallback)](/docs/channel-integration/ghsa-5mx2-2mgw-x8rm)
- [GHSA-2prf-9cw7-fq62: OC-91: WhatsApp reaction action bypasses JID authorization](/docs/channel-integration/ghsa-2prf-9cw7-fq62)
- [GHSA-2mc2-g238-722j: iMessage remote attachment SCP hardening](/docs/channel-integration/ghsa-2mc2-g238-722j)
- [GHSA-wh94-p5m6-mr7j: Discord moderation authorization used untrusted sender identity](/docs/channel-integration/ghsa-wh94-p5m6-mr7j)
- [GHSA-chf7-jq6g-qrwv: OC-17: Telegram bot token exposure via logs](/docs/channel-integration/ghsa-chf7-jq6g-qrwv)
- [GHSA-6hf3-mhgc-cm65: OC-07: Session tool visibility hardening and Telegram webhook secret fallback](/docs/channel-integration/ghsa-6hf3-mhgc-cm65)
