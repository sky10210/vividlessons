# Website growth ledger

## 2026-12-01 — VL-WEB-001
- Created/saved: free-samples.html SEO metadata, canonical URL, crawlable objectives and direct links, original homepage brand markup/CSS, focus outlines and live feedback region.
- Commit: b6aefd79e3fbe6bfddaab3164e72ded8ace518ff. Readback exact; blob 59725af6135493b606fb6d7316261586431b15f3.
- Static QA passed: original script byte-identical; all three link slugs match existing lessons; one canonical; exact homepage brand markup; live feedback region; no new network code. Browser/mobile QA not run. Live URL retrieval failed; deployment unverified.
- Rights: existing first-party site markup reused. No paid listing, pricing, checkout, access, grading or student-record changes.
- P0 next: isolated free end-to-end demo, local-only name/results, teach-before-assess, varied grading, retry, downloadable certificate with timestamps/timezone/duration/attempt/version/missed/partial details. Existing free samples are three MCQs per topic and a static sample certificate; coordinate content with Curriculum Studio. Keep current previews intact until browser tests pass.
- P1: verify teacher dashboard authentication/entitlements before adding purchase or code UI; checkout remains planned per homepage. Audit live mobile and keyboard flow; inspect robots/sitemap (both root files absent in inspected main); avoid indexing protected pages. Verify actual deployment and update stale certificate copy only after functionality is live.
- No production student submissions or purchases performed.

## 2026-12-03 — VL-WEB-002
- Created/saved demo.html, isolated first-paycheck demonstration with name, lesson, four graded questions (MCQ, numerical tolerance, multi-select partial credit, scenario), retry, local text certificate with all requested timing and scoring fields.
- Commits dc10297c8f5ad779483023e023253df938a7ce2e and 04effe069c967c4a14a6200c0782d3b36d4676ff; exact readback passed for both. CSP blocks network resources and form submissions, including script-failure fallback. No persistent browser storage or external fonts; system fallback may appear.
- QA: five pure grading test vectors passed, duplicate-ID and static network/storage checks passed. Browser interaction, download and mobile QA pending; live demo URL retrieval failed. Deployment unverified. No production submissions. Existing previews unchanged; no prominent entry link until browser QA passes. Demo is a self-reported certificate, not verified credential. First-party original demonstration content; no paid listing or payment changes.
- Next: test local browser workflow including retry and download, then link demo from free-samples.html and homepage. Consider matching/sorting in coordination with curriculum owner. Dashboard entitlement audit remains pending.

## 2026-12-05 — VL-WEB-003
- Saved and verified demo.html numerical tolerance boundary fix, commit a4209b176406321c4b5d6270556e3dad82725908. Eight extracted grading-function tests passed: 149.99, 150.01, 149.98, 150.02, 150, NaN, Infinity, string 150. Inclusive one-cent tolerance now accounts for floating-point error. No other code changed.
- Homepage and preview source inspected; prominent demo links still absent. Browser QA remains a prerequisite for promotion. Deployment not yet verified. No student submissions, payment/access changes or paid listings.
- Next checkpoint: local browser workflow, certificate download, retry, mobile layout, then homepage and preview links. Rights unchanged; no listing approval applicable.
