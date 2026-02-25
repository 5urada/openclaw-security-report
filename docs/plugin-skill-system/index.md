---
sidebar_position: 6
title: "Plugin & Skill System"
---

# Plugin & Skill System

## Attack Surface Definition

Vulnerabilities in the plugin/skill installation and management subsystem including path traversal in plugin archives, hook module loading, skill mirroring, and development tooling.

## Summary Statistics

- **Total Advisories:** 7
- **Critical:** 1 | **High:** 0 | **Moderate:** 4 | **Low:** 1 | **Unknown:** 1

## Advisory Table

| GHSA ID | Title | Severity | CVE |
|---------|-------|----------|-----|
| [GHSA-m7x8-2w3w-pr42](/docs/plugin-skill-system/ghsa-m7x8-2w3w-pr42) | Command injection in maintainer clawtributors updater | Moderate | TODO |
| [GHSA-qrq5-wjgg-rvqw](/docs/plugin-skill-system/ghsa-qrq5-wjgg-rvqw) | Path Traversal in Plugin Installation | Critical | TODO |
| [GHSA-7xhj-55q9-pc3m](/docs/plugin-skill-system/ghsa-7xhj-55q9-pc3m) | Hook transform module path allows traversal and arbitrary JS module loading | Low | TODO |
| [GHSA-5847-rm3g-23mw](/docs/plugin-skill-system/ghsa-5847-rm3g-23mw) | Hook auth rate limiter bypass via IPv4-mapped IPv6 client key variants | Moderate | TODO |
| [GHSA-ff98-w8hj-qrxf](/docs/plugin-skill-system/ghsa-ff98-w8hj-qrxf) | Plugin runtime command execution is part of trusted plugin boundary | Unknown | TODO |
| [GHSA-82g8-464f-2mv7](/docs/plugin-skill-system/ghsa-82g8-464f-2mv7) | Skill env override host env injection (defense-in-depth) | Moderate | TODO |
| [GHSA-mmpf-jwf4-h3qv](/docs/plugin-skill-system/ghsa-mmpf-jwf4-h3qv) | Option injection in pre-commit hook can stage ignored files | Moderate | TODO |

## Pattern Analysis

TODO: Provide narrative analysis of the vulnerability patterns observed in this category.

## Advisories

- [GHSA-m7x8-2w3w-pr42: Command injection in maintainer clawtributors updater](/docs/plugin-skill-system/ghsa-m7x8-2w3w-pr42)
- [GHSA-qrq5-wjgg-rvqw: Path Traversal in Plugin Installation](/docs/plugin-skill-system/ghsa-qrq5-wjgg-rvqw)
- [GHSA-7xhj-55q9-pc3m: Hook transform module path allows traversal and arbitrary JS module loading](/docs/plugin-skill-system/ghsa-7xhj-55q9-pc3m)
- [GHSA-5847-rm3g-23mw: Hook auth rate limiter bypass via IPv4-mapped IPv6 client key variants](/docs/plugin-skill-system/ghsa-5847-rm3g-23mw)
- [GHSA-ff98-w8hj-qrxf: Plugin runtime command execution is part of trusted plugin boundary](/docs/plugin-skill-system/ghsa-ff98-w8hj-qrxf)
- [GHSA-82g8-464f-2mv7: Skill env override host env injection (defense-in-depth)](/docs/plugin-skill-system/ghsa-82g8-464f-2mv7)
- [GHSA-mmpf-jwf4-h3qv: Option injection in pre-commit hook can stage ignored files](/docs/plugin-skill-system/ghsa-mmpf-jwf4-h3qv)
