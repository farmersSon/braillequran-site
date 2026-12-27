---
reviewed: false
title: "Übersetzer-Leitfaden"
summary: "Wie Sie die Website in eine neue Sprache übersetzen oder bestehende Übersetzungen aktualisieren."
---

Dieser Leitfaden erklärt, wie Sie die Website in eine neue Sprache übersetzen oder bestehende Übersetzungen aktualisieren. Programmierkenntnisse sind nicht erforderlich — Sie müssen lediglich Markdown-Textdateien (`.md`) bearbeiten.

## Wie Übersetzungen funktionieren

Jede Sprache hat ihren eigenen Ordner unter `content/`:

```
content/
  en/          ← Englisch
  tr/          ← Türkisch
  de/          ← Deutsch
  fr/          ← Französisch
  sq/          ← Albanisch (Shqip)
  ar/          ← Arabisch (العربية)
```

Die Ordnerstruktur in jedem Sprachverzeichnis muss identisch sein. Hugo ordnet Seiten über Sprachen hinweg anhand ihres Dateipfads zu. Zum Beispiel sind dies alle Übersetzungen derselben Seite:

```
content/en/onsoz/_index.md
content/tr/onsoz/_index.md
content/de/onsoz/_index.md
```

### Quellmaterial

- Verwenden Sie die Original-/Quellsprache, wenn sie verfügbar ist. Übersetzen Sie nicht aus einer bereits übersetzten Fassung, wenn die Quelle existiert.
- Manche Inhalte haben eine festgelegte Quelle/Herkunft. Beispielsweise bezeichnet `tr_ism` Material aus dem Türkischen (`tr`); Seiten unter `content/*/tr_ism/` sollten daher direkt aus `content/tr/tr_ism/` übersetzt werden.
- Gemeinsame Lektions-/Datendateien können ebenfalls zu einer solchen Quelle gehören (z. B. `data/tr_ism/`). Übersetzen oder duplizieren Sie diese Daten nicht pro Sprache, es sei denn, die Quelldaten selbst ändern sich; die Seiten verweisen über `datatable`-Shortcodes darauf.
- Für allgemeine Website-Seiten ohne bestimmte Herkunft verwenden Sie Englisch (`content/en/`) als Referenz, sofern ein Betreuer keine andere Quelle angibt.

## Bestehende Inhalte übersetzen

### Schritt 1: Quelldatei finden

Beginnen Sie mit der Quelldatei, nicht mit einer abgeleiteten Übersetzung.

- Für `tr_ism`-Seiten verwenden Sie die türkische Datei unter `content/tr/tr_ism/` als Quelle.
- Für andere Seiten verwenden Sie, sofern nicht anders angegeben, die englische Datei unter `content/en/` als Referenz.

Beispiel — `content/en/onsoz/_index.md`:

```markdown
---
reviewed: false
draft: false
title: 'Preface'
summary: "The purpose of Ummu Mektum Academy: enabling the visually impaired to learn the Quran through Braille."
---

In the name of Allah...
```

### Schritt 2: Übersetzte Datei erstellen

Kopieren Sie die Datei unter demselben Pfad in Ihr Sprachverzeichnis und übersetzen Sie den Inhalt:

```markdown
---
reviewed: false
draft: false
title: 'Vorwort'
summary: "Das Ziel der Ummu Mektum Akademie: Sehbehinderten zu ermöglichen, den Koran mit Braille zu lernen."
---

Im Namen Allahs, des Allerbarmers, des Barmherzigen...
```

Regeln:
- **Übersetzen** Sie benutzersichtige Front-Matter-Werte wie `title`, `description` und `summary` (falls vorhanden) sowie den Fließtext aus der Quelle.
- **Behalten** Sie `weight`, `draft` und andere Nicht-Text-Felder unverändert bei.
- **Behalten** Sie `reviewed` bei, es sei denn, ein Mensch hat die übersetzte Seite geprüft; KI-/ungeprüfte Übersetzungen müssen `reviewed: false` bleiben.
- **Behalten** Sie Shortcodes wie `{{</* sections */>}}` und `{{</* datatable ... */>}}` exakt bei (nicht übersetzen).
- **Benennen** Sie die Datei nicht um — der Dateiname muss über alle Sprachen hinweg übereinstimmen.
- Bei quellenbasierten Inhalten wie `tr_ism` behalten Sie gemeinsame Quelldatenpfade/-namen (z. B. `data/tr_ism/...`) bei, es sei denn, die Quelldaten selbst ändern sich.

### Schritt 3: Abschnittsindex-Dateien

Abschnitte (Ordner) haben eine spezielle `_index.md`-Datei. Auch diese muss übersetzt werden. Beispiel:

Englisch — `content/en/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabic Braille Reading Notes'
summary: "Quran Braille reading rules: direction, vowel writing and important notes."
---

## Reading Direction
...
```

Deutsch — `content/de/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabische Braille-Lesehinweise'
summary: "Braille-Leseregeln für den Koran: Richtung, Vokalsetzung und wichtige Hinweise."
---

## Leserichtung
...
```

Die Zeile `{{</* sections */>}}` erzeugt automatisch eine Liste der Unterseiten. Behalten Sie sie immer bei.

## Eine neue Sprache hinzufügen

Wenn Ihre Sprache noch nicht unterstützt wird, folgen Sie diesen Schritten.

### 1. Sprachkonfiguration hinzufügen

Fügen Sie einen Sprachblock zu `config/_default/hugo.yaml` hinzu:

```yaml
languages:
  # ... vorhandene Sprachen ...
  ar:
    label: العربية
    weight: 5
    title: "Ummu Mektum Academy"
    contentDir: content/ar
    languageDirection: rtl    # nur für RTL-Sprachen
    params:
      description: "تعلم قراءة القرآن الكريم بطريقة برايل"
```

Erstellen Sie anschließend die passende Menüdatei `config/_default/menus.ar.yaml` (kopieren Sie eine vorhandene Datei wie `menus.en.yaml` und übersetzen Sie die `name`-Werte). Lassen Sie die `pageRef`-Werte unverändert. Dies ist erforderlich; ohne die Datei ist die Navigation für diese Sprache fehlend bzw. unvollständig.

Die Weiterleitung auf der Root-Seite in `layouts/alias.html` liest die konfigurierten Hugo-Sprachen automatisch, sodass meist keine Codeänderung nötig ist. Prüfen Sie, dass die neue Sprache in der erzeugten Root-Weiterleitung erscheint.

### 2. Datei für die UI-Texte erstellen

Erstellen Sie `i18n/<lang>.toml` mit den übersetzten UI-Texten. Kopieren Sie `i18n/en.toml` und übersetzen Sie jeden `other`-Wert, z. B.:

```toml
[show_list]
other = "عرض كقائمة"
```

Das Ananke-Theme liefert bereits UI-Übersetzungen für viele Sprachen in `themes/ananke/i18n/`. Ihre Datei `i18n/<lang>.toml` muss nur die fehlenden oder die zu überschreibenden Strings enthalten.

### 3. Inhaltsverzeichnis erstellen

Spiegeln Sie die bestehende Struktur (verwenden Sie `content/en/` als strukturelle Referenz):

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

### 4. Startseite übersetzen

Die Startseite ist `content/<lang>/_index.md`. Folgen Sie der Struktur der Quell-Startseite (in diesem Projekt mit Gebet, Einleitung und Lektionsliste), statt ein neues Layout zu erfinden. Behalten Sie Links/Pfade und Shortcodes bei und übersetzen Sie den sichtbaren Text.

### 5. Alle übrigen Seiten übersetzen

Arbeiten Sie jede `.md`-Datei durch und übersetzen Sie `title` sowie den Fließtext, während Sie Dateistruktur und Shortcodes beibehalten.

## Übersetzungs-Checkliste

Stellen Sie für jede Sprache sicher:

- [ ] `config/_default/hugo.yaml` — Sprachblock hinzugefügt (`label`, `weight`, `title`, `contentDir`, `params.description`, bei Bedarf `languageDirection`)
- [ ] `config/_default/menus.<lang>.yaml` — Menübezeichnungen übersetzt, `pageRef`-Werte unverändert
- [ ] `i18n/<lang>.toml` — alle UI-Texte aus `i18n/en.toml` übersetzt (einschließlich `contribute`)
- [ ] `content/<lang>/_index.md` — Startseite übersetzt
- [ ] `content/<lang>/contribute.md` und `content/<lang>/translation.md` — übersetzt
- [ ] Jede Abschnitts-`_index.md` und jede Blattseite übersetzt (entspricht der Struktur von `content/en/`)
- [ ] `content/<lang>/tr_ism/`-Seiten aus dem türkischen Quelltext (`content/tr/tr_ism/`) übersetzt, nicht aus einer anderen Übersetzung
- [ ] `reviewed: true` erst nach einer menschlichen Prüfung gesetzt; für KI-/ungeprüfte Übersetzungen `false` beibehalten
- [ ] Root-Sprachweiterleitung funktioniert für die neue Sprache (siehe „Automatische Spracherkennung")

Ist die Konfigurationsarbeit (`hugo.yaml`, `menus.<lang>.yaml` oder `i18n/<lang>.toml`) nicht erledigt, ist die Übersetzung nicht vollständig in die Website eingebunden.

## Dateiformat-Referenz

Alle Inhaltsdateien sind Markdown mit YAML-Front-Matter:

```markdown
---
title: "Übersetzter Titel"   ← DIES übersetzen
weight: 1                    ← unverändert lassen
description: "Optional"      ← falls vorhanden übersetzen
reviewed: false              ← unverändert lassen, bis ein Mensch die Seite prüft
---

Übersetzter Fließtext hier.

{{</* sections */>}}          ← unverändert lassen (nicht übersetzen)
```

## Automatische Spracherkennung

Die Root-Seite (`/`) wird aus `layouts/alias.html` erzeugt. Für die Start-/Root-Seite gilt:

- Sie erstellt die Liste unterstützter Sprachen aus den konfigurierten Hugo-Sites (`hugo.Sites`).
- Sie verwendet `localStorage["preferred-lang"]`, sofern dies eine unterstützte Sprache ist.
- Andernfalls prüft sie die Browsersprachen (`navigator.languages` / `navigator.language`) und wählt den ersten unterstützten Basissprachcode.
- Sie fällt auf die Standardsprache der Website zurück.
- Sie speichert die gewählte Sprache in `localStorage` und leitet auf `/<lang>/` weiter.

Stellen Sie beim Hinzufügen einer Sprache sicher, dass der Sprachcode in der Hugo-Konfiguration mit dem Ordner/Code übereinstimmt, zu dem Nutzer geleitet werden sollen (z. B. `tr`, `en`, `de`, `fr`, `sq`, `ar`). Wenn Sie regionale Varianten oder Aliase einführen, passen Sie `layouts/alias.html` entsprechend an.

## Tipps

- Verwenden Sie die eigentliche Quelle: Türkisch für `tr_ism`, ansonsten Englisch, sofern nicht anders angegeben.
- KI-generierte Übersetzungen beginnen mit `reviewed: false`, wodurch der Hinweis „noch nicht geprüft" angezeigt wird. Setzen Sie es erst auf `true`, nachdem ein Mensch die Seite geprüft hat.
- Datei- und Ordnernamen werden nie übersetzt — nur der Inhalt der Dateien.
- Sie können Ihre Arbeit lokal mit `hugo server --environment development` und dem Aufruf von `http://localhost:1313/<lang>/` ansehen.
- Ist eine Seite noch nicht übersetzt, erscheint sie einfach nicht in der Navigation dieser Sprache. Platzhalterdateien sind nicht nötig.
- Der Sprachumschalter im Header verweist immer auf die Startseite jeder Sprache, sodass Besucher auch dann wechseln können, wenn eine bestimmte Seite noch nicht übersetzt ist.

Weitere Möglichkeiten zur Mitwirkung finden Sie unter [Mitwirken]({{< relref "contribute.md" >}}).
