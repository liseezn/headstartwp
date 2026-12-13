# SeeZn Blog frontend

Next.js 16 App Router frontend for the WordPress site at https://blog.liseezn.top.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Vercel

Set the project root directory to `frontend`. Configure:

- `NEXT_PUBLIC_HEADLESS_WP_URL=https://blog.liseezn.top`
- `NEXT_PUBLIC_HOST_URL=https://<your-frontend-domain>`

The WordPress site must expose its public REST API at `/wp-json/wp/v2/`. Preview and on-demand revalidation require the HeadstartWP WordPress plugin and its corresponding WordPress settings. The first iteration renders public posts and pages; preview and revalidation are wired as the next integration step.
