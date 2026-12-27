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
