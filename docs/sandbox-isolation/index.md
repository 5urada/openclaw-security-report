---
sidebar_position: 8
title: "Sandbox Isolation"
---

# Sandbox Isolation

## Attack Surface Definition

Docker/container escape, workspace-only boundary violations, sandbox hash/config issues, noVNC auth gaps. Covers vulnerabilities in the container sandbox, browser sandbox, and workspace isolation boundaries that allow access to resources outside the intended sandbox perimeter.

## Summary Statistics

- **Total Advisories:** 17
- **Critical:** 1 | **High:** 2 | **Moderate:** 11 | **Low:** 2 | **Unknown:** 1

## Advisory Table

| GHSA ID | Title | Severity | CVE |
|---------|-------|----------|-----|
| [GHSA-h9g4-589h-68xv](/docs/sandbox-isolation/ghsa-h9g4-589h-68xv) | Authentication bypass in sandbox browser bridge server | Critical | TODO |
| [GHSA-43x4-g22p-3hrq](/docs/sandbox-isolation/ghsa-43x4-g22p-3hrq) | Chrome --no-sandbox disabled OS-level browser sandbox in sandbox browser container | High | TODO |
| [GHSA-w235-x559-36mg](/docs/sandbox-isolation/ghsa-w235-x559-36mg) | OC-13: Docker container escape via unvalidated bind mount config injection | High | TODO |
| [GHSA-ww6v-v748-x7g9](/docs/sandbox-isolation/ghsa-ww6v-v748-x7g9) | sandbox network isolation bypass via docker.network=container:&lt;id&gt; | Moderate | TODO |
| [GHSA-m8v2-6wwh-r4gc](/docs/sandbox-isolation/ghsa-m8v2-6wwh-r4gc) | Sandbox bind validation could bypass allowed-root and blocked-path checks via symlink-parent missing-leaf paths | Moderate | TODO |
| [GHSA-fqcm-97m6-w7rm](/docs/sandbox-isolation/ghsa-fqcm-97m6-w7rm) | Message action attachment hydration bypasses local media root checks when sandboxRoot is unset | Moderate | TODO |
| [GHSA-9f72-qcpw-2hxc](/docs/sandbox-isolation/ghsa-9f72-qcpw-2hxc) | Native prompt image auto-load did not honor tools.fs.workspaceOnly in sandboxed runs | Moderate | TODO |
| [GHSA-27cr-4p5m-74rj](/docs/sandbox-isolation/ghsa-27cr-4p5m-74rj) | Workspace-only sandbox guard mismatch for @-prefixed absolute paths | Moderate | TODO |
| [GHSA-q6qf-4p5j-r25g](/docs/sandbox-isolation/ghsa-q6qf-4p5j-r25g) | image tool bypasses tools.fs.workspaceOnly on sandbox mount paths and exfiltrates out-of-workspace images | Moderate | TODO |
| [GHSA-h9xm-j4qg-fvpg](/docs/sandbox-isolation/ghsa-h9xm-j4qg-fvpg) | Experimental apply_patch may bypass workspace-only checks in opt-in sandbox mounts (off by default) | Moderate | TODO |
| [GHSA-x9cf-3w63-rpq9](/docs/sandbox-isolation/ghsa-x9cf-3w63-rpq9) | Sensitive file disclosure via stageSandboxMedia | Moderate | TODO |
| [GHSA-25gx-x37c-7pph](/docs/sandbox-isolation/ghsa-25gx-x37c-7pph) | Sandbox browser noVNC observer lacked VNC authentication | Moderate | TODO |
| [GHSA-xxvh-5hwj-42pp](/docs/sandbox-isolation/ghsa-xxvh-5hwj-42pp) | Sandbox config hash sorted primitive arrays and suppressed needed container recreation | Moderate | TODO |
| [GHSA-fh3f-q9qw-93j9](/docs/sandbox-isolation/ghsa-fh3f-q9qw-93j9) | Replace deprecated sandbox hash algorithm | Moderate | TODO |
| [GHSA-w7j5-j98m-w679](/docs/sandbox-isolation/ghsa-w7j5-j98m-w679) | Multiple E2E/test Dockerfiles run all processes as root | Low | TODO |
| [GHSA-gq83-8q7q-9hfx](/docs/sandbox-isolation/ghsa-gq83-8q7q-9hfx) | Serialize sandbox registry writes to prevent races and delete-rollback corruption | Low | TODO |
| [GHSA-xw4p-pw82-hqr7](/docs/sandbox-isolation/ghsa-xw4p-pw82-hqr7) | Sandbox skill mirroring path traversal could write outside the sandbox workspace | Unknown | TODO |

## Pattern Analysis

The sandbox-isolation category covers failures of the Docker/container sandbox boundary and workspace-only file access controls. Three distinct sub-patterns emerge:

1. **Container escape and network isolation bypass** — bind mount injection, `docker.network=container:<id>` mode, and `--no-sandbox` flags allow a compromised container process to reach the host or peer containers.

2. **Workspace-only guard bypasses** — multiple tools (`image`, `apply_patch`, prompt image auto-load) failed to apply `tools.fs.workspaceOnly` consistently when sandbox mounts introduced alternative path roots, enabling out-of-workspace file reads.

3. **Sandbox config integrity** — hash computation over the sandbox config used sorted arrays and a deprecated algorithm, causing container recreation to be suppressed when security-relevant config changed.

## Advisories

- [GHSA-h9g4-589h-68xv: Authentication bypass in sandbox browser bridge server](/docs/sandbox-isolation/ghsa-h9g4-589h-68xv)
- [GHSA-ww6v-v748-x7g9: sandbox network isolation bypass via docker.network=container:&lt;id&gt;](/docs/sandbox-isolation/ghsa-ww6v-v748-x7g9)
- [GHSA-m8v2-6wwh-r4gc: Sandbox bind validation could bypass allowed-root and blocked-path checks via symlink-parent missing-leaf paths](/docs/sandbox-isolation/ghsa-m8v2-6wwh-r4gc)
- [GHSA-fqcm-97m6-w7rm: Message action attachment hydration bypasses local media root checks when sandboxRoot is unset](/docs/sandbox-isolation/ghsa-fqcm-97m6-w7rm)
- [GHSA-9f72-qcpw-2hxc: Native prompt image auto-load did not honor tools.fs.workspaceOnly in sandboxed runs](/docs/sandbox-isolation/ghsa-9f72-qcpw-2hxc)
- [GHSA-27cr-4p5m-74rj: Workspace-only sandbox guard mismatch for @-prefixed absolute paths](/docs/sandbox-isolation/ghsa-27cr-4p5m-74rj)
- [GHSA-q6qf-4p5j-r25g: image tool bypasses tools.fs.workspaceOnly on sandbox mount paths and exfiltrates out-of-workspace images](/docs/sandbox-isolation/ghsa-q6qf-4p5j-r25g)
- [GHSA-h9xm-j4qg-fvpg: Experimental apply_patch may bypass workspace-only checks in opt-in sandbox mounts (off by default)](/docs/sandbox-isolation/ghsa-h9xm-j4qg-fvpg)
- [GHSA-x9cf-3w63-rpq9: Sensitive file disclosure via stageSandboxMedia](/docs/sandbox-isolation/ghsa-x9cf-3w63-rpq9)
- [GHSA-w7j5-j98m-w679: Multiple E2E/test Dockerfiles run all processes as root](/docs/sandbox-isolation/ghsa-w7j5-j98m-w679)
- [GHSA-gq83-8q7q-9hfx: Serialize sandbox registry writes to prevent races and delete-rollback corruption](/docs/sandbox-isolation/ghsa-gq83-8q7q-9hfx)
- [GHSA-43x4-g22p-3hrq: Chrome --no-sandbox disabled OS-level browser sandbox in sandbox browser container](/docs/sandbox-isolation/ghsa-43x4-g22p-3hrq)
- [GHSA-25gx-x37c-7pph: Sandbox browser noVNC observer lacked VNC authentication](/docs/sandbox-isolation/ghsa-25gx-x37c-7pph)
- [GHSA-xxvh-5hwj-42pp: Sandbox config hash sorted primitive arrays and suppressed needed container recreation](/docs/sandbox-isolation/ghsa-xxvh-5hwj-42pp)
- [GHSA-w235-x559-36mg: OC-13: Docker container escape via unvalidated bind mount config injection](/docs/sandbox-isolation/ghsa-w235-x559-36mg)
- [GHSA-fh3f-q9qw-93j9: Replace deprecated sandbox hash algorithm](/docs/sandbox-isolation/ghsa-fh3f-q9qw-93j9)
- [GHSA-xw4p-pw82-hqr7: Sandbox skill mirroring path traversal could write outside the sandbox workspace](/docs/sandbox-isolation/ghsa-xw4p-pw82-hqr7)
