---
sidebar_position: 1
title: "Gateway & API"
---

# Gateway & API

## Attack Surface Definition

Vulnerabilities in the core gateway server, WebSocket API, authentication/connection handling, SSRF guards, and configuration management.

## Summary Statistics

- **Total Advisories:** 18
- **Critical:** 1 | **High:** 10 | **Moderate:** 7 | **Low:** 0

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
