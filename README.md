# AfterThought landing page

Static page in English (`/`) and Indonesian (`/id/`), built with Vite, GSAP ScrollTrigger and three.js.

```bash
npm install
npm run dev      # local preview
npm run build    # type-check and write dist/
```

| File | What it holds |
|---|---|
| `src/content.ts` | All text, in both languages |
| `src/page.ts` | HTML structure, filled in at build time |
| `src/graph.ts` | Example notes, links, colors and the loose thoughts in the hero |
| `src/states.ts` | Where every dot is in each section |
| `src/scene.ts` | Drawing (three.js) |
| `src/main.ts` | Scroll (GSAP) |

Pages are marked `noindex`. That keeps them out of search results; it does not restrict access.

Every push to `main` publishes the page through GitHub Pages.
