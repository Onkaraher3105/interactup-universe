# InteractUp — The Opportunity Universe

[Open the independent Round 1 demo](https://onkaraher3105.github.io/interactup-universe/)

## Run locally

Use Node 24 and npm. Run `npm ci`, then `npm run dev` and open the terminal URL. Run `npm run build` for type checking and a static dist folder. With desktop Chrome installed, `npm test` starts a preview of that build, exercises workflows and logs responsive and axe checks. Review the output for violations and overflows. Screenshots go into private/.

## Architecture

React and TypeScript on Vite, CSS, Lucide and locally served Manrope. Hash routes in main.tsx allow direct static links such as #Lab. Universe.tsx projects particles, elliptical paths and a shaded sphere onto Canvas 2D. Native links work separately from the canvas. Network.tsx loads MapSVG geometry on demand. Tools.tsx contains practice, planning, matching questions and inquiry forms.

Edit data.ts for programme content. The finder awards five points for a goal, four for a preferred format and two each for role, skill and interest. Ties retain catalogue order. Past audits are excluded. New Delhi estimates use ₹3,000 × students × days as a starting figure.

Browser-local bookmarks, preferences, survey answers, progress and practice count can be removed by clearing site data. Audio is optional and temporary. Inquiries open a draft via WhatsApp. Users must send it themselves. No accounts, secrets, paid services or submission backend.

## Publish

GitHub Pages automatically serves main /docs. For updates run `npm run build`, copy the contents of dist to docs, keep docs/.nojekyll and commit the updated bundle with source. Push main. For other hosts publish dist and update the absolute sitemap, robots and social preview URLs.

## Sources and credits

- [InteractUp](https://interactup.in/) for community, reach, projects, city references and contact channels. Directory entries describe pathways. Availability requires confirmation.
- [New Delhi immersion](https://interactup.in/immersion.html) for duration and starting rate.
- [Nexus](https://unstop.com/o/8xTqMGr) for the competition.
- [MapSVG](https://mapsvg.com/maps/india) via @svg-maps/india, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Colours and approximate city markers added. Lines are illustrative.
- OpenAI Codex assisted with research, design, implementation, tests, publishing and documentation. OpenAI image generation produced the illustrative student photograph. The mark is an original concept. No AI inference runs on visitors.

