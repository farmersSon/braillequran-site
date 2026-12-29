---
reviewed: false
title: "Vodič za prevodioce"
summary: "Kako prevesti web stranicu na novi jezik ili ažurirati postojeće prevode."
---

Ovaj vodič objašnjava kako prevesti web stranicu na novi jezik ili ažurirati postojeće prevode. Nije potrebno poznavanje programiranja — potrebno je samo urediti Markdown (`.md`) tekstualne datoteke.

## Kako funkcionišu prevodi

Svaki jezik ima svoj folder unutar `content/`:

```
content/
  en/          ← English
  tr/          ← Türkçe
  de/          ← Deutsch
  fr/          ← Français
  sq/          ← Shqip
  ar/          ← العربية
  id/          ← Bahasa Indonesia
  ur/          ← اردو
  bs/          ← Bosanski
  es/          ← Español
  fa/          ← فارسی
```

Struktura foldera unutar svakog jezičkog direktorija mora biti identična. Hugo upoređuje stranice među jezicima prema njihovoj putanji datoteke. Na primjer, ovo su prevodi iste stranice:

```
content/en/onsoz/_index.md
content/tr/onsoz/_index.md
content/de/onsoz/_index.md
```

### Izvorni materijal

- Koristite izvorni/jezik izvora kada je dostupan. Ne prevodite s već prevedene verzije kada izvor postoji.
- Neke sadržaje imaju navedeni izvor/porijeklo. Na primjer, `tr_ism` označava materijal koji potječe iz turskog jezika (`tr`), pa se stranice `content/*/tr_ism/` trebaju prevoditi direktno s `content/tr/tr_ism/`.
- Dijeljene datoteke lekcija/podataka također mogu pripadati takvom izvoru (na primjer `data/tr_ism/`). Nemojte prevoditi ili duplicirati te podatke za svaki jezik osim ako se sam izvor podataka ne promijeni; stranice se na njih pozivaju putem `datatable` shortcodeova.
- Za opće stranice web stranice bez određenog porijekla, koristite engleski (`content/en/`) kao referencu, osim ako održavalac ne odredi drugi izvor.

## Prevođenje postojećeg sadržaja

### Korak 1: Pronađite izvornu datoteku

Počnite od izvorne datoteke, a ne od izvedenog prevoda.

- Za `tr_ism` stranice koristite tursku datoteku pod `content/tr/tr_ism/` kao izvor.
- Za druge stranice koristite englesku datoteku pod `content/en/` kao referencu, osim ako vam ne kažu drugačije.

Primjer — `content/en/onsoz/_index.md`:

```markdown
---
reviewed: false
draft: false
title: 'Preface'
summary: "The purpose of Ummu Mektum Academy: enabling the visually impaired to learn the Quran through Braille."
---

In the name of Allah...
```

### Korak 2: Kreirajte prevedenu datoteku

Kopirajte datoteku na istu putanju unutar svog jezičkog direktorija i prevedite sadržaj:

```markdown
---
reviewed: false
draft: false
title: 'Önsöz'
summary: "Ümmü Mektum Akademi'nin amacı: görme engellilerin Kur'an'ı Braille ile öğrenebilmesi."
---

Rahman ve Rahim olan Allah'ın adıyla...
```

Pravila:
- **Prevedite** vrijednosti front mattera vidljive korisniku kao što su `title`, `description` i `summary` (kada postoje), te prevedite tijelo teksta s izvora.
- **Zadržite** `weight`, `draft` i ostala netekstualna polja nepromijenjena.
- **Zadržite** `reviewed` onakvim kakav jest, osim ako je prevedenu stranicu pregledao čovjek; prevodi napravljeni umjetnom inteligencijom / neprovjereni trebaju ostati `reviewed: false`.
- **Zadržite** sve shortcodeove poput `{{</* sections */>}}` i `{{</* datatable ... */>}}` tačno onakvima kakvi jesu (nemojte ih prevoditi).
- **Nemojte** preimenovati datoteku — ime datoteke mora biti isto u svim jezicima.
- Za sadržaj s određenim izvorom poput `tr_ism`, zadržite putanje/nazive dijeljenih izvornih podataka onakvima kakvi jesu (na primjer `data/tr_ism/...`), osim ako se sam izvor podataka promijeni.

### Korak 3: Index datoteke sekcija

Sekcije (folderi) imaju posebnu datoteku `_index.md`. I one moraju biti prevedene. Primjer:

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

Red `{{</* sections */>}}` automatski generiše listu podstranica. Uvijek ga zadržite.

## Dodavanje novog jezika

Ako vaš jezik još nije podržan, slijedite ove korake.

### 1. Dodajte jezičku konfiguraciju

Dodajte blok jezika u `config/_default/hugo.yaml`:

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

Zatim kreirajte odgovarajuću datoteku menija `config/_default/menus.ar.yaml` (kopirajte postojeću kao što je `menus.en.yaml` i prevedite vrijednosti `name`). Zadržite `pageRef` vrijednosti nepromijenjenima. Ovo je obavezno; bez toga će navigacija stranice za taj jezik biti nedostajuća/nepotpunna.

Preusmjerenje s korijena u `layouts/alias.html` automatski čita jezičke postavke konfigurirane u Hugou, pa obično ne zahtijeva promjenu koda. Provjerite da se novi jezik pojavljuje u generiranom preusmjerenju korijena.

### 2. Kreirajte datoteku korisničkih stringova

Kreirajte `i18n/<lang>.toml` s prevodima korisničkih stringova. Kopirajte `i18n/en.toml` i prevedite svaku vrijednost `other`, npr.:

```toml
[show_list]
other = "عرض كقائمة"
```

Tema Ananke već dolazi s prevodima korisničkog sučelja za mnoge jezike u `themes/ananke/i18n/`. Vaša datoteka `i18n/<lang>.toml` treba sadržavati samo stringove koji nedostaju ili koje želite preglasiti.

### 3. Kreirajte direktorij sadržaja

Ogledajte postojeću strukturu (koristite `content/en/` kao strukturnu referencu):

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

### 4. Prevedite naslovnu stranicu

Naslovna stranica je `content/<lang>/_index.md`. Pratite strukturu izvorne naslovne stranice (za ovaj projekat to uključuje uvodnu molitvu, uvod i listu lekcija) umjesto osmišljavanja novog izgleda. Zadržite linkove/putanje i shortcodeove netaknutima i prevedite vidljivi tekst.

### 5. Prevedite sve ostale stranice

Prođite kroz svaku `.md` datoteku, prevodeći `title` i tijelo teksta, zadržavajući strukturu datoteke i shortcodeove netaknutima.

## Kontrolna lista za prevod

Za svaki jezik provjerite:

- [ ] `config/_default/hugo.yaml` — jezički blok dodan (`label`, `weight`, `title`, `contentDir`, `params.description`, `languageDirection` ako je potrebno)
- [ ] `config/_default/menus.<lang>.yaml` — nazivi menija prevedeni, `pageRef` vrijednosti nepromijenjene
- [ ] `i18n/<lang>.toml` — svi korisnički stringovi iz `i18n/en.toml` prevedeni (uključujući `contribute`)
- [ ] `content/<lang>/_index.md` — naslovna stranica prevedena
- [ ] `content/<lang>/contribute.md` i `content/<lang>/translation.md` — prevedeni
- [ ] Svaki index sekcije i pojedinačna stranica prevedeni (ogledajte strukturu `content/en/`)
- [ ] Stranice `content/<lang>/tr_ism/` prevedene s turskog izvora (`content/tr/tr_ism/`), a ne s nekog drugog prevoda
- [ ] `reviewed` postavljen na `true` tek nakon ljudskog pregleda; zadržite `false` za prevode napravljene umjetnom inteligencijom / neprovjerene prevode
- [ ] Preusmjerenje jezika u korijenu radi za novi jezik (pogledajte "Automatsko prepoznavanje jezika")

Ako konfiguracija (`hugo.yaml`, `menus.<lang>.yaml` ili `i18n/<lang>.toml`) nije urađena, prevod nije u potpunosti integriran u stranicu.

## Reference formata datoteka

Sve datoteke sadržaja su Markdown s YAML front matterom:

```markdown
---
title: "Prevedeni naslov"    ← OVO prevedite
weight: 1                    ← Ostavite kako jeste
description: "Neobavezno"    ← Prevedite ako postoji
reviewed: false              ← Ostavite kako jeste dok čovjek ne provjeri stranicu
---

Ovdje ide prevedeni tekst.

{{</* sections */>}}          ← Ostavite kako jeste (ne prevodite)
```

## Automatsko prepoznavanje jezika

Stranica u korijenu (`/`) generira se iz `layouts/alias.html`. Za naslovnu/korijensku stranicu ono:

- Gradi listu podržanih jezika iz konfiguriranih Hugo stranica (`hugo.Sites`).
- Koristi `localStorage["preferred-lang"]` ako je riječ o podržanom jeziku.
- U suprotnom provjerava jezike preglednika (`navigator.languages` / `navigator.language`) i bira prvi podržani kod osnovnog jezika.
- Ako ne uspije, vraća se na zadani jezik stranice.
- Pohranjuje odabrani jezik u `localStorage` i preusmjerava na `/<lang>/`.

Kada dodajete jezik, provjerite da li kod jezika u Hugo konfiguraciji odgovara folderu/kodu na koji korisnici trebaju doći (npr. tr, en, de, fr, sq, ar, id, ur, bs, es, fa). Ako uvedete regionalne varijante ili pseudonime, u skladu s tim ažurirajte `layouts/alias.html`.

## Savjeti

- Koristite pravi izvor istine: turski za `tr_ism`, inače engleski osim ako je drugačije određeno.
- Prevodi napravljeni umjetnom inteligencijom počinju s `reviewed: false`, što prikazuje značku "još nije pregledano". Postavite je na `true` tek nakon što je čovjek provjerio stranicu.
- Imena datoteka i foldera se nikada ne prevode — samo sadržaj unutar datoteka.
- Možete pregledati svoj rad lokalno pokretanjem `hugo server --environment development` i otvaranjem `http://localhost:1313/<lang>/`.
- Ako stranica još nije prevedena, ona se jednostavno neće pojaviti u navigaciji tog jezika. Nema potrebe za datotekama čuvaricama (placeholderima).
- Prekidač jezika u zaglavlju uvijek vodi na naslovnu stranicu svakog jezika, pa posjetitelji mogu mijenjati jezik čak i ako određena stranica još nije prevedena.

Za druge načine pomoći, pogledajte [Doprinesi]({{< relref "contribute.md" >}}).
