# Dream Designs

A standalone static website for Dream Designs, built with HTML, CSS and JavaScript. No framework runtime or database is required. Community links use the supplied Discord invite: https://discord.gg/a4evsczYsG.

## Run locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## GitHub Pages

The workflow at `.github/workflows/deploy.yml` deploys the repository root whenever changes are pushed to `main`. In repository Settings → Pages, choose GitHub Actions as the deployment source.

## Before launch

- Replace `REPLACE_WITH_REAL_CONTACT_EMAIL` in `script.js` with the studio enquiry email. Until configured, the form directs visitors to Discord.
- Replace the concept studies with approved portfolio work when available. Current examples are clearly labelled as concept studies, not client projects.

## Discord

All community buttons use the supplied invite URL. OAuth login, live member counts and bot-powered ticket creation are not included; those require additional Discord application or bot configuration.
