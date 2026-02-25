---
sidebar_position: 7
title: "Exec Allowlist"
---

# Exec Allowlist

## Attack Surface Definition

Vulnerabilities in `safeBins`, `system.run` shell wrappers, exec approval bypass, PATH hijacking, and shell env injection attacks on the execution allowlist subsystem. This category was previously part of the file-process category and was separated due to the volume and specificity of allowlist-related findings.

## Summary Statistics

- **Total Advisories:** 46
- **Critical:** 0 | **High:** 10 | **Moderate:** 25 | **Low:** 3 | **Unknown:** 8

## Advisory Table

| GHSA ID | Title | Severity | CVE |
|---------|-------|----------|-----|
| [GHSA-q284-4pvr-m585](/docs/exec-allowlist/ghsa-q284-4pvr-m585) | OS Command Injection via Project Root Path in sshNodeCommand | High | TODO |
| [GHSA-p4wh-cr8m-gm6c](/docs/exec-allowlist/ghsa-p4wh-cr8m-gm6c) | shell-env trusted-prefix fallback allowed attacker-controlled binary execution via $SHELL | High | TODO |
| [GHSA-gwqp-86q6-w47g](/docs/exec-allowlist/ghsa-gwqp-86q6-w47g) | exec allow-always can be bypassed via unrecognized multiplexer shell wrappers (busybox/toybox sh -c) | High | TODO |
| [GHSA-8j9w-9pm5-pv8m](/docs/exec-allowlist/ghsa-8j9w-9pm5-pv8m) | DUPLICATE of GHSA-3c6h-g97w-fg78: safeBins denied flags can be bypassed via GNU long-option abbreviations | High | TODO |
| [GHSA-3c6h-g97w-fg78](/docs/exec-allowlist/ghsa-3c6h-g97w-fg78) | ? | High | TODO |
| [GHSA-vmqr-rc7x-3446](/docs/exec-allowlist/ghsa-vmqr-rc7x-3446) | Non-default safeBins sort configuration can bypass intended allowlist approval constraints | High | TODO |
| [GHSA-g75x-8qqm-2vxp](/docs/exec-allowlist/ghsa-g75x-8qqm-2vxp) | `tools.exec.safeBins` PATH-hijack allowed trojan binaries to bypass allowlist checks | High | TODO |
| [GHSA-gw85-xp4q-5gp9](/docs/exec-allowlist/ghsa-gw85-xp4q-5gp9) | Synology Chat dmPolicy=allowlist failed open on empty allowedUserIds, allowing unauthorized agent dispatch | Moderate | TODO |
| [GHSA-6rcp-vxwf-3mfp](/docs/exec-allowlist/ghsa-6rcp-vxwf-3mfp) | system.run shell-wrapper positional argv carriers could execute hidden commands under misleading approval text | Moderate | TODO |
| [GHSA-5gj7-jf77-q2q2](/docs/exec-allowlist/ghsa-5gj7-jf77-q2q2) | safeBins static default trusted dirs allow writable-dir binary hijack (`jq`) | Moderate | TODO |
| [GHSA-7ff8-xjh3-mgh6](/docs/exec-allowlist/ghsa-7ff8-xjh3-mgh6) | non-default autoAllowSkills setting could bypass on-miss exec prompt | Moderate | TODO |
| [GHSA-796m-2973-wc5q](/docs/exec-allowlist/ghsa-796m-2973-wc5q) | exec allowlist/safeBins policy-runtime mismatch via env -S wrapper interpretation | Moderate | TODO |
| [GHSA-xgf2-vxv2-rrmg](/docs/exec-allowlist/ghsa-xgf2-vxv2-rrmg) | Shell startup env injection bypasses system.run allowlist intent (RCE class) | Moderate | TODO |
| [GHSA-jwf4-8wf4-jf2m](/docs/exec-allowlist/ghsa-jwf4-8wf4-jf2m) | BlueBubbles (optional plugin) pairing/allowlist mismatch when allowFrom is empty | Moderate | TODO |
| [GHSA-jj82-76v6-933r](/docs/exec-allowlist/ghsa-jj82-76v6-933r) | Exec allowlist wrapper analysis did not unwrap env/shell dispatch chains | Moderate | TODO |
| [GHSA-f6h3-846h-2r8w](/docs/exec-allowlist/ghsa-f6h3-846h-2r8w) | Elevated allowFrom matching tightened for sender-scoped authorization | Moderate | TODO |
| [GHSA-9p38-94jf-hgjj](/docs/exec-allowlist/ghsa-9p38-94jf-hgjj) | macOS `system.run` allowlist bypass via quoted command substitution | Moderate | TODO |
| [GHSA-9868-vxmx-w862](/docs/exec-allowlist/ghsa-9868-vxmx-w862) | system.run allowlist bypass via shell line-continuation command substitution | Moderate | TODO |
| [GHSA-8mf7-vv8w-hjr2](/docs/exec-allowlist/ghsa-8mf7-vv8w-hjr2) | tools.exec.safeBins generic fallback allowed interpreter-style inline payload execution in allowlist mode | Moderate | TODO |
| [GHSA-7f4q-9rqh-x36p](/docs/exec-allowlist/ghsa-7f4q-9rqh-x36p) | macOS optional allowlist basename matching could bypass path-based policy | Moderate | TODO |
| [GHSA-6j27-pc5c-m8w8](/docs/exec-allowlist/ghsa-6j27-pc5c-m8w8) | allow-always wrapper persistence could bypass future approvals and enable command execution | Moderate | TODO |
| [GHSA-5f9p-f3w2-fwch](/docs/exec-allowlist/ghsa-5f9p-f3w2-fwch) | macOS companion app (beta): allowlist parsing mismatch for system.run shell chains | Moderate | TODO |
| [GHSA-4gc7-qcvf-38wg](/docs/exec-allowlist/ghsa-4gc7-qcvf-38wg) | non-default configuration: manually adding sort to tools.exec.safeBins could bypass allowlist approval via --compress-program | Moderate | TODO |
| [GHSA-fg3m-vhrr-8gj6](/docs/exec-allowlist/ghsa-fg3m-vhrr-8gj6) | Windows Lobster shell fallback command injection in constrained fallback path | Moderate | TODO |
| [GHSA-7fcc-cw49-xm78](/docs/exec-allowlist/ghsa-7fcc-cw49-xm78) | Command injection via Windows shell fallback in Lobster tool execution | Moderate | TODO |
| [GHSA-5v6x-rfc3-7qfr](/docs/exec-allowlist/ghsa-5v6x-rfc3-7qfr) | Windows system.run approval mismatch on cmd.exe /c trailing arguments | Moderate | TODO |
| [GHSA-3xfw-4pmr-4xc5](/docs/exec-allowlist/ghsa-3xfw-4pmr-4xc5) | OpenClaw safeBins grep -e File Read Bypass (stdin-only policy bypass) | Moderate | TODO |
| [GHSA-3x3x-h76w-hp98](/docs/exec-allowlist/ghsa-3x3x-h76w-hp98) | OpenClaw exec allowlist safeBins short-option bypass could permit arbitrary file write | Moderate | TODO |
| [GHSA-6c9j-x93c-rw6j](/docs/exec-allowlist/ghsa-6c9j-x93c-rw6j) | OpenClaw safeBins file-existence oracle information disclosure | Moderate | TODO |
| [GHSA-4685-c5cp-vp95](/docs/exec-allowlist/ghsa-4685-c5cp-vp95) | safeBins stdin-only bypass via sort output and recursive grep flags | Moderate | TODO |
| [GHSA-3hcm-ggvf-rch5](/docs/exec-allowlist/ghsa-3hcm-ggvf-rch5) | Exec allowlist bypass via command substitution/backticks inside double quotes | High | TODO |
| [GHSA-4564-pvr2-qq4h](/docs/exec-allowlist/ghsa-4564-pvr2-qq4h) | OC-28: Prevent shell injection in macOS keychain credential write | High | TODO |
| [GHSA-h3f9-mjwj-w476](/docs/exec-allowlist/ghsa-h3f9-mjwj-w476) | Node host system.run rawCommand/command mismatch can bypass allowlist | Moderate | TODO |
| [GHSA-jqpq-mgvm-f9r6](/docs/exec-allowlist/ghsa-jqpq-mgvm-f9r6) | Command hijacking via unsafe PATH handling (bootstrapping + node-host) | High | TODO |
| [GHSA-qj77-c3c8-9c3q](/docs/exec-allowlist/ghsa-qj77-c3c8-9c3q) | Windows cmd.exe parsing may bypass exec allowlist/approval gating | Unknown | TODO |
| [GHSA-xvhf-x56f-2hpp](/docs/exec-allowlist/ghsa-xvhf-x56f-2hpp) | Exec approvals: safeBins could bypass stdin-only constraints via shell expansion | Moderate | TODO |
| [GHSA-f8mp-vj46-cq8v](/docs/exec-allowlist/ghsa-f8mp-vj46-cq8v) | Shell env fallback trusts unvalidated SHELL path from host environment | Low | TODO |
| [GHSA-5h2c-8v84-qpvr](/docs/exec-allowlist/ghsa-5h2c-8v84-qpvr) | Shell-env fallback trusted startup env and could execute attacker-influenced login-shell paths | Low | TODO |
| [GHSA-65rx-fvh6-r4h2](/docs/exec-allowlist/ghsa-65rx-fvh6-r4h2) | Shell command injection in exec allowlist mode via unquoted heredoc expansion | Low | TODO |
| [GHSA-ccg8-46r6-9qgj](/docs/exec-allowlist/ghsa-ccg8-46r6-9qgj) | Dispatch-wrapper depth-cap mismatch can bypass shell-wrapper approval gating in system.run allowlist mode | Unknown | TODO |
| [GHSA-534w-2vm4-89xr](/docs/exec-allowlist/ghsa-534w-2vm4-89xr) | Zalo group sender allowlist bypass permits unauthorized GROUP dispatch | Unknown | TODO |
| [GHSA-48wf-g7cp-gr3m](/docs/exec-allowlist/ghsa-48wf-g7cp-gr3m) | allowlist exec-guard bypass via env -S | Unknown | TODO |
| [GHSA-w76h-8m22-hpgh](/docs/exec-allowlist/ghsa-w76h-8m22-hpgh) | MSTeams attachment redirect handling could bypass configured media host allowlists | Unknown | TODO |
| [GHSA-qhrr-grqp-6x2g](/docs/exec-allowlist/ghsa-qhrr-grqp-6x2g) | tools.exec.safeBins trusted PATH directories allowed binary shadowing in allowlist mode | Unknown | TODO |
| [GHSA-2fgq-7j6h-9rm4](/docs/exec-allowlist/ghsa-2fgq-7j6h-9rm4) | system.run shell-wrapper env injection via SHELLOPTS/PS4 can bypass allowlist intent (RCE) | Unknown | TODO |
| [GHSA-w9cg-v44m-4qv8](/docs/exec-allowlist/ghsa-w9cg-v44m-4qv8) | BASH_ENV / ENV startup-file injection into spawned shell commands | Unknown | TODO |

## Pattern Analysis

The exec-allowlist category represents the single largest vulnerability class in OpenClaw with 40 advisories. The dominant pattern is **shell interpreter ambiguity**: the allowlist engine must determine what command is actually being executed, but shell wrappers (`env -S`, `busybox sh -c`, `cmd.exe /c`, heredoc expansion, line-continuation) allow attackers to execute arbitrary commands while presenting a allowlisted binary to the approval check.

A secondary pattern is **PATH and binary hijacking**: when `safeBins` trusts absolute paths constructed from user-controlled or environment-controlled directories, a trojan binary can shadow the intended executable.

The third pattern is **environment variable injection**: `BASH_ENV`, `ENV`, `SHELLOPTS`, `PS4`, and `$SHELL` can all redirect execution at shell startup time, effectively bypassing an allowlist that only inspects the initial command name.

## Advisories

- [GHSA-q284-4pvr-m585: OS Command Injection via Project Root Path in sshNodeCommand](/docs/exec-allowlist/ghsa-q284-4pvr-m585)
- [GHSA-gw85-xp4q-5gp9: Synology Chat dmPolicy=allowlist failed open on empty allowedUserIds](/docs/exec-allowlist/ghsa-gw85-xp4q-5gp9)
- [GHSA-ccg8-46r6-9qgj: Dispatch-wrapper depth-cap mismatch can bypass shell-wrapper approval gating](/docs/exec-allowlist/ghsa-ccg8-46r6-9qgj)
- [GHSA-6rcp-vxwf-3mfp: system.run shell-wrapper positional argv carriers could execute hidden commands](/docs/exec-allowlist/ghsa-6rcp-vxwf-3mfp)
- [GHSA-5gj7-jf77-q2q2: safeBins static default trusted dirs allow writable-dir binary hijack](/docs/exec-allowlist/ghsa-5gj7-jf77-q2q2)
- [GHSA-534w-2vm4-89xr: Zalo group sender allowlist bypass permits unauthorized GROUP dispatch](/docs/exec-allowlist/ghsa-534w-2vm4-89xr)
- [GHSA-p4wh-cr8m-gm6c: shell-env trusted-prefix fallback allowed attacker-controlled binary execution via $SHELL](/docs/exec-allowlist/ghsa-p4wh-cr8m-gm6c)
- [GHSA-gwqp-86q6-w47g: exec allow-always can be bypassed via unrecognized multiplexer shell wrappers](/docs/exec-allowlist/ghsa-gwqp-86q6-w47g)
- [GHSA-8j9w-9pm5-pv8m: DUPLICATE of GHSA-3c6h-g97w-fg78: safeBins denied flags can be bypassed via GNU long-option abbreviations](/docs/exec-allowlist/ghsa-8j9w-9pm5-pv8m)
- [GHSA-7ff8-xjh3-mgh6: non-default autoAllowSkills setting could bypass on-miss exec prompt](/docs/exec-allowlist/ghsa-7ff8-xjh3-mgh6)
- [GHSA-796m-2973-wc5q: exec allowlist/safeBins policy-runtime mismatch via env -S wrapper interpretation](/docs/exec-allowlist/ghsa-796m-2973-wc5q)
- [GHSA-48wf-g7cp-gr3m: allowlist exec-guard bypass via env -S](/docs/exec-allowlist/ghsa-48wf-g7cp-gr3m)
- [GHSA-3c6h-g97w-fg78: ?](/docs/exec-allowlist/ghsa-3c6h-g97w-fg78)
- [GHSA-xgf2-vxv2-rrmg: Shell startup env injection bypasses system.run allowlist intent (RCE class)](/docs/exec-allowlist/ghsa-xgf2-vxv2-rrmg)
- [GHSA-w76h-8m22-hpgh: MSTeams attachment redirect handling could bypass configured media host allowlists](/docs/exec-allowlist/ghsa-w76h-8m22-hpgh)
- [GHSA-vmqr-rc7x-3446: Non-default safeBins sort configuration can bypass intended allowlist approval constraints](/docs/exec-allowlist/ghsa-vmqr-rc7x-3446)
- [GHSA-qhrr-grqp-6x2g: tools.exec.safeBins trusted PATH directories allowed binary shadowing in allowlist mode](/docs/exec-allowlist/ghsa-qhrr-grqp-6x2g)
- [GHSA-jwf4-8wf4-jf2m: BlueBubbles (optional plugin) pairing/allowlist mismatch when allowFrom is empty](/docs/exec-allowlist/ghsa-jwf4-8wf4-jf2m)
- [GHSA-jj82-76v6-933r: Exec allowlist wrapper analysis did not unwrap env/shell dispatch chains](/docs/exec-allowlist/ghsa-jj82-76v6-933r)
- [GHSA-f8mp-vj46-cq8v: Shell env fallback trusts unvalidated SHELL path from host environment](/docs/exec-allowlist/ghsa-f8mp-vj46-cq8v)
- [GHSA-f6h3-846h-2r8w: Elevated allowFrom matching tightened for sender-scoped authorization](/docs/exec-allowlist/ghsa-f6h3-846h-2r8w)
- [GHSA-9p38-94jf-hgjj: macOS system.run allowlist bypass via quoted command substitution](/docs/exec-allowlist/ghsa-9p38-94jf-hgjj)
- [GHSA-9868-vxmx-w862: system.run allowlist bypass via shell line-continuation command substitution](/docs/exec-allowlist/ghsa-9868-vxmx-w862)
- [GHSA-8mf7-vv8w-hjr2: tools.exec.safeBins generic fallback allowed interpreter-style inline payload execution in allowlist mode](/docs/exec-allowlist/ghsa-8mf7-vv8w-hjr2)
- [GHSA-7f4q-9rqh-x36p: macOS optional allowlist basename matching could bypass path-based policy](/docs/exec-allowlist/ghsa-7f4q-9rqh-x36p)
- [GHSA-6j27-pc5c-m8w8: allow-always wrapper persistence could bypass future approvals and enable command execution](/docs/exec-allowlist/ghsa-6j27-pc5c-m8w8)
- [GHSA-5h2c-8v84-qpvr: Shell-env fallback trusted startup env and could execute attacker-influenced login-shell paths](/docs/exec-allowlist/ghsa-5h2c-8v84-qpvr)
- [GHSA-5f9p-f3w2-fwch: macOS companion app (beta): allowlist parsing mismatch for system.run shell chains](/docs/exec-allowlist/ghsa-5f9p-f3w2-fwch)
- [GHSA-4gc7-qcvf-38wg: non-default configuration: manually adding sort to tools.exec.safeBins could bypass allowlist approval](/docs/exec-allowlist/ghsa-4gc7-qcvf-38wg)
- [GHSA-2fgq-7j6h-9rm4: system.run shell-wrapper env injection via SHELLOPTS/PS4 can bypass allowlist intent (RCE)](/docs/exec-allowlist/ghsa-2fgq-7j6h-9rm4)
- [GHSA-w9cg-v44m-4qv8: BASH_ENV / ENV startup-file injection into spawned shell commands](/docs/exec-allowlist/ghsa-w9cg-v44m-4qv8)
- [GHSA-g75x-8qqm-2vxp: tools.exec.safeBins PATH-hijack allowed trojan binaries to bypass allowlist checks](/docs/exec-allowlist/ghsa-g75x-8qqm-2vxp)
- [GHSA-fg3m-vhrr-8gj6: Windows Lobster shell fallback command injection in constrained fallback path](/docs/exec-allowlist/ghsa-fg3m-vhrr-8gj6)
- [GHSA-7fcc-cw49-xm78: Command injection via Windows shell fallback in Lobster tool execution](/docs/exec-allowlist/ghsa-7fcc-cw49-xm78)
- [GHSA-65rx-fvh6-r4h2: Shell command injection in exec allowlist mode via unquoted heredoc expansion](/docs/exec-allowlist/ghsa-65rx-fvh6-r4h2)
- [GHSA-5v6x-rfc3-7qfr: Windows system.run approval mismatch on cmd.exe /c trailing arguments](/docs/exec-allowlist/ghsa-5v6x-rfc3-7qfr)
- [GHSA-3xfw-4pmr-4xc5: OpenClaw safeBins grep -e File Read Bypass (stdin-only policy bypass)](/docs/exec-allowlist/ghsa-3xfw-4pmr-4xc5)
- [GHSA-3x3x-h76w-hp98: OpenClaw exec allowlist safeBins short-option bypass could permit arbitrary file write](/docs/exec-allowlist/ghsa-3x3x-h76w-hp98)
- [GHSA-6c9j-x93c-rw6j: OpenClaw safeBins file-existence oracle information disclosure](/docs/exec-allowlist/ghsa-6c9j-x93c-rw6j)
- [GHSA-4685-c5cp-vp95: safeBins stdin-only bypass via sort output and recursive grep flags](/docs/exec-allowlist/ghsa-4685-c5cp-vp95)
- [GHSA-3hcm-ggvf-rch5: Exec allowlist bypass via command substitution/backticks inside double quotes](/docs/exec-allowlist/ghsa-3hcm-ggvf-rch5)
- [GHSA-4564-pvr2-qq4h: OC-28: Prevent shell injection in macOS keychain credential write](/docs/exec-allowlist/ghsa-4564-pvr2-qq4h)
- [GHSA-h3f9-mjwj-w476: Node host system.run rawCommand/command mismatch can bypass allowlist](/docs/exec-allowlist/ghsa-h3f9-mjwj-w476)
- [GHSA-jqpq-mgvm-f9r6: Command hijacking via unsafe PATH handling (bootstrapping + node-host)](/docs/exec-allowlist/ghsa-jqpq-mgvm-f9r6)
- [GHSA-qj77-c3c8-9c3q: Windows cmd.exe parsing may bypass exec allowlist/approval gating](/docs/exec-allowlist/ghsa-qj77-c3c8-9c3q)
- [GHSA-xvhf-x56f-2hpp: Exec approvals: safeBins could bypass stdin-only constraints via shell expansion](/docs/exec-allowlist/ghsa-xvhf-x56f-2hpp)
