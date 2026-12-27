# fdx-cloud

## FDX Cloud website
Responsive static website with 20 capability categories and consultation form.

### Preview
Run `python -m http.server 8000` and open http://localhost:8000.

### Hosting
Connect this repository to Cloudflare Pages, select main, no framework, no build command, output directory `.`. Hosting is not yet configured.

### Lead capture
By default the form exports a local JSON file; no lead is transmitted. Configure LEAD_ENDPOINT in app.js with a verified HTTPS backend accepting JSON and allowing the site origin. Add server-side validation, spam protection, rate limiting and private storage. Never put secrets in client code. Update privacy.html with actual recipient, retention and contact information before enabling submissions. Test receipt before launch.
