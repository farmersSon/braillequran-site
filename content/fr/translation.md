---
reviewed: false
title: "Guide du traducteur"
summary: "Comment traduire le site dans une nouvelle langue ou mettre à jour les traductions existantes."
---

Ce guide explique comment traduire le site dans une nouvelle langue ou mettre à jour les traductions existantes. Aucune compétence en programmation n'est requise — il suffit de modifier des fichiers texte Markdown (`.md`).

## Comment fonctionnent les traductions

Chaque langue possède son propre dossier sous `content/` :

```
content/
  en/          ← Anglais
  tr/          ← Turc
  de/          ← Allemand
  fr/          ← Français
  sq/          ← Albanais (Shqip)
  ar/          ← Arabe (العربية)
```

La structure des dossiers doit être identique dans chaque répertoire de langue. Hugo associe les pages entre les langues par leur chemin de fichier. Par exemple, voici toutes les traductions d'une même page :

```
content/en/onsoz/_index.md
content/tr/onsoz/_index.md
content/de/onsoz/_index.md
```

### Matériel source

- Utilisez la langue originale/source lorsqu'elle est disponible. Ne traduisez pas à partir d'une version déjà traduite lorsque la source existe.
- Certains contenus ont une source/origine précise. Par exemple, `tr_ism` désigne du matériel originaire du turc (`tr`) : les pages de `content/*/tr_ism/` doivent donc être traduites directement depuis `content/tr/tr_ism/`.
- Les fichiers de leçons/de données partagés peuvent aussi appartenir à une telle source (par exemple `data/tr_ism/`). Ne traduisez pas et ne dupliquez pas ces données par langue, sauf si les données source elles-mêmes changent ; les pages y font référence via des shortcodes `datatable`.
- Pour les pages générales du site sans origine particulière, utilisez l'anglais (`content/en/`) comme référence, sauf indication contraire d'un mainteneur.

## Traduire du contenu existant

### Étape 1 : Trouver le fichier source

Partez du fichier source, pas d'une traduction dérivée.

- Pour les pages `tr_ism`, utilisez le fichier turc sous `content/tr/tr_ism/` comme source.
- Pour les autres pages, utilisez le fichier anglais sous `content/en/` comme référence, sauf indication contraire.

Exemple — `content/en/onsoz/_index.md` :

```markdown
---
reviewed: false
draft: false
title: 'Preface'
summary: "The purpose of Ummu Mektum Academy: enabling the visually impaired to learn the Quran through Braille."
---

In the name of Allah...
```

### Étape 2 : Créer le fichier traduit

Copiez le fichier au même chemin dans votre répertoire de langue et traduisez le contenu :

```markdown
---
reviewed: false
draft: false
title: 'Préface'
summary: "L'objectif de l'Académie Ummu Mektum : permettre aux personnes malvoyantes d'apprendre le Coran en Braille."
---

Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux...
```

Règles :
- **Traduisez** les valeurs visibles par l'utilisateur dans le front matter, telles que `title`, `description` et `summary` (si présentes), ainsi que le texte principal à partir de la source.
- **Conservez** `weight`, `draft` et les autres champs non textuels tels quels.
- **Conservez** `reviewed` tel quel, sauf si une personne a relu la page traduite ; les traductions par IA/non relues doivent rester `reviewed: false`.
- **Conservez** exactement les shortcodes comme `{{</* sections */>}}` et `{{</* datatable ... */>}}` (ne les traduisez pas).
- **Ne renommez pas** le fichier — son nom doit être identique dans toutes les langues.
- Pour le contenu issu d'une source précise comme `tr_ism`, conservez les chemins/noms de données source partagés (par exemple `data/tr_ism/...`), sauf si les données source elles-mêmes changent.

### Étape 3 : Fichiers d'index de section

Les sections (dossiers) possèdent un fichier spécial `_index.md`. Ceux-ci doivent également être traduits. Exemple :

Anglais — `content/en/general_reading_notes/_index.md` :
```markdown
---
reviewed: false
title: 'Arabic Braille Reading Notes'
summary: "Quran Braille reading rules: direction, vowel writing and important notes."
---

## Reading Direction
...
```

Allemand — `content/de/general_reading_notes/_index.md` :
```markdown
---
reviewed: false
title: 'Arabische Braille-Lesehinweise'
summary: "Braille-Leseregeln für den Koran: Richtung, Vokalsetzung und wichtige Hinweise."
---

## Leserichtung
...
```

La ligne `{{</* sections */>}}` génère automatiquement la liste des pages enfants. Conservez-la toujours.

## Ajouter une nouvelle langue

Si votre langue n'est pas encore prise en charge, suivez ces étapes.

### 1. Ajouter la configuration de la langue

Ajoutez un bloc de langue à `config/_default/hugo.yaml` :

```yaml
languages:
  # ... langues existantes ...
  ar:
    label: العربية
    weight: 5
    title: "Ummu Mektum Academy"
    contentDir: content/ar
    languageDirection: rtl    # uniquement pour les langues RTL
    params:
      description: "تعلم قراءة القرآن الكريم بطريقة برايل"
```

Créez ensuite le fichier de menu correspondant `config/_default/menus.ar.yaml` (copiez un fichier existant tel que `menus.en.yaml` et traduisez les valeurs `name`). Laissez les valeurs `pageRef` inchangées. Cette étape est obligatoire : sans ce fichier, la navigation du site pour cette langue sera absente ou incomplète.

La redirection à la racine dans `layouts/alias.html` lit automatiquement les langues configurées dans Hugo ; aucun changement de code n'est généralement nécessaire. Vérifiez que la nouvelle langue apparaît dans la redirection racine générée.

### 2. Créer le fichier des chaînes d'interface

Créez `i18n/<lang>.toml` avec les traductions des chaînes d'interface. Copiez `i18n/en.toml` et traduisez chaque valeur `other`, par exemple :

```toml
[show_list]
other = "عرض كقائمة"
```

Le thème Ananke fournit déjà des traductions d'interface pour de nombreuses langues dans `themes/ananke/i18n/`. Votre fichier `i18n/<lang>.toml` ne doit contenir que les chaînes manquantes ou celles que vous souhaitez remplacer.

### 3. Créer le répertoire de contenu

Reproduisez la structure existante (utilisez `content/en/` comme référence structurelle) :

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

### 4. Traduire la page d'accueil

La page d'accueil est `content/<lang>/_index.md`. Suivez la structure de la page d'accueil source (pour ce projet : prière d'ouverture, introduction et liste des leçons) plutôt que d'inventer une nouvelle mise en page. Conservez les liens/chemins et les shortcodes intacts et traduisez le texte visible.

### 5. Traduire toutes les autres pages

Parcourez chaque fichier `.md` en traduisant le `title` et le texte principal, tout en conservant la structure des fichiers et les shortcodes.

## Liste de contrôle de traduction

Pour chaque langue, vérifiez :

- [ ] `config/_default/hugo.yaml` — bloc de langue ajouté (`label`, `weight`, `title`, `contentDir`, `params.description`, `languageDirection` si nécessaire)
- [ ] `config/_default/menus.<lang>.yaml` — libellés du menu traduits, valeurs `pageRef` inchangées
- [ ] `i18n/<lang>.toml` — toutes les chaînes d'interface de `i18n/en.toml` traduites (y compris `contribute`)
- [ ] `content/<lang>/_index.md` — page d'accueil traduite
- [ ] `content/<lang>/contribute.md` et `content/<lang>/translation.md` — traduits
- [ ] Chaque `_index.md` de section et chaque page feuille traduite (en reproduisant la structure de `content/en/`)
- [ ] Les pages de `content/<lang>/tr_ism/` traduites depuis la source turque (`content/tr/tr_ism/`), et non depuis une autre traduction
- [ ] `reviewed: true` défini uniquement après une relecture humaine ; conserver `false` pour les traductions par IA/non relues
- [ ] La redirection de langue à la racine fonctionne pour la nouvelle langue (voir « Détection automatique de la langue »)

Si le travail de configuration (`hugo.yaml`, `menus.<lang>.yaml` ou `i18n/<lang>.toml`) n'est pas effectué, la traduction n'est pas entièrement intégrée au site.

## Référence du format de fichier

Tous les fichiers de contenu sont en Markdown avec un front matter YAML :

```markdown
---
title: "Titre traduit"      ← À TRADUIRE
weight: 1                    ← À CONSERVER tel quel
description: "Optionnel"     ← À TRADUIRE si présent
reviewed: false              ← À CONSERVER jusqu'à une vérification humaine
---

Texte principal traduit ici.

{{</* sections */>}}          ← À CONSERVER tel quel (ne pas traduire)
```

## Détection automatique de la langue

La page racine (`/`) est générée depuis `layouts/alias.html`. Pour la page d'accueil/racine, elle :

- construit la liste des langues prises en charge à partir des sites Hugo configurés (`hugo.Sites`) ;
- utilise `localStorage["preferred-lang"]` si c'est une langue prise en charge ;
- sinon, vérifie les langues du navigateur (`navigator.languages` / `navigator.language`) et choisit le premier code de langue de base pris en charge ;
- retombe sur la langue par défaut du site ;
- enregistre la langue choisie dans `localStorage` et redirige vers `/<lang>/`.

Lors de l'ajout d'une langue, assurez-vous que le code de langue dans la configuration Hugo correspond au dossier/code vers lequel les utilisateurs doivent être redirigés (par ex. `tr`, `en`, `de`, `fr`, `sq`, `ar`). Si vous introduisez des variantes régionales ou des alias, mettez à jour `layouts/alias.html` en conséquence.

## Conseils

- Utilisez la vraie source : le turc pour `tr_ism`, sinon l'anglais sauf indication contraire.
- Les traductions générées par IA commencent avec `reviewed: false`, ce qui affiche le badge « non encore vérifié ». Ne passez à `true` qu'après vérification par une personne.
- Les noms de fichiers et de dossiers ne sont jamais traduits — seul le contenu des fichiers l'est.
- Vous pouvez prévisualiser votre travail localement avec `hugo server --environment development` puis en ouvrant `http://localhost:1313/<lang>/`.
- Si une page n'est pas encore traduite, elle n'apparaît simplement pas dans la navigation de cette langue. Inutile de créer des fichiers factices.
- Le sélecteur de langue dans l'en-tête renvoie toujours vers la page d'accueil de chaque langue, afin que les visiteurs puissent changer de langue même si une page précise n'est pas encore traduite.

Pour les autres façons de contribuer, voir [Contribuer]({{< relref "contribute.md" >}}).
