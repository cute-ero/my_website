# my_website_v4

```
•
  •
    •      my little corner
  •        anubhav-qt.dev
•
```

live at **[anubhav-qt.dev](https://www.anubhav-qt.dev)**

The live site is `redesign/`. How it looks and works is in `redesign/docs/design.md`. `frontend/` is the old
site: it is no longer deployed, and only keeps the resume, the ship script and the Supabase backend.

**Stack**: Svelte 5 · TypeScript · Vite · plain CSS · Vercel · Supabase (Postgres)

## Ship from this machine

Like Breader's `infra/ship.sh`, this site can be checked, built and published locally without
GitHub Actions. It still uses the existing Vercel project and domain.

```sh
cd frontend
npx vercel login
npm run ship:link                  # once per checkout, links paribelle/my-website
npm run ship                      # clean dev: checks, tests, local build, push, deploy, verify
npm run ship -- build deploy live  # repeat selected steps; check always runs first
```

Commit changes before shipping. The script refuses to overwrite a newer `origin/dev` and checks
that the prebuilt output belongs to the commit and resume being deployed. It uploads the local
production build of `redesign/` with Vercel's `--prebuilt` flow, then checks the public pages, resume
and share picture. The static output uses Vercel's Build Output API directly, so Windows does not
need symlink privileges for Vercel's builders. Stop any local dev or preview server before shipping
on Windows so `npm ci` can replace native dependencies. Vercel login, pulled settings and release
records stay in ignored local files.

Vercel's own Git builds still build the old `frontend/`. They only make previews: `frontend/vercel.json`
keeps the `production` branch from going live. To go back to an earlier version of the site, use
`npx vercel rollback <deployment> --scope=paribelle`.

The public resume lives at `frontend/public/SWE_Resume.pdf` (`/resume.pdf` redirects to it). Its editable base is kept separately
at `E:/career/resumes/base/resume.json` with `render_resume.py`; the personal `$anubhav-resume` skill
finds it across chats. Tailored application copies do not automatically replace the public PDF.
