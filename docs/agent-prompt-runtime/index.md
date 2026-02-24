---
sidebar_position: 5
title: "Agent & Prompt Runtime"
---

# Agent & Prompt Runtime

## Attack Surface Definition

Vulnerabilities in the agent execution runtime including prompt injection vectors, exec approval/allowlist bypasses, session isolation failures, and command parsing inconsistencies.

## Summary Statistics

- **Total Advisories:** 4
- **Critical:** 0 | **High:** 4 | **Moderate:** 0 | **Low:** 0

## Advisory Table

| GHSA ID | Title | Severity | CVE |
|---------|-------|----------|-----|
| [GHSA-782p-5fr5-7fj8](/docs/agent-prompt-runtime/ghsa-782p-5fr5-7fj8) | Slack integration: channel metadata influencing system prompts | High | TODO |
| [GHSA-w5c7-9qqw-6645](/docs/agent-prompt-runtime/ghsa-w5c7-9qqw-6645) | Inter-session prompts could be treated as direct user instructions | High | TODO |
| [GHSA-7q2j-c4q5-rm27](/docs/agent-prompt-runtime/ghsa-7q2j-c4q5-rm27) | OpenClaw macOS deep link confirmation truncation conceals executed agent message | High | TODO |
| [GHSA-g27f-9qjv-22pm](/docs/agent-prompt-runtime/ghsa-g27f-9qjv-22pm) | OpenClaw log poisoning (indirect prompt injection) via WebSocket headers | High | TODO |

## Pattern Analysis

TODO: Provide narrative analysis of the vulnerability patterns observed in this category.

## Advisories

- [GHSA-782p-5fr5-7fj8: Slack integration: channel metadata influencing system prompts](/docs/agent-prompt-runtime/ghsa-782p-5fr5-7fj8)
- [GHSA-w5c7-9qqw-6645: Inter-session prompts could be treated as direct user instructions](/docs/agent-prompt-runtime/ghsa-w5c7-9qqw-6645)
- [GHSA-7q2j-c4q5-rm27: OpenClaw macOS deep link confirmation truncation conceals executed agent message](/docs/agent-prompt-runtime/ghsa-7q2j-c4q5-rm27)
- [GHSA-g27f-9qjv-22pm: OpenClaw log poisoning (indirect prompt injection) via WebSocket headers](/docs/agent-prompt-runtime/ghsa-g27f-9qjv-22pm)
