---
sidebar_position: 3
title: Statistics
---

# Cross-Category Statistical Analysis

## Vulnerability Count by Category

| Category | Count | % of Total |
|----------|:-----:|:----------:|
| Exec Allowlist | 46 | 24.2% |
| Gateway & API | 40 | 21.1% |
| Channel Integration | 35 | 18.4% |
| File & Process System | 30 | 15.8% |
| Sandbox Isolation | 17 | 8.9% |
| Browser Tooling | 9 | 4.7% |
| Plugin & Skill System | 7 | 3.7% |
| Agent & Prompt Runtime | 6 | 3.2% |
| **Total** | **190** | **100%** |

## Severity Distribution

| Severity | Count | % of Total |
|----------|:-----:|:----------:|
| Critical | 3 | 1.6% |
| High | 49 | 25.8% |
| Moderate | 102 | 53.7% |
| Low | 17 | 8.9% |
| Unknown/Unrated | 19 | 10.0% |

## Severity by Category

| Category | Critical | High | Moderate | Low | Unknown |
|----------|:--------:|:----:|:--------:|:---:|:-------:|
| Exec Allowlist | 0 | 10 | 25 | 3 | 8 |
| Gateway & API | 0 | 13 | 23 | 2 | 2 |
| Channel Integration | 1 | 11 | 15 | 5 | 3 |
| File & Process System | 0 | 4 | 19 | 3 | 4 |
| Sandbox Isolation | 1 | 2 | 11 | 2 | 1 |
| Browser Tooling | 0 | 6 | 2 | 1 | 0 |
| Plugin & Skill System | 1 | 0 | 4 | 1 | 1 |
| Agent & Prompt Runtime | 0 | 3 | 3 | 0 | 0 |

## Disclosure Timeline

All 190 advisories were published within a **26-day window**:

| Date | Count | Cumulative |
|------|:-----:|:----------:|
| Jan 31, 2026 | 3 | 3 |
| Feb 4, 2026 | 2 | 5 |
| Feb 14, 2026 | 27 | 32 |
| Feb 15, 2026 | 24 | 56 |
| Feb 16, 2026 | 17 | 73 |
| Feb 18, 2026 | 12 | 85 |
| Feb 19, 2026 | 3 | 88 |
| Feb 20, 2026 | 3 | 91 |
| Feb 21, 2026 | 39 | 130 |
| Feb 23, 2026 | 36 | 166 |
| Feb 24, 2026 | 16 | 182 |
| Feb 25, 2026 | 8 | 190 |

The second major disclosure wave (Feb 18–25) added **117 advisories**, more than doubling the original corpus of 73. The Feb 21 and Feb 23 dates account for the largest single-day volumes at 39 and 36 advisories respectively.

## What the Distribution Tells Us

### Exec Allowlist is the Largest Single Attack Surface

With 46 advisories (24.2% of total), the exec-allowlist subsystem is the largest category by a significant margin. This surface was previously folded into "File & Process System" but warranted separation due to the sheer volume of distinct bypass techniques targeting `safeBins`, `system.run`, and the shell-wrapper approval pipeline.

**Recurring exec-allowlist patterns:**
- **Shell interpreter ambiguity** — `env -S`, `busybox sh -c`, `cmd.exe /c`, heredoc expansion, and line-continuation allow bypassing approval checks
- **PATH hijacking** — trusted dirs include writable locations that can be used to shadow allowlisted binaries
- **Environment variable injection** — `BASH_ENV`, `ENV`, `SHELLOPTS`, `PS4`, `$SHELL` redirect execution at shell startup

### Gateway & API Contains the Widest Integration Surface

Gateway & API reaches 40 advisories and contains the highest concentration of XSS, prototype pollution, token exfiltration, and authorization bypass findings. The 13 High-severity advisories reflect the direct exposure of the gateway to external clients.

### Sandbox Isolation is a High-Concern Category

With 17 advisories including 1 Critical (GHSA-h9g4-589h-68xv) and 2 High, the sandbox isolation surface shows a fundamental challenge: **workspace-only guards were applied inconsistently** across tools that operate in sandboxed contexts. Docker bind mount injection and the lack of noVNC authentication represent complete sandbox escape paths.

### Channel Integration Remains a Wide Integration Surface

35 advisories span dozens of messaging platforms. The core patterns are **mutable identifier trust** (usernames, display names, email) and **missing webhook authentication**, consistent with the original 73.

### Systemic Weakness Patterns (Updated)

1. **Exec Allowlist Bypass** — 46 advisories; shell interpreter complexity makes deterministic allow/deny extremely difficult
2. **Path Traversal / Symlink Escape** — appears in Browser Tooling, File & Process System, Sandbox Isolation, and Plugin & Skill System
3. **Missing / Bypassable Authentication** — appears in Gateway, Channel Integration, Browser Tooling, and Sandbox Isolation
4. **SSRF** — File & Process System, Channel Integration, Gateway & API all contain SSRF variants

### Security Posture Assessment

The 117-advisory expansion (73 → 190) represents an acceleration rather than a slowdown in discovery rate. Key observations:

- The **exec-allowlist** surface alone (46) exceeds the entire original corpus in size, suggesting the shell execution subsystem was under-audited in the initial release
- The introduction of **sandbox-isolation** as a distinct category signals that containerization was treated as a security boundary without adequate hardening
- The **Feb 25 batch** (8 advisories) is contemporaneous with this report, meaning active discovery was ongoing at time of writing

TODO: Add charts/visualizations for severity distribution and timeline
