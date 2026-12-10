# Tether.bet Blog

Blog for **Tether.bet**, a crypto betting brand, with articles in three categories: **casino**, **sports** and **crypto**. Editors write and publish in **Strapi** (headless CMS). This Next.js front end renders the content and is built to bring in search traffic.

The site was live at `blog.tether.bet`. This repository contains the front end.

**Stack:** Next.js 14 (App Router) · React 18 · Tailwind CSS · Strapi (REST API) · next-sitemap · SWR / Axios

## Screenshots

Taken from an archived copy of the live site (February 2026).

![Article page with crypto prices, newsletter signup and latest posts](docs/screenshots/article.png)

<img src="docs/screenshots/mobile.png" alt="Article on mobile, with the table of contents" width="300">

## Features

- **Content from Strapi.** Posts, categories and betting picks come from the Strapi REST API, using a bearer token. Rich text is rendered with the Strapi Blocks Renderer.
- **Article pages.** Each post lives at a dynamic `/[slug]` route. A table of contents is built automatically from the headings and highlights the current section. The page also has share buttons and a list of latest posts.
- **Category pages.** `/casino`, `/sports` and `/crypto`.
- **SEO managed per post.** Editors set the meta title, description and keywords in the CMS, and `generateMetadata` uses them for the title, Open Graph, Twitter card and canonical URL.
- **Sitemaps.** A static sitemap and `robots.txt` are generated with `next-sitemap` at build time. A server-side sitemap (`/server-sitemap.xml`) lists every post in the CMS, so new articles are indexed without a rebuild.
- **Structured data.** Articles carry Schema.org (JSON-LD) markup.
- **Live crypto prices** for BTC, ETH, SOL and BNB from the CoinPaprika API.
- **"Top picks" ticker** in the header, showing betting picks published from the CMS.
- **Newsletter signup** connected to Customer.io, with a thank-you page.
- **Responsive design** with Tailwind CSS.

## Project structure

```
src/
  app/
    page.js                     # Home: featured and latest posts, categories, crypto prices
    [slug]/                     # Article page + metadata
    casino/, sports/, crypto/   # Category pages
    server-sitemap.xml/         # Dynamic sitemap built from the CMS
    thank-you/                  # Newsletter confirmation
  components/                   # Cards, TOC, share buttons, Schema.org, subscribe, navbar, footer
  hooks/fetchBlogs.js           # Strapi API helper
  utils/config.js               # Strapi API base URL
next-sitemap.config.js          # Static sitemap + robots.txt
```

## Running locally

```bash
npm install
```

Create `.env.local`:

```
NEXT_PUBLIC_API_TOKEN=your_strapi_api_token
NEXT_PUBLIC_CUSTOMERIO_SITE_ID=your_site_id
NEXT_PUBLIC_CUSTOMERIO_FORM_ID=your_form_id
```

Set the Strapi URL in `src/utils/config.js`, then:

```bash
npm run dev      # http://localhost:3000
npm run build    # also generates sitemap.xml and robots.txt
npm start
```
