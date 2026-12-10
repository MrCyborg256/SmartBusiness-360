# SmartBusiness 360 – Version 1.0

A responsive business management platform built with Next.js, TypeScript, React and Tailwind CSS. All workspace records are clearly identified as local demonstration data; no external monitoring, payment, backup or authentication services are connected.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create a static production export with `npm run build`; the exported site is written to `out/`.

## GitHub

The public source repository is [github.com/MrCyborg256/SmartBusiness-360](https://github.com/MrCyborg256/SmartBusiness-360).

## Azure Static Web Apps

The project is configured for static export. In the Azure Static Web Apps build configuration, use `npm run build` as the build command and `out` as the output location. The included GitHub Actions workflow downloads the source archive, runs lint and build checks on pushes to `main`, and deploys when the `AZURE_STATIC_WEB_APPS_API_TOKEN` repository secret from your Static Web App resource is configured.

## Architecture

- `app/` contains marketing and dashboard routes.
- `components/` contains shared navigation, tables, forms and dashboard UI.
- `lib/sample-data.ts` and `types/business.ts` define demonstration records and domain types.
- `lib/services/` is the boundary for future API integrations.

This frontend contains no credentials and does not provide production authentication or backend persistence. Integrate secured APIs, PostgreSQL and identity services behind a server-side/API boundary before handling real business data.
