# Nnọọ guest app (prototype)

Single file HTML app. Deploy: GitHub push, Netlify publishes the folder root (no build step).

## Testing mode
- Any verification code, bank code and card details are accepted. No real money moves.

## Tester analytics (opt in, anonymous)
- Testers see a notice and choose Allow or No thanks. Nothing is sent before they allow, or after they decline.
- Events: screens, taps (action names only), flow steps, errors (field name and app message), slow load, feedback.
- Never recorded: names, emails, card details, anything typed.
- Data goes to the Supabase project `nnoo-tester-analytics` through two functions only (`log_events`, `submit_feedback`). The tables cannot be read or written directly by the browser.
- Read the data in the Supabase dashboard (tables `tester_sessions`, `tester_events`, `tester_feedback`, view `tester_summary`).
- Optional PostHog: put the project key in `CFG.ph` in the page source. Empty means off. Inputs are masked, login, profile and payment screens are blocked from recording.
- Security tests: `node tests/analytics-security.test.mjs`
