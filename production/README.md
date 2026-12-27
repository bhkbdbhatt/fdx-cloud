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
