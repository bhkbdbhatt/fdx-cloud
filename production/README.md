# V9 launch plan (not deployed)
Use Cloudflare Pages for static hosting and Supabase for database and future Auth, subject to current free-tier quotas and terms. No account or secret is provisioned by this commit.
1. Run GitHub Actions verification; fix failures and require passing checks before deployment.
2. Publish only public static assets (exclude production SQL, tests and internal docs). Configure HTTPS and verify all V1–V8 links.
3. Create Supabase project, run schema.sql, confirm anon/authenticated cannot read or insert leads. Keep service-role key server-side only.
4. Implement a same-origin server endpoint with strict field validation, body limits, consent, bot challenge verification, rate limiting and server-side database insert. Return success only after insert. Never log submitted personal data.
5. Configure LEAD_ENDPOINT only after end-to-end verification and privacy notice update. Until then local export remains enabled.
6. Configure Supabase Auth for invited staff; disable public signup for admin access, require MFA, verify JWT and role on server, enforce tenant membership via database policies before enabling CRM. Do not reuse V8 client role selectors as security.
7. Add retention/deletion procedure, backups, abuse monitoring, and incident response. Test anonymous denial, invalid consent, rate limits, cross-tenant denial and successful insert before launch.
8. Configure Cloudflare Git integration for deployment after verification; no deployment workflow is enabled yet.

## V9.1 staged backend
Set environment variables from env.example in Cloudflare dashboard; secrets never in repository. Both flags default disabled. Apply schema.sql. Staff login uses Supabase password grant and checks server-managed app_metadata.fdx_staff plus explicit STAFF_IDS; configure invite-only users, MFA enforcement and rate limits before enabling (MFA is not enforced by this prototype). Staff inbox is read-only, latest 100 leads, no persistent browser token. Configure edge rate limits on all API routes, especially login and lead intake. Turnstile widget must use action lead and the configured hostname; public form still exports locally and is not wired to the endpoint. Test with synthetic data, verify database permissions and endpoint failures, update privacy notice and only then enable flags. Do not publish internal source or env files as static assets. Tests: node --test production/backend.test.mjs; CI configured, execution unverified.

## V9.2 deployment
Set Pages build command `node scripts/build.mjs`, output `dist`, repository root as project root. Keep flags false in every environment until verified. Configure secrets in dashboard, public site key and hostname, and edge rules in rate-limits.md. The frontend discovers activation via /api/config and uses Turnstile action lead. Staff endpoint requires verified aal2 token; existing password login cannot complete MFA, so staff remains disabled until an MFA challenge UI is implemented. Mock endpoint tests are not live end-to-end tests. Verify CI, build, CSP/browser behavior, actual Turnstile, Supabase insert, MFA and rate limits in staging before activation.
