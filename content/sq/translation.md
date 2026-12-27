---
reviewed: false
title: "Udhëzuesi i Përkthyesit"
summary: "Si të përkthehet faqja në një gjuhë të re ose të përditësohen përkthimet ekzistuese."
---

Ky udhëzues shpjegon se si të përkthehet faqja në një gjuhë të re ose të përditësohen përkthimet ekzistuese. Nuk kërkohet njohuri programimi — mjafton të redaktoni skedarë teksti Markdown (`.md`).

## Si funksionojnë përkthimet

Çdo gjuhë ka dosjen e vet nën `content/`:

```
content/
  en/          ← Anglisht
  tr/          ← Turqisht
  de/          ← Gjermanisht
  fr/          ← Frëngjisht
  sq/          ← Shqip
  ar/          ← Arabisht (العربية)
```

Struktura e dosjeve brenda secilës dosje gjuhe duhet të jetë identike. Hugo i përputh faqet ndër gjuhë sipas shtegut të skedarit. Për shembull, këto janë të gjitha përkthime të së njëjtës faqe:

```
content/en/onsoz/_index.md
content/tr/onsoz/_index.md
content/de/onsoz/_index.md
```

### Materiali burimor

- Përdorni gjuhën origjinale/burimore kur ajo është e disponueshme. Mos përktheni nga një version i përkthyer tashmë kur ekziston burimi.
- Disa përmbajtje kanë një burim/prejardhje të përcaktuar. Për shembull, `tr_ism` tregon material me prejardhje nga turqishtja (`tr`), prandaj faqet `content/*/tr_ism/` duhet të përkthehen drejtpërdrejt nga `content/tr/tr_ism/`.
- Skedarët e përbashkët të mësimeve/të dhënave mund t'i përkasin gjithashtu një burimi të tillë (për shembull `data/tr_ism/`). Mos i përktheni ose mos i kopjoni këto të dhëna sipas gjuhës, përveç nëse vetë të dhënat burimore ndryshojnë; faqet u referohen atyre përmes shortcode-ave `datatable`.
- Për faqet e përgjithshme të faqes pa një prejardhje specifike, përdorni anglishten (`content/en/`) si referencë, përveç nëse një mirëmbajtës tregon një burim tjetër.

## Përkthimi i përmbajtjes ekzistuese

### Hapi 1: Gjeni skedarin burimor

Filloni nga skedari burimor, jo nga një përkthim i derivuar.

- Për faqet `tr_ism`, përdorni skedarin turk nën `content/tr/tr_ism/` si burim.
- Për faqet e tjera, përdorni skedarin anglez nën `content/en/` si referencë, përveç nëse tregohet ndryshe.

Shembull — `content/en/onsoz/_index.md`:

```markdown
---
reviewed: false
draft: false
title: 'Preface'
summary: "The purpose of Ummu Mektum Academy: enabling the visually impaired to learn the Quran through Braille."
---

In the name of Allah...
```

### Hapi 2: Krijoni skedarin e përkthyer

Kopjoni skedarin në të njëjtin shteg nën dosjen tuaj të gjuhës dhe përktheni përmbajtjen:

```markdown
---
reviewed: false
draft: false
title: 'Parathënie'
summary: "Qëllimi i Akademisë Ummu Mektum: t'u mundësojë personave me dëmtim të shikimit të mësojnë Kur'anin me Braille."
---

Në emër të Allahut, Mëshiruesit, Mëshirëbërësit...
```

Rregulla:
- **Përktheni** vlerat e front matter që shihen nga përdoruesi, si `title`, `description` dhe `summary` (nëse ka), dhe tekstin kryesor nga burimi.
- **Mbani** `weight`, `draft` dhe fushat e tjera jo-tekstuale të pandryshuara.
- **Mbani** `reviewed` ashtu siç është, përveç nëse një njeri ka rishikuar faqen e përkthyer; përkthimet me AI/të parishikuara duhet të mbeten `reviewed: false`.
- **Mbani** shortcode-at si `{{</* sections */>}}` dhe `{{</* datatable ... */>}}` saktësisht ashtu siç janë (mos i përktheni).
- **Mos e ndryshoni** emrin e skedarit — emri duhet të përputhet ndër gjuhë.
- Për përmbajtje me burim specifik si `tr_ism`, mbani shtigjet/emrat e përbashkët të të dhënave burimore (për shembull `data/tr_ism/...`), përveç nëse vetë të dhënat burimore ndryshojnë.

### Hapi 3: Skedarët e indeksit të seksioneve

Seksionet (dosjet) kanë një skedar të veçantë `_index.md`. Edhe këto duhet të përkthehen. Shembull:

Anglisht — `content/en/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabic Braille Reading Notes'
summary: "Quran Braille reading rules: direction, vowel writing and important notes."
---

## Reading Direction
...
```

Gjermanisht — `content/de/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabische Braille-Lesehinweise'
summary: "Braille-Leseregeln für den Koran: Richtung, Vokalsetzung und wichtige Hinweise."
---

## Leserichtung
...
```

Rreshti `{{</* sections */>}}` gjeneron automatikisht listën e faqeve fëmijë. Mbajeni gjithmonë.

## Shtimi i një gjuhe të re

Nëse gjuha juaj nuk mbështetet ende, ndiqni këto hapa.

### 1. Shtoni konfigurimin e gjuhës

Shtoni një bllok gjuhe në `config/_default/hugo.yaml`:

```yaml
languages:
  # ... gjuhët ekzistuese ...
  ar:
    label: العربية
    weight: 5
    title: "Ummu Mektum Academy"
    contentDir: content/ar
    languageDirection: rtl    # vetëm për gjuhë RTL
    params:
      description: "تعلم قراءة القرآن الكريم بطريقة برايل"
```

Pastaj krijoni skedarin përkatës të menysë `config/_default/menus.ar.yaml` (kopjoni një skedar ekzistues si `menus.en.yaml` dhe përktheni vlerat `name`). Mbani vlerat `pageRef` të pandryshuara. Kjo është e detyrueshme; pa të, navigimi i faqes për atë gjuhë do të mungojë ose do të jetë i paplotë.

Ridrejtimi në rrënjë në `layouts/alias.html` lexon automatikisht gjuhët e konfiguruara të Hugo, kështu që zakonisht nuk nevojitet ndryshim kodi. Konfirmoni që gjuha e re shfaqet në ridrejtimin e gjeneruar në rrënjë.

### 2. Krijoni skedarin e teksteve të ndërfaqes

Krijoni `i18n/<lang>.toml` me përkthimet e teksteve të ndërfaqes. Kopjoni `i18n/en.toml` dhe përktheni çdo vlerë `other`, për shembull:

```toml
[show_list]
other = "عرض كقائمة"
```

Tema Ananke tashmë përfshin përkthime të ndërfaqes për shumë gjuhë në `themes/ananke/i18n/`. Skedari juaj `i18n/<lang>.toml` duhet të përmbajë vetëm vargjet që mungojnë ose që dëshironi t'i mbishkruani.

### 3. Krijoni dosjen e përmbajtjes

Pasqoni strukturën ekzistuese (përdorni `content/en/` si referencë strukturore):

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

### 4. Përktheni faqen kryesore

Faqja kryesore është `content/<lang>/_index.md`. Ndiqni strukturën e faqes kryesore burimore (për këtë projekt përfshin lutjen hapëse, hyrjen dhe listën e mësimeve) në vend që të shpikni një paraqitje të re. Mbani lidhjet/shtigjet dhe shortcode-at të paprekura dhe përktheni tekstin e dukshëm.

### 5. Përktheni të gjitha faqet e tjera

Punoni në çdo skedar `.md`, duke përkthyer `title` dhe tekstin kryesor, ndërsa mbani strukturën e skedarit dhe shortcode-at të paprekura.

## Lista e kontrollit të përkthimit

Për secilën gjuhë, sigurohuni që:

- [ ] `config/_default/hugo.yaml` — blloku i gjuhës u shtua (`label`, `weight`, `title`, `contentDir`, `params.description`, `languageDirection` nëse nevojitet)
- [ ] `config/_default/menus.<lang>.yaml` — etiketat e menysë u përkthyen, vlerat `pageRef` mbetën të pandryshuara
- [ ] `i18n/<lang>.toml` — të gjitha tekstet e ndërfaqes nga `i18n/en.toml` u përkthyen (përfshirë `contribute`)
- [ ] `content/<lang>/_index.md` — faqja kryesore u përkthye
- [ ] `content/<lang>/contribute.md` dhe `content/<lang>/translation.md` — u përkthyen
- [ ] Çdo `_index.md` i seksionit dhe çdo faqe fëmijë u përkthye (pasqyron strukturën e `content/en/`)
- [ ] Faqet `content/<lang>/tr_ism/` u përkthyen nga burimi turk (`content/tr/tr_ism/`), jo nga një përkthim tjetër
- [ ] `reviewed: true` u vendos vetëm pas një rishikimi njerëzor; për përkthimet me AI/të parishikuara mbetet `false`
- [ ] Ridrejtimi i gjuhës në rrënjë funksionon për gjuhën e re (shih "Zbulimi automatik i gjuhës")

Nëse puna e konfigurimit (`hugo.yaml`, `menus.<lang>.yaml` ose `i18n/<lang>.toml`) nuk bëhet, përkthimi nuk është i integruar plotësisht në faqe.

## Referenca e formatit të skedarit

Të gjithë skedarët e përmbajtjes janë Markdown me front matter YAML:

```markdown
---
title: "Titulli i përkthyer"   ← PËRKTHE këtë
weight: 1                    ← MBANE ashtu siç është
description: "Opsionale"      ← PËRKTHE nëse ekziston
reviewed: false              ← MBANE derisa një njeri ta kontrollojë faqen
---

Teksti i përkthyer këtu.

{{</* sections */>}}          ← MBANE ashtu siç është (mos e përkthe)
```

## Zbulimi automatik i gjuhës

Faqja në rrënjë (`/`) gjenerohet nga `layouts/alias.html`. Për faqen kryesore/rrënjë ajo:

- ndërton listën e gjuhëve të mbështetura nga sajtet e konfiguruara të Hugo (`hugo.Sites`);
- përdor `localStorage["preferred-lang"]` nëse është një gjuhë e mbështetur;
- përndryshe kontrollon gjuhët e shfletuesit (`navigator.languages` / `navigator.language`) dhe zgjedh kodin e parë të gjuhës bazë të mbështetur;
- kthehet te gjuha parazgjedhje e faqes;
- ruan gjuhën e zgjedhur në `localStorage` dhe ridrejton te `/<lang>/`.

Kur shtoni një gjuhë, sigurohuni që kodi i gjuhës në konfigurimin e Hugo përputhet me dosjen/kodin ku duhet të mbërrijnë përdoruesit (p.sh. `tr`, `en`, `de`, `fr`, `sq`, `ar`). Nëse futni variante rajonale ose alias, përditësoni `layouts/alias.html` në përputhje me rrethanat.

## Këshilla

- Përdorni burimin e vërtetë: turqisht për `tr_ism`, përndryshe anglisht përveç nëse tregohet ndryshe.
- Përkthimet e krijuara me AI fillojnë me `reviewed: false`, çka shfaq etiketën "ende e parishikuar". Vendoseni `true` vetëm pasi një njeri ta ketë kontrolluar faqen.
- Emrat e skedarëve dhe dosjeve nuk përkthehen kurrë — vetëm përmbajtja brenda tyre.
- Mund ta parashikoni punën tuaj lokalisht duke ekzekutuar `hugo server --environment development` dhe duke hapur `http://localhost:1313/<lang>/`.
- Nëse një faqe nuk është përkthyer ende, ajo thjesht nuk shfaqet në navigimin e asaj gjuhe. Nuk nevojiten skedarë vendosës (placeholder).
- Ndërruesi i gjuhës në krye lidhet gjithmonë me faqen kryesore të secilës gjuhë, kështu që vizitorët mund të ndërrojnë gjuhë edhe nëse një faqe e caktuar nuk është përkthyer ende.

Për mënyra të tjera për të kontribuar, shihni [Kontribuo]({{< relref "contribute.md" >}}).
