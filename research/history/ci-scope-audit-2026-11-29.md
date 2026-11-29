# CI scope audit: government, salary and health-map workflows

Audited on 29 November 2026 against main bbc92b8e64bb67c206508a672323a0a666b869ea
and PR #121's initial head 997ef8dcf6e02831250032f53ff916bdc6f06298.
This is an audit and proposed follow-up design. No workflow YAML, required checks or
repository protection settings were changed.

## Conclusion

Unchanged static datasets do not need their expensive source parsing and regeneration on
every unrelated PR. They still need validation when their source data, builder, runtime
dependencies, shared metadata or build tooling change. General application tests have a
different scope from any one dataset and should be named accordingly.

| Work | Relevance to the Railway PR |
| --- | --- |
| Government data rebuild and regressions | Required: the PR changes history, events, instruments, source handling, search and snapshot behavior. |
| Full salary PDF parsing and export rebuild | No direct salary source/build dependency changed. This expensive work could be skipped by a correctly scoped selector. |
| Salary/atlas identity and UI integration | Keep cheap checks: shared employer/body links and interface dependencies can change outside the salary data directory. |
| Health geometry rebuild | Broad triggers can narrow, but a safe file-based filter still includes this PR because the health builder reads research/history/bodies.json. Avoiding that rebuild requires inspecting the relevant health records or separating geometry from metadata. |
| General application tests/build | Required for changed gallery/runtime code. This check found real regressions and should not be treated as an optional health-only job. |

## Why all three ran

### Government evidence integrity

The [workflow](../../.github/workflows/government-evidence.yml) has unfiltered pull-request
and main-branch push triggers. It runs for every PR. It is directly relevant to #121.

### Verify salary sources and exports

The [workflow](../../.github/workflows/salaries.yml) includes all scripts paths.
Both the changed government builder and the new Railway rendering checker therefore match.

The internal [scope mapping](../../.github/ci/scope.json) also assigns every scripts path to
salary data work. In addition, [select-checks.py](../../.github/ci/select-checks.py) deliberately
falls back to full validation for unclassified files. Replaying the selector against the
original 42-file PR selects data work, including for unrelated gallery images and history
research.

Changing one YAML pattern is insufficient. Both the trigger and selector need a coherent
dependency classification, including known unrelated paths. Unknown paths and unreadable
diffs should retain a conservative fallback.

The narrower salary-search workflow did not run for the initial PR.

### Check historical health map

The [workflow](../../.github/workflows/health-map.yml) matches all research and scripts paths.
Its two jobs serve different purposes:

- check-boundaries regenerates geography, checks drift, runs health tests and builds the
  health preview.
- build-and-test installs the complete site dependencies, builds artwork/font assets, runs
  all application tests and attempts the full site build on macOS.

The second job's placement makes a general application failure appear to be a health-map
failure.

## Dependencies a narrower selector must preserve

The health catalogue builder reads health geography metadata and
research/history/bodies-health-lineage.json. The geometry builder,
[scripts/build_health_boundaries.py](../../scripts/build_health_boundaries.py), also reads
research/history/bodies.json around lines 629–630 and uses selected successor-authority
records around lines 704–712 for names, dates, descriptions and sources.

BCER edits do not change those selected health rows, but an ordinary path filter cannot
detect that distinction. A follow-up should either compare those records or separate the
cheap metadata decoration from the geometry build.

Salary data dependencies extend beyond research/salaries. The builder also reads
research/audits/*/collection-priorities.json. Preserve actual salary builders, parser
modules, fixtures and helpers, relevant runtime modules, package/environment changes and
published source/export inputs. Separate interface checks should account for shared site
components, browser history and government/relatedBodies.js. The health preview likewise
depends on shared site UI/theme and geo-toolkit/Vite configuration.

## What the initial remote run found

| Check at initial PR head | Result |
| --- | --- |
| [Government evidence integrity](https://github.com/ahzs645/PofBC/actions/runs/46296573519) | Passed |
| [Salary sources and exports](https://github.com/ahzs645/PofBC/actions/runs/46296573512) | Passed, including full data work |
| [Health boundaries](https://github.com/ahzs645/PofBC/actions/runs/46296573509) | Passed |
| [General application tests in the health workflow](https://github.com/ahzs645/PofBC/actions/runs/46296573509/job/141451800501) | Three failures; full-site build skipped after the test failure |

The application run reported 1,432 tests: 1,423 passed, three failed and six skipped.

Two failures were introduced by this PR and are corrected in the follow-up:

1. The automatic collecting list treated a dated ownership facet as another company.
   It now excludes identityFacetOf views; the canonical Railway subject remains searchable.
   Regenerating the existing 200-body collecting list is byte-identical.
2. The initial specimen rights notes lacked the explicit no-permission wording required
   by the gallery invariant. Every accepted BC Electric specimen now supplies that wording.

The third failure was already present in the base: the airport test still expected a
surrounding dark-page plate after main's latest commit deliberately replaced plates with
isolated white fields. Before editing, its test, overrides and display metadata matched
the base blobs. The follow-up changes only that assertion: it requires field=true and
rejects plate=true for the two YVR designs. The focused test passes; no airport runtime or
artwork is modified.

These findings are a reason to retain general integration checks while reducing irrelevant
data rebuilds. Subsequent PR-head CI results must be read separately; initial-run successes
are not claimed as verification of later commits.

## Proposed separately reviewable CI change

1. Move the general application test/build job into a clearly named site workflow or job.
2. Run a cheap change selector for every PR, with separate flags for government data,
   salary data, health geometry and application integration.
3. Run expensive domain jobs only when their dependencies are selected.
4. Have a final gate always report a result. Fail if selection fails or a selected job
   fails/cancels; accept only deliberate unrelated skips.
5. Keep a manual full-audit path. A scheduled full audit could supplement selective PR
   runs, but none was added by this change.
6. Retain full validation for missing bases, unreadable diffs, unknown files, CI changes
   and dependency changes.
7. Verify representative mixed PRs, UI-only salary edits, health metadata changes,
   renamed/deleted files and missing-base cases before changing the triggers.

GitHub documents that a whole workflow skipped by path filtering can leave a required
check pending, whereas a conditionally skipped job reports success. An always-reporting
gate avoids making future branch protection depend on ambiguous workflow skips.

Official references:
[required status checks](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks),
[workflow triggers](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow),
and [job conditions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions).
