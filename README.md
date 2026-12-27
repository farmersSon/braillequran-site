# BrailleQuran Website

A multilingual Hugo static site for [umektumacademy.com](https://umektumacademy.com).

Supports English, Turkish (Türkçe), German (Deutsch), French (Français), Albanian (Shqip), and Arabic (العربية).

## Prerequisites

- [Hugo Extended](https://gohugo.io/installation/) v0.173.1+
- Git

## Quick Start

```bash
git clone <repo-url>
cd braillequran
git submodule update --init
make setup  # configure git hooks (gitleaks pre-push)

# Development server
hugo server --environment development

# Production build
hugo --environment production
```

The dev server runs at `http://localhost:1313/` with live reload.

## Project Structure

```
config/
  _default/hugo.yaml       # Shared config (languages, menus, params)
  development/hugo.yaml    # Dev overrides (baseURL → localhost)
  production/hugo.yaml     # Prod overrides (baseURL → umektumacademy.com)

content/
  en/                      # English content
  tr/                      # Turkish content
  de/                      # German content
  fr/                      # French content
  sq/                      # Albanian content
  ar/                      # Arabic content

layouts/
  baseof.html              # Base template (breadcrumbs, dark mode, table/list toggle)
  partials/
    breadcrumb.html        # Breadcrumb navigation
    lesson-nav.html        # Previous/next links between lessons
    lesson-bookmark.html   # Stores the lesson last opened (localStorage)
    site-footer.html       # Footer with copyright
    i18nlist.html          # Language switcher
    resume-lesson.html     # Header link back to the last opened lesson
  shortcodes/
    ar.html                # Marks inline Arabic text (lang="ar", dir="rtl")
    sections.html          # Auto-lists child sections/pages

i18n/
  en.toml, tr.toml,       # UI string translations
  de.toml, fr.toml, sq.toml, ar.toml

themes/ananke/             # Ananke theme (git submodule)
```

## Configuration

Hugo config uses the [config directory](https://gohugo.io/getting-started/configuration/#configuration-directory) pattern:

- `config/_default/hugo.yaml` — shared settings (languages, menus, output formats)
- `config/development/hugo.yaml` — overrides when running `--environment development`
- `config/production/hugo.yaml` — overrides when running `--environment production`

To add a new environment (e.g. staging):

```bash
mkdir config/staging
cat > config/staging/hugo.yaml <<EOF
baseURL: "https://staging.umektumacademy.com/"
EOF
hugo --environment staging
```

## Content Management

Each language has its own directory under `content/`. The directory structure must mirror across languages so Hugo can link translations.

### Adding a new page

Create the Markdown file in the appropriate language directory:

```bash
# A leaf page (no children)
cat > content/en/about/team.md <<EOF
---
title: "Our Team"
weight: 2
---

Meet the team behind BrailleQuran.
EOF
```

The page appears automatically in its parent section if the parent uses `{{</* sections */>}}`.

### Adding a new section

Sections require an `_index.md` file:

```bash
mkdir -p content/en/guides

cat > content/en/guides/_index.md <<EOF
---
title: "Guides"
weight: 3
---

Browse our guides.

{{</* sections */>}}
EOF

# Add a page inside the section
cat > content/en/guides/getting-started.md <<EOF
---
title: "Getting Started"
weight: 1
---

Your content here.
EOF
```

The `{{</* sections */>}}` shortcode auto-lists all child sections and pages. Use it in any `_index.md` to create navigable section indexes.

### Front matter reference

| Field         | Required | Description                          |
|---------------|----------|--------------------------------------|
| `title`       | Yes      | Page title (used in nav, breadcrumb) |
| `weight`      | No       | Sort order (lower = first)           |
| `description` | No       | Meta description / subtitle          |
| `draft`       | No       | Set `true` to exclude from builds    |
| `reviewed`    | No       | Set `true` to hide the AI-translation badge; default `false` shows it |

### Removing content

Delete the `.md` file (or directory for sections). The site rebuilds without it — no config changes needed.

## Layout Customizations

The following layouts override the Ananke theme:

| File | Purpose |
|------|---------|
| `layouts/baseof.html` | Injects breadcrumbs, the AI-translation badge, dark mode styles and the dark mode / table-list toggle scripts into every page |
| `layouts/partials/site-footer.html` | Custom footer with "© {year} umektumacademy.com" |
| `layouts/partials/i18nlist.html` | Language switcher showing all languages (not just translated pages) |
| `layouts/partials/breadcrumb.html` | Accessible breadcrumb trail |
| `layouts/partials/review-notice.html` | Badge shown when `reviewed` is not `true`, with localized wording |
| `layouts/shortcodes/ar.html` | Wraps Arabic text in `<span lang="ar" dir="rtl">` so screen readers use an Arabic voice. Usage: `{{</* ar */>}}بسم الله{{</* /ar */>}}` |
| `layouts/partials/lesson-nav.html` | Previous/next links below each lesson, ordered by `weight` |
| `layouts/partials/lesson-bookmark.html` | Remembers the lesson last opened, in `localStorage` |
| `layouts/partials/resume-lesson.html` | Header link back to that lesson, right after the language switcher; not shown on lesson pages |
| `layouts/shortcodes/sections.html` | Lists child sections and pages |
| `layouts/shortcodes/audio.html`, `layouts/partials/audio-link.html` | Link that plays `static/audio/<dir>/<n>.mp3` in place (plain link without JavaScript), showing the Braille cell plus a ▶️ play icon. Usage: `{{</* audio n="2" */>}}⠃{{</* /audio */>}}` (optional `dir`, default `tr_ism/02-lect1`). `datatable` takes `audio="true"` (and `audiocol`, default 2) to turn that column's cells into play links, deriving `<dir>` from `src`; only as many columns as `headers` are rendered |

## Audio

Recordings live in `static/audio/` mirroring the folder structure of `content/` without the language prefix, e.g. `static/audio/tr_ism/02-lect1/1.mp3`, `2.mp3`, ... Empty separator rows do not consume a clip, so `1.mp3` is Alif, `2.mp3` is Baa, and so on through `29.mp3` for Lam-Alif. To cut one long recording into clips, run `scripts/split-audio.sh recording.wav` (needs `ffmpeg`; all settings are environment variables listed at the top of the script). The recordings are covered by the Audio License in [`static/LEGAL.txt`](static/LEGAL.txt) (also [`static/LICENSE-AUDIO.txt`](static/LICENSE-AUDIO.txt)); `layouts/robots.txt` and `static/.well-known/tdmrep.json` restrict AI crawling and text/data mining to `/audio/` only.

## Contributing

See the [Contribute article](content/en/contribute.md) (published at `/en/contribute/`, with translations for all six languages in `content/<lang>/contribute.md`) for how to report bugs, suggest improvements, help with translations, or propose new material such as an Elif-Juz via [GitHub issues](https://github.com/farmersSon/braillequran-site/issues).

The [Translator's Guide](content/en/translation.md) is also published on the site for every language: [English](/en/translation/), [Türkçe](/tr/translation/), [Deutsch](/de/translation/), [Français](/fr/translation/), [Shqip](/sq/translation/), [العربية](/ar/translation/). The source guide for maintainers is [translation.md](translation.md) in the repository root.

## Adding a New Language

See [translation.md](translation.md) (and its site version [content/en/translation.md](content/en/translation.md)) for the full translator's guide.

Short version for developers:

1. Add the language block to `config/_default/hugo.yaml` under `languages:`
2. Create `content/<lang>/` and mirror the English content structure
3. Add `i18n/<lang>.toml` with UI string translations
4. Rebuild — the language switcher picks it up automatically

## Building for Production

```bash
hugo --environment production --minify
```

Output goes to `public/`. Deploy the contents of that directory to your web server or CDN.

## License

© umektumacademy.com

Site content (excluding audio) is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), which permits distribution, modification with attribution, share-alike, and AI/ML learning. Audio recordings have a separate, stricter license. See [`static/LEGAL.txt`](static/LEGAL.txt) for the full agreement.
