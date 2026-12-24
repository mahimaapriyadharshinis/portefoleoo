# S. Mahimaa Priyadharshini — Portfolio

Personal portfolio for **S. Mahimaa Priyadharshini**, Software Engineer (AI/ML & Full-Stack) and B.Tech Computer Science student at VIT Vellore ('28).

- **Live site:** _Add Vercel deployment URL once deployed_
- **GitHub:** https://github.com/mahimaapriyadharshinis
- **LinkedIn:** https://linkedin.com/in/mahimaa-priyadharshini-b58b15363
- **LeetCode:** https://leetcode.com/u/monamonagasolina

## Highlights

- **Single-screen hero** with an interactive 3D hollow particle sphere and direct **Résumé**, **GitHub**, and **Projects** actions.
- **Alternating 2-color polarity** (`#e4e2df` warm paper and `#1c1a17` charcoal ink) with a Light/Dark **Mode** toggle and overlapping rounded section bands.
- **Interactive project case studies** (`RepoMind`, `HaLeeCo`, `Parse Bench`, `CARESync`) covering the problem, contribution, key technical decision, verified GitHub links, and HaLeeCo's live deployment.
- **Compact filterable skills index**, Titan internship workstreams with smooth accordions, robotic apple-picking research diagram, **`Ctrl/Cmd+K`** command palette, and built-in printable **Résumé view** (automatically serves `public/resume.pdf` when added).
- Respects `prefers-reduced-motion` and works across desktop and mobile viewports.

## Tech Stack

- Next.js 15 (App Router) & React 19
- TypeScript
- Tailwind CSS v4
- HTML5 Canvas (particle sphere and subtle transition dust)
- Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deployment & Optional Assets

- Deploy directly on **Vercel** from the `main` branch (`npm run build`).
- To serve a downloadable PDF résumé directly, place your PDF at **`public/resume.pdf`**.
- To replace the minimal project schematics with screenshots or demo GIFs, place images in **`public/projects/`** and update `src/components/ProjectVisual.tsx`.

## Design Notes

Built with original code and content from my résumé and GitHub repositories.
