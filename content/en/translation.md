---
reviewed: false
title: "Translator's Guide"
summary: "How to translate the website into a new language or update existing translations."
---

This guide explains how to translate the website into a new language or update existing translations. No programming knowledge is required — you only need to edit Markdown (`.md`) text files.

## How Translations Work

Each language has its own folder under `content/`:

```
content/
  en/          ← English
  tr/          ← Turkish
  de/          ← German
  fr/          ← French
  sq/          ← Albanian (Shqip)
  ar/          ← Arabic (العربية)
```

The folder structure inside each language directory must be identical. Hugo matches pages across languages by their file path. For example, these are all translations of the same page:

```
content/en/onsoz/_index.md
content/tr/onsoz/_index.md
content/de/onsoz/_index.md
```

### Source material

- Use the original/source language when it is available. Do not translate from an already translated version when the source exists.
- Some content has a named source/origin. For example, `tr_ism` denotes material originating from Turkish (`tr`), so `content/*/tr_ism/` pages should be translated directly from `content/tr/tr_ism/`.
- Shared lesson/data files may also belong to such a source (for example `data/tr_ism/`). Do not translate or duplicate that data per language unless the source data itself changes; pages reference it via `datatable` shortcodes.
- For general site pages without a specific origin, use English (`content/en/`) as the reference unless a maintainer specifies another source.

## Translating Existing Content

### Step 1: Find the source file

Start from the source file, not a derived translation.

- For `tr_ism` pages, use the Turkish file under `content/tr/tr_ism/` as the source.
- For other pages, use the English file under `content/en/` as the reference unless told otherwise.

Example — `content/en/onsoz/_index.md`:

```markdown
---
reviewed: false
draft: false
title: 'Preface'
summary: "The purpose of Ummu Mektum Academy: enabling the visually impaired to learn the Quran through Braille."
---

In the name of Allah...
```

### Step 2: Create the translated file

Copy the file to the same path under your language directory and translate the content:

```markdown
---
reviewed: false
draft: false
title: 'Önsöz'
summary: "Ümmü Mektum Akademi'nin amacı: görme engellilerin Kur'an'ı Braille ile öğrenebilmesi."
---

Rahman ve Rahim olan Allah'ın adıyla...
```

Rules:
- **Translate** user-visible front matter values such as `title`, `description`, and `summary` (when present), and translate the body text from the source.
- **Keep** `weight`, `draft`, and other non-text fields unchanged.
- **Keep** `reviewed` as-is unless a human reviewed the translated page; AI/unreviewed translations should remain `reviewed: false`.
- **Keep** any shortcodes like `{{</* sections */>}}` and `{{</* datatable ... */>}}` exactly as-is (do not translate them).
- **Do not** rename the file — the filename must match across languages.
- For source-origin content like `tr_ism`, keep shared source data paths/names as-is (for example `data/tr_ism/...`) unless the source data itself changes.

### Step 3: Section index files

Sections (folders) have a special `_index.md` file. These must also be translated. Example:

English — `content/en/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabic Braille Reading Notes'
summary: "Quran Braille reading rules: direction, vowel writing and important notes."
---

## Reading Direction
...
```

German — `content/de/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabische Braille-Lesehinweise'
summary: "Braille-Leseregeln für den Koran: Richtung, Vokalsetzung und wichtige Hinweise."
---

## Leserichtung
...
```

The `{{</* sections */>}}` line auto-generates a list of child pages. Always keep it.

## Adding a New Language

If your language is not yet supported, follow these steps.

### 1. Add the language config

Add a language block to `config/_default/hugo.yaml`:

```yaml
languages:
  # ... existing languages ...
  ar:
    label: العربية
    weight: 5
    title: "Ummu Mektum Academy"
    contentDir: content/ar
    languageDirection: rtl    # only for RTL languages
    params:
      description: "تعلم قراءة القرآن الكريم بطريقة برايل"
```

Then create the matching menu file `config/_default/menus.ar.yaml` (copy an existing one such as `menus.en.yaml` and translate the `name` values). Keep `pageRef` values unchanged. This is required; without it the site navigation for that language will be missing/incomplete.

The root redirect in `layouts/alias.html` reads configured Hugo languages automatically, so it usually needs no code change. Confirm the new language appears in the generated root redirect.

### 2. Create the UI strings file

Create `i18n/<lang>.toml` with the UI string translations. Copy `i18n/en.toml` and translate every `other` value, e.g.:

```toml
[show_list]
other = "عرض كقائمة"
```

The Ananke theme already ships with UI translations for many languages in `themes/ananke/i18n/`. Your `i18n/<lang>.toml` file only needs to contain strings that are missing or that you want to override.

### 3. Create the content directory

Mirror the existing structure (use `content/en/` as the structural reference):

```
content/ar/
  _index.md
  onsoz/
    _index.md
  general_reading_notes/
    _index.md
  braille_dots/
    _index.md
  all_symbols/
    _index.md
  kuwaiti_system/
    _index.md
  tr_ism/
    _index.md
    02-lect1/
      _index.md
    ...
```

### 4. Translate the home page

The home page is `content/<lang>/_index.md`. Follow the structure of the source home page (for this project that includes the opening prayer, intro, and lesson list) rather than inventing a new layout. Keep links/paths and shortcodes intact, and translate visible text.

### 5. Translate all other pages

Work through each `.md` file, translating the `title` and body text while keeping the file structure and shortcodes intact.

## Translation Checklist

For each language, ensure:

- [ ] `config/_default/hugo.yaml` — language block added (`label`, `weight`, `title`, `contentDir`, `params.description`, `languageDirection` if needed)
- [ ] `config/_default/menus.<lang>.yaml` — menu labels translated, `pageRef` values unchanged
- [ ] `i18n/<lang>.toml` — all UI strings from `i18n/en.toml` translated (including `contribute`)
- [ ] `content/<lang>/_index.md` — home page translated
- [ ] `content/<lang>/contribute.md` and `content/<lang>/translation.md` — translated
- [ ] Every section `_index.md` and leaf page translated (mirror `content/en/` structure)
- [ ] `content/<lang>/tr_ism/` pages translated from Turkish source (`content/tr/tr_ism/`), not from another translation
- [ ] `reviewed: true` set only after a human review; keep `false` for AI/unreviewed translations
- [ ] Root language redirect works for the new language (see "Language Autodetection")

If the config work (`hugo.yaml`, `menus.<lang>.yaml`, or `i18n/<lang>.toml`) is not done, the translation is not fully integrated into the site.

## File Format Reference

All content files are Markdown with YAML front matter:

```markdown
---
title: "Translated Title"    ← TRANSLATE this
weight: 1                    ← KEEP as-is
description: "Optional"      ← TRANSLATE if present
reviewed: false              ← KEEP as-is until a human checks the page
---

Translated body text here.

{{</* sections */>}}          ← KEEP as-is (do not translate)
```

## Language Autodetection

The root page (`/`) is generated from `layouts/alias.html`. For the home/root page it:

- Builds the supported language list from configured Hugo sites (`hugo.Sites`).
- Uses `localStorage["preferred-lang"]` if it is a supported language.
- Otherwise checks browser languages (`navigator.languages` / `navigator.language`) and picks the first supported base language code.
- Falls back to the site's default language.
- Stores the selected language in `localStorage` and redirects to `/<lang>/`.

When adding a language, make sure the language code in Hugo config matches the folder/code users should land on (e.g. `tr`, `en`, `de`, `fr`, `sq`, `ar`). If you introduce regional variants or aliases, update `layouts/alias.html` accordingly.

## Tips

- Use the real source of truth: Turkish for `tr_ism`, otherwise English unless specified.
- AI-generated translations start with `reviewed: false`, which displays the "not yet reviewed" badge. Set it to `true` only after a human has checked the page.
- File and folder names are never translated — only the content inside the files.
- You can preview your work locally by running `hugo server --environment development` and navigating to `http://localhost:1313/<lang>/`.
- If a page is not yet translated, it simply won't appear in that language's navigation. There is no need for placeholder files.
- The language switcher in the header always links to the home page of each language, so visitors can switch even if a specific page isn't translated yet.

For other ways to help, see [Contribute]({{< relref "contribute.md" >}}).
