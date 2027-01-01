# Profile page generator

Renders the tiles in `assets/page/` and writes the profile `README.md` in the repository root. Don't edit that file by hand: the next build overwrites it.

```sh
cd generator
npm install
npx playwright install chromium
npm run build
```

- Texts, sizes and colours: `T` and `C` in `build.js`
- Links, alt texts and order: `rows` in `build.js`
- Product screenshots: `npm run screenshots` takes new ones, or replace a file in `screenshots/`

Every tile has a desktop and a phone version (`-m`). The build warns when text doesn't fit its tile.
