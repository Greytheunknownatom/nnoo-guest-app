# Nnọọ guest app (test build)

Static prototype of the Nnọọ guest app. No build step, no secrets, no backend.

- `index.html`: the whole app (CSS and JS inline)
- `img/`: city, menu and room panorama photos
- `netlify.toml`: security headers, noindex, 404 handling
- `robots.txt`: blocks crawlers while this is a test environment

## Deploy
Connect this repo in Netlify: build command empty, publish directory `.`.
Every push to `main` redeploys. To roll back, publish a previous deploy in Netlify.

## Notes
- Returning-guest memory uses localStorage in this prototype only.
- Test site is noindex on purpose. Remove the header and robots rule at launch.
