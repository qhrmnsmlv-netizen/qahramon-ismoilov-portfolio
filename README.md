# Qahramon Ismoilov — Premium Portfolio

Dark editorial portfolio built with React, Vite, TypeScript, Tailwind CSS v4, Framer Motion and Lucide Icons. The interface is available in Uzbek, Russian and English, with Uzbek as the default language.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in a browser.

Production build:

```bash
npm run build
npm run preview
```

> Node.js is not installed globally on this machine. A temporary portable Node build is available at
> `C:\Users\User\AppData\Local\Temp\opencode\node-portable\node-v26.13.1-win-x64`.
> Install an LTS version from [nodejs.org](https://nodejs.org/) to use plain `npm` commands later.

## Project structure

```text
src/
  components/   Reusable UI (Navbar, LanguageSwitcher, Reveal, ProjectPreview, dialog, back-to-top…)
  context/      LanguageProvider + useLanguage hook with localStorage persistence
  sections/     Page sections (Hero, About, Skills, Projects, Vision, Experience, …)
  data/         Editable identity, language dictionary and project/skill structure
  styles/       Design system and global styles
public/
  images/profile.png   Portrait used by the hero section
  favicon.svg
```

## Editable content

| File | What it controls |
|---|---|
| `src/data/site.ts` | Real identity, e-mail, GitHub/Telegram/Instagram, location and canonical university details |
| `src/data/i18n.ts` | The single UZ/RU/EN dictionary: navigation, copy, ARIA labels, metadata, statuses and project text |
| `src/data/skills.ts` | Six skill categories and optional confirmed `skillLevels`; percentages stay hidden while empty |
| `src/data/projects.ts` | Existing work and planned Vision projects, statuses, preview art and tech chips |
| `public/images/profile.png` | Portrait image; CSS crop is set in `src/sections/Hero.tsx` |
| `index.html` | Default-language SEO, Open Graph, Twitter metadata and fonts |

Real contacts:

- GitHub: <https://github.com/qhrmnsmlv-netizen>
- Telegram: <https://t.me/calmvl>
- Instagram: <https://instagram.com/calmvl>
- E-mail: <mailto:qhrmnsmlv@gmail.com>

To replace the portrait, overwrite `public/images/profile.png` and adjust `objectPosition` in `src/sections/Hero.tsx` if the framing changes.

## Languages

`LanguageProvider` stores the selected language in `localStorage` under `qahramon-portfolio-language`, updates `<html lang>`, and refreshes page title, description, keywords, OG and Twitter metadata. To add a string, add it once to `en`, then to `uz` and `ru` in `src/data/i18n.ts` and read it with `useLanguage()`.

## Contact form

The form validates input, prepares a message and offers copy/`mailto:` actions. **No backend is connected**, so it never claims that a message was sent. To enable real delivery, connect `handleSubmit` in `src/sections/Contact.tsx` to an endpoint such as Formspree, Netlify Forms or Resend, or keep the `mailto:` flow as the primary channel.

## Notes

- `prefers-reduced-motion` disables nonessential animation.
- There is no light theme; the dark charcoal identity is intentional.
- Repository, live URLs and screenshots are intentionally omitted until they are real.
- Existing work and planned concepts are separate sections with honest statuses.
