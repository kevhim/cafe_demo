---
phase: 2
slug: three-js-hero-canvas-scroll-physics
status: draft
nyquist_compliant: true
wave_0_complete: true
created: 2026-07-05
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Shell / HTML Validator |
| **Config file** | none |
| **Quick run command** | `node -e "const fs=require('fs'); if(!fs.existsSync('index.html')) { console.error('Files missing'); process.exit(1); }"` |
| **Full suite command** | `node -e "const fs=require('fs'); const html=fs.readFileSync('index.html','utf8'); const errors=[]; if(!html.includes('THREE.WebGLRenderer')) errors.push('Missing THREE WebGLRenderer initialization'); if(!html.includes('THREE.OrthographicCamera')) errors.push('Missing Orthographic camera'); if(!html.includes('lenis.stop()')) errors.push('Missing Lenis scroll locking'); if(errors.length) { console.error(errors.join('\\n')); process.exit(1); } console.log('All automated file assertions passed');"` |
| **Estimated runtime** | ~1 second |

---

## Sampling Rate

- **After every task commit:** Run `index.html` file existence checks
- **After every plan wave:** Run the full Three.js initialization and scroll-locking assertions check
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 1 second

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | HERO-01, HERO-02 | — | N/A | integration | `node -e "const fs=require('fs'); const html=fs.readFileSync('index.html','utf8'); if(!html.includes('THREE.WebGLRenderer')) process.exit(1);"` | ✅ | ⬜ pending |
| 02-01-02 | 01 | 1 | HERO-03, HERO-06 | — | N/A | integration | `node -e "const fs=require('fs'); const html=fs.readFileSync('index.html','utf8'); if(!html.includes('THREE.OrthographicCamera')) process.exit(1);"` | ✅ | ⬜ pending |
| 02-02-01 | 02 | 2 | HERO-04, HERO-05 | — | N/A | integration | `node -e "const fs=require('fs'); const html=fs.readFileSync('index.html','utf8'); if(!html.includes('lenis.stop()')) process.exit(1);"` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Three.js coffee grounds particle simulation | HERO-02 | Visual particle movement and graphics rendering | Open index.html in the browser, scroll to spawn granular particles falling down naturally under gravity |
| Dynamic letter bounding boxes collision | HERO-03 | Requires physical collision checks on letters | Scroll to accumulate particles, verify that they land precisely on top of the letters of "CAFE SLOW" |
| Scroll locking and unlock threshold | HERO-04, HERO-05 | Requires user scroll input and threshold triggers | Verify page is locked initially, scroll to accumulate particles, confirm page unlocks and scrolls down naturally once enough particles land |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 5s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending 2026-07-05
