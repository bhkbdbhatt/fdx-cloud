# V9.5 launch gate
Verified baseline: commit 44def6e7d928e86debe15ecc755e07e2b1be00ee, Actions run 52139787741, job 161225794162, Node 22.24.0. 26 tests passed, zero failed/skipped; syntax checks and public build passed. https://github.com/bhkbdbhatt/fdx-cloud/actions/runs/52139787741

Do not enable production. Remaining gates: server-side staff session revocation, full source audit, browser interaction/CSP tests, separate staging Cloudflare and Supabase projects, schema and rate migrations, real MFA and Turnstile tests with synthetic data, retention/privacy review and explicit launch approval. CI success is not evidence of live integrations. Use build command node scripts/build.mjs and output dist. Keep all three activation flags false. No credentials or customer data in GitHub.
