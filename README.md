# kiradescence

Illustration portfolio for Kira. Pages are edited in TinaCMS at `/admin`.

## Editing

- **Site settings**: site name, description, your name, and the browser-tab icon.
- **Home**: greeting, introduction, self-portrait, and the Instagram feed.
- **Portrait page** and **Portraits**: the portrait gallery heading, plus each portrait’s image, title, and date. Newest portraits appear first.
- **Works page** and **Projects**: commissioned work grouped by project. Each project has a name, description, and images with titles and dates.
- **About**: the longer introduction and image.
- **Contact**: email, social links, and commission information.

Placeholder text and images are marked so they are easy to replace.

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
