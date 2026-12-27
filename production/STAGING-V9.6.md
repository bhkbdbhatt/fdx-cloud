# V9.6 staging deployment
Verified baseline: bf3f5a74e338863369f21a7f043e0babb0fb1d71; Actions run 52143434492 passed Node suite, syntax, build and browser checks. No Cloudflare or Supabase account access available during verification.
1. Create separate staging Supabase project and Cloudflare Pages project (fdx-cloud-staging). Connect repository main, build node scripts/build.mjs, output dist, root repository. Review Wrangler project name and use a staging-specific configuration if required; do not deploy to production.
2. In staging SQL editor apply schema.sql, rate.sql, session.sql in order on a fresh project. Run verify-staging.sql as administrator; transaction rolls back synthetic checks. Do not rerun create migrations blindly.
3. Set PUBLIC_ORIGIN to exact staging HTTPS origin, SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, RATE_HASH_SECRET, TURNSTILE_SECRET, TURNSTILE_SITE_KEY and STAFF_IDS in staging dashboard. Never commit values. Keep all three activation flags false.
4. Run node scripts/staging-check.mjs https://YOUR-STAGING-HOST/ and record output. Check deployed headers and private file exclusion. Configure edge limits and short JWT lifetime.
5. Only after isolated staging is confirmed, obtain approval for temporary staging-only activation with synthetic records; verify MFA, logout replay denial, rate limits, Turnstile and database insertion. Restore flags false afterwards. No production activation.
6. Complete privacy, retention, full security review and explicit owner approval before launch.
Database checks are authored, not executed. Browser CI uses local static hosting and does not prove live security headers or cloud integrations.
