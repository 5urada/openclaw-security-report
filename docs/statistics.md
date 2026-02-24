---
sidebar_position: 3
title: Statistics
---

# Cross-Category Statistical Analysis

## Vulnerability Count by Category

| Category | Count | % of Total |
|----------|:-----:|:----------:|
| Channel Integration | 20 | 27.4% |
| Gateway & API | 18 | 24.7% |
| File & Process System | 19 | 26.0% |
| Browser Tooling | 8 | 11.0% |
| Agent & Prompt Runtime | 4 | 5.5% |
| Plugin & Skill System | 4 | 5.5% |
| **Total** | **73** | **100%** |

## Severity Distribution

| Severity | Count | % of Total |
|----------|:-----:|:----------:|
| Critical | 3 | 4.1% |
| High | 44 | 60.3% |
| Moderate | 23 | 31.5% |
| Low | 3 | 4.1% |
| Unrated | 0 | 0.0% |

## Severity by Category

| Category | Critical | High | Moderate | Low | Unrated |
|----------|:--------:|:----:|:--------:|:---:|:-------:|
| Gateway & API | 1 | 10 | 7 | 0 | 0 |
| Channel Integration | 1 | 14 | 5 | 0 | 0 |
| Browser Tooling | 0 | 8 | 0 | 0 | 0 |
| File & Process System | 0 | 8 | 9 | 2 | 0 |
| Agent & Prompt Runtime | 0 | 4 | 0 | 0 | 0 |
| Plugin & Skill System | 1 | 0 | 2 | 1 | 0 |

## Disclosure Timeline

All 73 advisories were published within a **17-day window**:

| Date | Count | Cumulative |
|------|:-----:|:----------:|
| Jan 31, 2026 | 3 | 3 |
| Feb 4, 2026 | 2 | 5 |
| Feb 14, 2026 | 27 | 32 |
| Feb 15, 2026 | 24 | 56 |
| Feb 16, 2026 | 17 | 73 |

The bulk of disclosures (68 of 73) occurred in a concentrated **3-day period from February 14-16**, suggesting a coordinated disclosure event or audit completion.

## What the Distribution Tells Us

### Channel Integration is the Widest Attack Surface

With 20 advisories (27.4% of total), channel integrations represent the most vulnerability-dense surface. Recurring themes include:

- **Allowlist bypasses** via mutable identifiers (usernames, display names, email)
- **Missing webhook authentication** in optional providers
- **Insufficient SSRF protection** in media/attachment handling

### Gateway & API Contains the Highest-Impact Findings

While numerically smaller, the Gateway & API surface contains the **only Critical-rated RCE** (GHSA-gv46-4xfq-jv58) and concentrates the most severe findings. 10 of 14 gateway advisories are rated High or Critical.

### Systemic Weakness Patterns

1. **Path Traversal / Zip Slip** — appears in Browser Tooling, File & Process System, and Plugin & Skill System
2. **Missing / Bypassable Authentication** — appears in Gateway, Channel Integration, and Browser Tooling
3. **Allowlist / Approval Bypass** — appears in Agent & Prompt Runtime and Channel Integration

### Security Posture Assessment

The concentration of 73 advisories in under three weeks suggests:

- **Rapid feature expansion** outpaced security review
- **Integration testing gaps** — many channel-specific vulnerabilities could have been caught with standard security checklists
- **Inconsistent trust boundaries** — loopback assumptions, mutable identifier trust, and missing SSRF guards indicate a lack of unified security policy

TODO: Add charts/visualizations for severity distribution and timeline
