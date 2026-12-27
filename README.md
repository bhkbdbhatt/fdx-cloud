# fdx-cloud

## FDX Cloud website
Responsive static website with 20 capability categories and consultation form.

### Preview
Run `python -m http.server 8000` and open http://localhost:8000.

### Hosting
Connect this repository to Cloudflare Pages, select main, no framework, no build command, output directory `.`. Hosting is not yet configured.

### Lead capture
By default the form exports a local JSON file; no lead is transmitted. Configure LEAD_ENDPOINT in app.js with a verified HTTPS backend accepting JSON and allowing the site origin. Add server-side validation, spam protection, rate limiting and private storage. Never put secrets in client code. Update privacy.html with actual recipient, retention and contact information before enabling submissions. Test receipt before launch.

## V2 marketplace
48 proposed offerings across Intelligence, Engineering, Security, Operations, Growth, Finance, Infrastructure and Innovation. Search and division filters run locally. The original 20-category catalog remains available. Five assessments use five equally weighted questions scored 0, 1 or 2; total multiplied by 10 yields 0–100. Results are self-reported, not verified audits. Discuss results prefills the existing consultation form. No backend is required for scoring. Lead delivery still requires configuration.

### Manual smoke tests
Check 48 initial offerings, six per division, search and empty state, original catalog buttons, all assessment scores (all zero=0, all partial=50, all in place=100), result invalidation on change, consultation prefill and local JSON export. Test mobile layout and keyboard navigation before launch.

## V3 product playground
Five browser-local prototypes: Repository (self-reported checklist), Connect (architecture recommendations), Eval (normalized exact match and substring coverage), Automate (ordered steps and estimated hours), Growth (expected-value funnel). Each exports a JSON report and can prefill the existing consultation form. No external APIs, real scans, cloud deployments or outreach. Use sample data. Lead delivery remains unconfigured by default.

### V3 manual smoke tests
Repository: all yes = 100, all no = 0. Connect: switch voice/chat and optional controls; verify component list. Eval: Paris vs Paris with Paris term = pass and 100%; missing term = 0%. Automate: 100 runs, 15 vs 5 minutes = 16.7 hours; verify negative savings and empty steps validation. Growth: 1000 visitors, 5/30/20 percent and INR 50000 = 50 leads, 15 meetings, 3 customers, INR 150000. Verify export, prefill, stale result clearing, keyboard/mobile layout, and V1/V2 regression checklist. Browser tests not yet executed.

## V4 CRM demo
Open crm.html via the local HTTP server. Add fictional leads, qualify using four equally weighted BANT questions, move through seven stages, download nonbinding proposals, calculate ROI, track five onboarding tasks for won deals, export CSV/JSON. Data is in memory only and resets on reload. No authentication, shared storage or live intake; never enter actual customer data. Production requires authenticated backend, access controls, retention policy and verified lead endpoint.

Smoke tests (not yet executed): add lead with all yes = 100; move to Won and check onboarding; verify open/won totals; ROI 50000 benefit, 10000 cost, 100000 investment = 380000 first-year net, 380% ROI, 2.5 months payback; export CSV/JSON and proposal; verify search/delete/clear and V1–V3 regression.

## V5 deployment studio
Open studio.html using the local HTTP server. Configure five capability templates and four provider options, runtime settings, workforce, self-attested governance, assumed INR costs and simulated KPI targets. Export blueprint and versioned JSON deployment plan. Neither artifact is executable IaC; execution is explicitly disabled. No real pricing lookup, telemetry, provisioning or approval. Use fictional data only.

Manual smoke tests (not executed): default monthly cost INR 52,325 (500 requests cost + 5000 infrastructure + 40000 labor, plus 15%); success 98% below 99% target, latency 500ms meets 1000ms target; reject successes exceeding attempts; unchecked controls flag review; all checked never authorize deployment; verify provider and capability changes, exports, stale output clearing and V1–V4 regression.

## V6 Capability as Code
Open cac.html through the local HTTP server. JSON and a restricted flat YAML scalar subset are supported (not general YAML). The shared ES module SDK exports parse, validate, policy, compile and Registry. Registry versions are immutable within a session, not persistent. Compiler emits provider-specific conceptual service plans, not executable IaC. Approval is self-attested and never authorizes execution. Node.js 20+ commands: `node cac/cli.mjs example`, `node cac/cli.mjs validate cac/example.json`, `node cac/cli.mjs compile cac/example.json`, `node --test cac/test.mjs`. Tests supplied; execution and browser regression testing pending. No external dependencies.

## V7 partner hub
Open hub.html via local HTTP server. Fictional partner aliases, immutable package versions, JSON manifests, exact-version dependency ordering and cycle/missing checks, license metadata, demo reviews, manifest SHA-256 fingerprint (secure context required), dry-run simulation and commission calculator. No real publisher identity/signature verification, executable sandbox, payments, public publishing or persistence. All data resets on reload. Run `node --test hub/test.mjs` (tests supplied, not executed). Browser and prior-version regression tests pending.

## V8 unified console
Open console.html via local HTTP server. Links V1–V7; session-local simulated tenants, roles, job transitions, approval, events, usage and billing. No real identity, tenant security boundary, cloud execution, durable audit or API server. See platform/openapi.json and platform/READINESS.md. Run `node --test cac/test.mjs hub/test.mjs platform/test.mjs` with Node 20+. Browser regression checks from earlier versions remain manual. Tests supplied, execution not verified.

## V9 hardening
CI workflow runs existing Node tests and syntax checks on push/PR. See production/README.md and production/schema.sql for proposed hosting, database and identity setup. No live endpoint or deployment enabled. Local test execution blocked by network DNS; CI results not verified.
