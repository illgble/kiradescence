# kiradescence

Illustration portfolio for Kira. Pages are edited in TinaCMS at `/admin`.

## Editing

- **Site settings**: site name, description, your name, and the browser-tab icon.
- **Home**: greeting, introduction, self-portrait or animation, Instagram feed, and the contact area at the bottom of the page.
- **Portraits page**, **Portrait groups**, and **Portraits**: the gallery heading and illustration, plus each portrait’s image. Date and location come from the photo when possible. A portrait’s own date or location overrides its group, and a group overrides the photo metadata. Newest portraits appear first.
- **Works page** and **Projects**: commissioned work grouped by project. Each project has a name, description, and images with titles and dates.
- **About**: the longer introduction and image.
- **Contact**: email, social links, and commission information.

Placeholder text and images are marked so they are easy to replace.

## Portrait dates and locations

On each build, the site reads the date and GPS stored in uploaded photos. GPS is turned into a place name such as “Portland, Oregon”, and that lookup is cached for later builds. To correct many photos at once, create a **Portrait group**, set its location and date, and assign those portraits to the group. Fill in a portrait’s own Date override or Location override only when that one photo should differ.

## Self-portrait animation

The simplest transparent loop is an animated WebP. For a video loop, export a transparent WebM for Chrome and Firefox, plus an HEVC video with alpha for Safari. Keep a still image as the fallback.

## Instagram

The homepage feed stays hidden until a feed is connected.

1. Create a free account at [behold.so](https://www.behold.so/).
2. Connect the Instagram account and create a widget feed.
3. In Tina, open **Home** and paste the feed ID from the embed code. The full embed code also works.

New Instagram posts then appear on the homepage automatically.

## Local development

```sh
pnpm install
pnpm dev
```

A production build without TinaCloud credentials:

```sh
pnpm build:local
```

Workers Builds runs `pnpm build` and `npx wrangler deploy`.
