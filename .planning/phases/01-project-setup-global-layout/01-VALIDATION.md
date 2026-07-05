---
phase: 1
slug: project-setup-global-layout
status: draft
nyquist_compliant: true
wave_0_complete: true
created: 2026-07-05
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Shell / HTML Validator |
| **Config file** | none |
| **Quick run command** | `node -e "const fs=require('fs'); if(!fs.existsSync('index.html') || !fs.existsSync('index.css')) { console.error('Files missing'); process.exit(1); }"` |
| **Full suite command** | `node -e "const fs=require('fs'); const html=fs.readFileSync('index.html','utf8'); const css=fs.readFileSync('index.css','utf8'); const errors=[]; if(!html.includes('three.min.js')) errors.push('Missing Three.js CDN'); if(!html.includes('gsap.min.js')) errors.push('Missing GSAP CDN'); if(!html.includes('ScrollTrigger.min.js')) errors.push('Missing ScrollTrigger CDN'); if(!html.includes('lenis.min.js')) errors.push('Missing Lenis CDN'); if(!css.includes('--color-cream')) errors.push('Missing cream token'); if(!css.includes('mix-blend-mode: difference')) errors.push('Missing diff blend'); if(errors.length) { console.error(errors.join('\\n')); process.exit(1); } console.log('All automated file assertions passed');"` |
| **Estimated runtime** | ~1 second |

---

## Sampling Rate

- **After every task commit:** Run `index.html` file existence checks
- **After every plan wave:** Run the full CDN and CSS tokens assertions check
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 1 second

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | GLOB-01 | — | N/A | integration | `node -e "const fs=require('fs'); const html=fs.readFileSync('index.html','utf8'); if(!html.includes('three.min.js') || !html.includes('gsap.min.js')) process.exit(1);"` | ✅ | ⬜ pending |
| 01-01-02 | 01 | 1 | GLOB-02 | — | N/A | integration | `node -e "const fs=require('fs'); const css=fs.readFileSync('index.css','utf8'); if(!css.includes('--color-cream')) process.exit(1);"` | ✅ | ⬜ pending |
| 01-01-03 | 01 | 1 | GLOB-03 | — | N/A | integration | `node -e "const fs=require('fs'); const html=fs.readFileSync('index.html','utf8'); if(!html.includes('lenis.min.js') || !html.includes('mix-blend-mode: difference')) process.exit(1);"` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Responsive Navigation Header Layout | GLOB-03 | Visual alignment and responsive layout checking | Open page in browser, verify header floating at the top and layout adjusts properly on mobile width |
| Difference blend mode color inversion | GLOB-03 | Requires visual validation of text rendering over backgrounds | Scroll past dark and light panels, confirm logo and navigation text dynamically invert their colors |
| Custom slow/heavy smooth scroll | GLOB-03 | Subjective scroll feel and physical interaction pacing | Scroll using mousewheel/touchpad, verify deceleration curve feels slow and heavy (approx. 1.8s duration) |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 5s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending 2026-07-05
