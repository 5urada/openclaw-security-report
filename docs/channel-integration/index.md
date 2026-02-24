---
sidebar_position: 2
title: "Channel Integration"
---

# Channel Integration

## Attack Surface Definition

Vulnerabilities in third-party messaging platform integrations including Slack, Telegram, MS Teams, Discord, Matrix, Twitch, Google Chat, iMessage, Nostr, Nextcloud Talk, Feishu, BlueBubbles, and Tlon/Urbit.

## Summary Statistics

- **Total Advisories:** 20
- **Critical:** 1 | **High:** 14 | **Moderate:** 5 | **Low:** 0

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
