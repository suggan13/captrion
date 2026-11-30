# Captrion Corporation — Website

React + Vite frontend with a small Express backend for the enquiry and careers forms.

## Local development

```bash
npm install
cp .env.example .env      # optional: fill in SMTP to test emails
npm run dev               # http://localhost:3000 (hot reload)
```

Test the production build locally:

```bash
npm run build && npm start
```

## Deploying to Hostinger (Business / Cloud plan — Node.js Web App)

1. **Create the app** — hPanel → *Websites* → *Add website* → **Node.js Apps**.
   Choose *Import Git repository* (recommended) or *Upload files* (zip the project **without** `node_modules`, `dist`, `dist-server`, `data`).
2. **Build settings**
   | Setting | Value |
   |---|---|
   | Framework | Express / Other |
   | Node.js version | 20, 22 or 24 |
   | Install command | `npm install` |
   | Build command | `npm run build` |
   | Entry file | `dist-server/server.js` (or start command `npm start`) |
3. **Environment variables** — add the values from [.env.example](.env.example). At minimum:
   - `DATA_DIR` → a folder outside the app, e.g. `/home/<user>/captrion-data`, so redeploys don't delete submissions.
   - `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO` → create a mailbox under hPanel → *Emails* first.
   Do **not** set `PORT`; Hostinger provides it.
4. **Domain & SSL** — connect `captrioncorporation.org`, then enable the free SSL certificate.
5. **Verify** — open `https://captrioncorporation.org/api/health`. It should return `"ok":true` and `"mail":true`.
   Then submit the contact form once and check that the email arrives.
6. **Search engines** — submit `https://captrioncorporation.org/sitemap.xml` in Google Search Console.

## Where submissions go

- Emailed to `MAIL_TO` (career applications include the resume as an attachment).
- Also saved in `DATA_DIR`: `enquiries.json`, `applications.json`, and `resumes/`.
- Optionally POSTed to `ENQUIRY_WEBHOOK_URL`.

## Editing content

- Company info, solutions, industries: [src/data/siteData.ts](src/data/siteData.ts)
- Job openings: [server/jobs.ts](server/jobs.ts)
- When adding pages, also add them to [public/sitemap.xml](public/sitemap.xml).

## Security & performance built in

Helmet security headers (CSP, HSTS, etc.), gzip compression, rate-limited forms (20 submissions per 15 min per IP),
resume file-type verification, one-year caching for fingerprinted assets, and route-level code splitting.
