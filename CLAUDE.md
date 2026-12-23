# 富二贷 marketing site: rules for whoever edits it

Live at https://fuerdai-mortgage.web.app (Firebase Hosting site `fuerdai-mortgage`, project `pit-agent-calculator`).
Deploy only when Michael says 「上线」: `npx firebase-tools@latest deploy --only hosting:site`.

## Enquiry forms save to Loan Connect (23 Dec 2026)

Both forms (the contact-tab form `#lead-form` and the LET'S TALK dialog `#quick-form`) save the enquiry
as a lead in Loan Connect, then open WhatsApp to 60187685303 with the same pre-filled message as before.
Loan Connect is Michael's only client list and CRM. Do not add a second store (no Notion, no Google Form).

Code: `window.saveLead` in `contact.js`; the server side is `POST /api/public/enquiry` in Loan Connect's `app.py`.

Rules that must not be broken:
1. **Never wait for the server before opening WhatsApp.** `window.open` stays synchronous inside the submit
   handler; mobile browsers block a window opened after an `await`. A slow or failed save never stops WhatsApp.
2. **No key, token or secret in this repo.** The endpoint is write-only and answers `{"ok": true}` and nothing else.
3. **PDPA box**: required, unticked by default, in both forms. No tick means nothing is saved and WhatsApp does
   not open. The wording was approved by Michael on 23 Dec 2026; change it only with his yes, and bump
   `PDPA_VERSION` in `contact.js` when it changes (the version is stored with each enquiry).
4. **No IC number and no file uploads** on these forms. The server refuses them too.
5. **Source** = `utm_source` in the link, else the referrer, else `direct`. The page only passes these along;
   Loan Connect decides the label (ig → Instagram, fb → Facebook, xhs → 小红书, tiktok, google, chatgpt).
   A link with `utm_source` always wins over an earlier visit in the same tab.
6. The endpoint host is chosen by hostname only (localhost → local test Loan Connect, everything else → live).
   Do not make it settable from a URL parameter: a crafted link could send visitors' details elsewhere.
7. A save that fails (offline, server down, rate limit) is kept in the visitor's own browser and resent once on
   the next visit, marked `late`; it is dropped after 7 days.
8. The site must not say that nothing is saved. The form notes, the FAQ answer and the privacy notice all say
   the details are saved first. Keep them in step with what the code does.

Other things to know:
- `i18n.js` is keyed on the Chinese source text. Any copy change in `index.html` needs the matching key re-keyed,
  or EN/BM silently fall back to Chinese.
- General form styles in `professional.css` (`.composer label`, `#quick-form input`) override plain class
  selectors. The consent box is styled with `#lead-form .pdpa …` / `#quick-form .pdpa …` for that reason.
- Tests: `node tests/contact.test.cjs` (form, consent, save, failure, retry). On 23 Dec 2026 one test in
  `tests/landing.test.cjs` and one in `tests/comparison-locale.test.cjs` were already failing before this change.
- Local preview: launch configs `fuerdai-site-test` (port 8765) and `loanconnect-test` (port 8123, a made-up
  database in the `web-enquiry` worktree). Test with made-up data only.

Tracking links (one per platform):
- Instagram `https://fuerdai-mortgage.web.app/?utm_source=ig`
- Facebook `https://fuerdai-mortgage.web.app/?utm_source=fb`
- 小红书 `https://fuerdai-mortgage.web.app/?utm_source=xhs`
- TikTok `https://fuerdai-mortgage.web.app/?utm_source=tiktok`
