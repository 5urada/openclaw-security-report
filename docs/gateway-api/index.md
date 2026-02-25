---
sidebar_position: 1
title: "Gateway & API"
---

# Gateway & API

## Attack Surface Definition

Vulnerabilities in the core gateway server, WebSocket API, authentication/connection handling, SSRF guards, and configuration management.

## Summary Statistics

- **Total Advisories:** 40
- **Critical:** 0 | **High:** 13 | **Moderate:** 23 | **Low:** 2 | **Unknown:** 2

## Advisory Table

| GHSA ID | Title | Severity | CVE |
|---------|-------|----------|-----|
| [GHSA-g8p2-7wf7-98mq](/docs/gateway-api/ghsa-g8p2-7wf7-98mq) | 1-Click RCE via Authentication Token Exfiltration From gatewayUrl | High | TODO |
| [GHSA-g55j-c2v4-pjcg](/docs/gateway-api/ghsa-g55j-c2v4-pjcg) | Unauthenticated Local RCE via WebSocket config.apply | High | TODO |
| [GHSA-jmm5-fvh5-gf4p](/docs/gateway-api/ghsa-jmm5-fvh5-gf4p) | Non-constant-time token comparison in hooks authentication | Moderate | TODO |
| [GHSA-47q7-97xp-m272](/docs/gateway-api/ghsa-47q7-97xp-m272) | Config writes could persist resolved $&#123;VAR&#125; secrets to disk | High | TODO |
| [GHSA-pv58-549p-qh99](/docs/gateway-api/ghsa-pv58-549p-qh99) | Unauthenticated discovery TXT records could steer routing and TLS pinning | Moderate | TODO |
| [GHSA-8mh7-phf8-xgfm](/docs/gateway-api/ghsa-8mh7-phf8-xgfm) | skills.status could leak secrets to operator.read clients | High | TODO |
| [GHSA-g6q9-8fvw-f7rf](/docs/gateway-api/ghsa-g6q9-8fvw-f7rf) | Gateway tool allowed unrestricted gatewayUrl override | High | TODO |
| [GHSA-943q-mwmv-hhvh](/docs/gateway-api/ghsa-943q-mwmv-hhvh) | Gateway /tools/invoke tool escalation + ACP permission auto-approval | High | TODO |
| [GHSA-gv46-4xfq-jv58](/docs/gateway-api/ghsa-gv46-4xfq-jv58) | Remote Code Execution via Node Invoke Approval Bypass in Gateway | Critical | TODO |
| [GHSA-hv93-r4j3-q65f](/docs/gateway-api/ghsa-hv93-r4j3-q65f) | Hook Session Key Override Enables Targeted Cross-Session Routing | Moderate | TODO |
| [GHSA-64qx-vpxx-mvqf](/docs/gateway-api/ghsa-64qx-vpxx-mvqf) | Arbitrary transcript path file write via gateway sessionFile | Moderate | TODO |
| [GHSA-xc7w-v5x6-cc87](/docs/gateway-api/ghsa-xc7w-v5x6-cc87) | Webhook auth bypass when gateway is behind a reverse proxy | High | TODO |
| [GHSA-rv39-79c4-7459](/docs/gateway-api/ghsa-rv39-79c4-7459) | Gateway connect could skip device identity checks | Moderate | TODO |
| [GHSA-fhvm-j76f-qmjv](/docs/gateway-api/ghsa-fhvm-j76f-qmjv) | Potential access-group authorization bypass if channel type lookup fails | High | TODO |
| [GHSA-mqpw-46fh-299h](/docs/gateway-api/ghsa-mqpw-46fh-299h) | Authorization bypass: operator.write can resolve exec approvals via chat.send /approve | High | TODO |
| [GHSA-7rcp-mxpq-72pj](/docs/gateway-api/ghsa-7rcp-mxpq-72pj) | Chutes manual OAuth state validation bypass - credential substitution | Moderate | TODO |
| [GHSA-v6c6-vqqg-w888](/docs/gateway-api/ghsa-v6c6-vqqg-w888) | Potential code execution via unsafe hook module path handling in Gateway | High | TODO |
| [GHSA-5xfq-5mr7-426q](/docs/gateway-api/ghsa-5xfq-5mr7-426q) | Unsanitized session ID enables path traversal in transcript file operations | Moderate | TODO |
| [GHSA-r294-2894-92j3](/docs/gateway-api/ghsa-r294-2894-92j3) | Stored XSS in exported session HTML viewer via markdown/raw-HTML rendering | Moderate | TODO |
| [GHSA-7jx5-9fjg-hp4m](/docs/gateway-api/ghsa-7jx5-9fjg-hp4m) | ACP permission auto-approval bypass via untrusted tool metadata | Moderate | TODO |
| [GHSA-6x2m-hqfw-hvpj](/docs/gateway-api/ghsa-6x2m-hqfw-hvpj) | Node exec approvals could be replayed across nodes | Moderate | TODO |
| [GHSA-2ww6-868g-2c56](/docs/gateway-api/ghsa-2ww6-868g-2c56) | HTML injection via unvalidated image MIME type in data-URL interpolation | Moderate | TODO |
| [GHSA-2j9j-gf59-p4p5](/docs/gateway-api/ghsa-2j9j-gf59-p4p5) | iOS deep link (openclaw://agent) can trigger gateway agent requests without local confirmation | Moderate | TODO |
| [GHSA-2ch6-x3g4-7759](/docs/gateway-api/ghsa-2ch6-x3g4-7759) | commands.allowFrom sender authorization accepted conversation identifiers via ctx.From | Moderate | TODO |
| [GHSA-wpph-cjgr-7c39](/docs/gateway-api/ghsa-wpph-cjgr-7c39) | Typed sender-key matching for toolsBySender prevents identity-collision policy bypass | Moderate | TODO |
| [GHSA-v6x2-2qvm-6gv8](/docs/gateway-api/ghsa-v6x2-2qvm-6gv8) | Gateway auth token reuse in owner ID prompt hashing fallback | Moderate | TODO |
| [GHSA-v3j7-34xh-6g3w](/docs/gateway-api/ghsa-v3j7-34xh-6g3w) | Loopback CDP probe can leak Gateway token to local listener | Moderate | TODO |
| [GHSA-rv2q-f2h5-6xmg](/docs/gateway-api/ghsa-rv2q-f2h5-6xmg) | Node role device-identity bypass allows unauthorized node.event injection | Moderate | TODO |
| [GHSA-9mph-4f7v-fmvh](/docs/gateway-api/ghsa-9mph-4f7v-fmvh) | Agent avatar symlink traversal in gateway session metadata | Moderate | TODO |
| [GHSA-5ghc-98wh-gwwf](/docs/gateway-api/ghsa-5ghc-98wh-gwwf) | Control UI Static File Handler Follows Symlinks and Allows Out-of-Root File Read | Moderate | TODO |
| [GHSA-vvjh-f6p9-5vcf](/docs/gateway-api/ghsa-vvjh-f6p9-5vcf) | ZDI-CAN-29311: OpenClaw Canvas Authentication Bypass Vulnerability | Moderate | TODO |
| [GHSA-jq4x-98m3-ggq6](/docs/gateway-api/ghsa-jq4x-98m3-ggq6) | ZDI-CAN-29312: OpenClaw Canvas Path Traversal Information Disclosure Vulnerability | Moderate | TODO |
| [GHSA-cjv3-m589-v3rx](/docs/gateway-api/ghsa-cjv3-m589-v3rx) | Canvas route hardening for mixed-trust deployments | Moderate | TODO |
| [GHSA-62f6-mrcj-v8h5](/docs/gateway-api/ghsa-62f6-mrcj-v8h5) | Runtime /debug override path accepted prototype-reserved keys | High | TODO |
| [GHSA-2rgf-hm63-5qph](/docs/gateway-api/ghsa-2rgf-hm63-5qph) | Improper X-Forwarded-For parsing behind trusted proxies allows client IP spoofing in security decisions | Moderate | TODO |
| [GHSA-2hm8-rqrm-xfjq](/docs/gateway-api/ghsa-2hm8-rqrm-xfjq) | Owner-only gateway tool access checks were incomplete in specific authenticated DM flows | High | TODO |
| [GHSA-37gc-85xm-2ww6](/docs/gateway-api/ghsa-37gc-85xm-2ww6) | Stored XSS in Control UI via unsanitized assistant name/avatar in inline script injection | Unknown | TODO |
| [GHSA-hff7-ccv5-52f8](/docs/gateway-api/ghsa-hff7-ccv5-52f8) | Gateway tokenless Tailscale auth applied to HTTP routes | Unknown | TODO |
| [GHSA-3cvx-236h-m9fj](/docs/gateway-api/ghsa-3cvx-236h-m9fj) | Opt-in insecure Control UI auth over plaintext HTTP could allow privileged access in affected releases | Low | TODO |
| [GHSA-cxpw-2g23-2vgw](/docs/gateway-api/ghsa-cxpw-2g23-2vgw) | OC-53: ACP prompt-size checks missing in local stdio bridge could reduce responsiveness with very large inputs | Low | TODO |

## Pattern Analysis

TODO: Provide narrative analysis of the vulnerability patterns observed in this category.

## Advisories

- [GHSA-g8p2-7wf7-98mq: 1-Click RCE via Authentication Token Exfiltration From gatewayUrl](/docs/gateway-api/ghsa-g8p2-7wf7-98mq)
- [GHSA-g55j-c2v4-pjcg: Unauthenticated Local RCE via WebSocket config.apply](/docs/gateway-api/ghsa-g55j-c2v4-pjcg)
- [GHSA-jmm5-fvh5-gf4p: Non-constant-time token comparison in hooks authentication](/docs/gateway-api/ghsa-jmm5-fvh5-gf4p)
- [GHSA-47q7-97xp-m272: Config writes could persist resolved $&#123;VAR&#125; secrets to disk](/docs/gateway-api/ghsa-47q7-97xp-m272)
- [GHSA-pv58-549p-qh99: Unauthenticated discovery TXT records could steer routing and TLS pinning](/docs/gateway-api/ghsa-pv58-549p-qh99)
- [GHSA-8mh7-phf8-xgfm: skills.status could leak secrets to operator.read clients](/docs/gateway-api/ghsa-8mh7-phf8-xgfm)
- [GHSA-g6q9-8fvw-f7rf: Gateway tool allowed unrestricted gatewayUrl override](/docs/gateway-api/ghsa-g6q9-8fvw-f7rf)
- [GHSA-943q-mwmv-hhvh: Gateway /tools/invoke tool escalation + ACP permission auto-approval](/docs/gateway-api/ghsa-943q-mwmv-hhvh)
- [GHSA-gv46-4xfq-jv58: Remote Code Execution via Node Invoke Approval Bypass in Gateway](/docs/gateway-api/ghsa-gv46-4xfq-jv58)
- [GHSA-hv93-r4j3-q65f: Hook Session Key Override Enables Targeted Cross-Session Routing](/docs/gateway-api/ghsa-hv93-r4j3-q65f)
- [GHSA-64qx-vpxx-mvqf: Arbitrary transcript path file write via gateway sessionFile](/docs/gateway-api/ghsa-64qx-vpxx-mvqf)
- [GHSA-xc7w-v5x6-cc87: Webhook auth bypass when gateway is behind a reverse proxy](/docs/gateway-api/ghsa-xc7w-v5x6-cc87)
- [GHSA-rv39-79c4-7459: Gateway connect could skip device identity checks](/docs/gateway-api/ghsa-rv39-79c4-7459)
- [GHSA-fhvm-j76f-qmjv: Potential access-group authorization bypass if channel type lookup fails](/docs/gateway-api/ghsa-fhvm-j76f-qmjv)
- [GHSA-mqpw-46fh-299h: Authorization bypass: operator.write can resolve exec approvals via chat.send /approve](/docs/gateway-api/ghsa-mqpw-46fh-299h)
- [GHSA-7rcp-mxpq-72pj: Chutes manual OAuth state validation bypass - credential substitution](/docs/gateway-api/ghsa-7rcp-mxpq-72pj)
- [GHSA-v6c6-vqqg-w888: Potential code execution via unsafe hook module path handling in Gateway](/docs/gateway-api/ghsa-v6c6-vqqg-w888)
- [GHSA-5xfq-5mr7-426q: Unsanitized session ID enables path traversal in transcript file operations](/docs/gateway-api/ghsa-5xfq-5mr7-426q)
- [GHSA-r294-2894-92j3: Stored XSS in exported session HTML viewer via markdown/raw-HTML rendering](/docs/gateway-api/ghsa-r294-2894-92j3)
- [GHSA-7jx5-9fjg-hp4m: ACP permission auto-approval bypass via untrusted tool metadata](/docs/gateway-api/ghsa-7jx5-9fjg-hp4m)
- [GHSA-6x2m-hqfw-hvpj: Node exec approvals could be replayed across nodes](/docs/gateway-api/ghsa-6x2m-hqfw-hvpj)
- [GHSA-2ww6-868g-2c56: HTML injection via unvalidated image MIME type in data-URL interpolation](/docs/gateway-api/ghsa-2ww6-868g-2c56)
- [GHSA-2j9j-gf59-p4p5: iOS deep link (openclaw://agent) can trigger gateway agent requests without local confirmation](/docs/gateway-api/ghsa-2j9j-gf59-p4p5)
- [GHSA-2ch6-x3g4-7759: commands.allowFrom sender authorization accepted conversation identifiers via ctx.From](/docs/gateway-api/ghsa-2ch6-x3g4-7759)
- [GHSA-wpph-cjgr-7c39: Typed sender-key matching for toolsBySender prevents identity-collision policy bypass](/docs/gateway-api/ghsa-wpph-cjgr-7c39)
- [GHSA-v6x2-2qvm-6gv8: Gateway auth token reuse in owner ID prompt hashing fallback](/docs/gateway-api/ghsa-v6x2-2qvm-6gv8)
- [GHSA-v3j7-34xh-6g3w: Loopback CDP probe can leak Gateway token to local listener](/docs/gateway-api/ghsa-v3j7-34xh-6g3w)
- [GHSA-rv2q-f2h5-6xmg: Node role device-identity bypass allows unauthorized node.event injection](/docs/gateway-api/ghsa-rv2q-f2h5-6xmg)
- [GHSA-9mph-4f7v-fmvh: Agent avatar symlink traversal in gateway session metadata](/docs/gateway-api/ghsa-9mph-4f7v-fmvh)
- [GHSA-5ghc-98wh-gwwf: Control UI Static File Handler Follows Symlinks and Allows Out-of-Root File Read](/docs/gateway-api/ghsa-5ghc-98wh-gwwf)
- [GHSA-vvjh-f6p9-5vcf: ZDI-CAN-29311: OpenClaw Canvas Authentication Bypass Vulnerability](/docs/gateway-api/ghsa-vvjh-f6p9-5vcf)
- [GHSA-jq4x-98m3-ggq6: ZDI-CAN-29312: OpenClaw Canvas Path Traversal Information Disclosure Vulnerability](/docs/gateway-api/ghsa-jq4x-98m3-ggq6)
- [GHSA-hff7-ccv5-52f8: Gateway tokenless Tailscale auth applied to HTTP routes](/docs/gateway-api/ghsa-hff7-ccv5-52f8)
- [GHSA-cjv3-m589-v3rx: Canvas route hardening for mixed-trust deployments](/docs/gateway-api/ghsa-cjv3-m589-v3rx)
- [GHSA-62f6-mrcj-v8h5: Runtime /debug override path accepted prototype-reserved keys](/docs/gateway-api/ghsa-62f6-mrcj-v8h5)
- [GHSA-3cvx-236h-m9fj: Opt-in insecure Control UI auth over plaintext HTTP could allow privileged access](/docs/gateway-api/ghsa-3cvx-236h-m9fj)
- [GHSA-2rgf-hm63-5qph: Improper X-Forwarded-For parsing behind trusted proxies allows client IP spoofing](/docs/gateway-api/ghsa-2rgf-hm63-5qph)
- [GHSA-2hm8-rqrm-xfjq: Owner-only gateway tool access checks were incomplete in specific authenticated DM flows](/docs/gateway-api/ghsa-2hm8-rqrm-xfjq)
- [GHSA-cxpw-2g23-2vgw: OC-53: ACP prompt-size checks missing in local stdio bridge](/docs/gateway-api/ghsa-cxpw-2g23-2vgw)
- [GHSA-37gc-85xm-2ww6: Stored XSS in Control UI via unsanitized assistant name/avatar](/docs/gateway-api/ghsa-37gc-85xm-2ww6)
