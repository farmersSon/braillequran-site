---
reviewed: false
title: "Guía del traductor"
summary: "Cómo traducir el sitio web a un nuevo idioma o actualizar traducciones existentes."
---

Esta guía explica cómo traducir el sitio web a un nuevo idioma o actualizar traducciones existentes. No se requieren conocimientos de programación: solo es necesario editar archivos de texto Markdown (`.md`).

## Cómo funcionan las traducciones

Cada idioma tiene su propia carpeta bajo `content/`:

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

La estructura de carpetas dentro de cada directorio de idioma debe ser idéntica. Hugo relaciona las páginas entre idiomas según su ruta de archivo. Por ejemplo, todas estas son traducciones de la misma página:

```
content/en/onsoz/_index.md
content/tr/onsoz/_index.md
content/de/onsoz/_index.md
```

### Material de origen

- Usa el idioma original/de origen cuando esté disponible. No traduzcas a partir de una versión ya traducida cuando exista el original.
- Algunos contenidos tienen un origen designado. Por ejemplo, `tr_ism` denota material procedente del turco (`tr`), por lo que las páginas de `content/*/tr_ism/` deben traducirse directamente desde `content/tr/tr_ism/`.
- Los archivos compartidos de lecciones/datos también pueden pertenecer a dicho origen (por ejemplo `data/tr_ism/`). No traduzcas ni dupliques esos datos por idioma salvo que cambien los datos de origen; las páginas los referencian mediante shortcodes `datatable`.
- Para las páginas generales del sitio sin un origen específico, usa el inglés (`content/en/`) como referencia salvo que un mantenedor indique otra fuente.

## Traducir contenidos existentes

### Paso 1: Encontrar el archivo de origen

Parte del archivo de origen, no de una traducción derivada.

- Para las páginas de `tr_ism`, usa el archivo turco bajo `content/tr/tr_ism/` como fuente.
- Para las demás páginas, usa el archivo inglés bajo `content/en/` como referencia salvo que se indique lo contrario.

Ejemplo — `content/en/onsoz/_index.md`:

```markdown
---
reviewed: false
draft: false
title: 'Preface'
summary: "The purpose of Ummu Mektum Academy: enabling the visually impaired to learn the Quran through Braille."
---

In the name of Allah...
```

### Paso 2: Crear el archivo traducido

Copia el archivo a la misma ruta dentro de tu directorio de idioma y traduce el contenido:

```markdown
---
reviewed: false
draft: false
title: 'Önsöz'
summary: "Ümmü Mektum Akademi'nin amacı: görme engellilerin Kur'an'ı Braille ile öğrenebilmesi."
---

Rahman ve Rahim olan Allah'ın adıyla...
```

Normas:
- **Traduce** los valores visibles del front matter como `title`, `description` y `summary` (cuando estén presentes), y traduce el texto del cuerpo a partir de la fuente.
- **Conserva** `weight`, `draft` y los demás campos no textuales sin cambios.
- **Conserva** `reviewed` tal cual salvo que una persona haya revisado la página traducida; las traducciones generadas por IA o sin revisar deben permanecer con `reviewed: false`.
- **Conserva** los shortcodes como `{{</* sections */>}}` y `{{</* datatable ... */>}}` exactamente como están (no los traduzcas).
- **No renombres** el archivo: el nombre debe coincidir en todos los idiomas.
- Para contenidos con un origen definido como `tr_ism`, conserva las rutas y nombres de los datos compartidos de origen (por ejemplo `data/tr_ism/...`) salvo que los datos de origen cambien.

### Paso 3: Archivos de índice de sección

Las secciones (carpetas) tienen un archivo especial `_index.md`. Estos también deben traducirse. Ejemplo:

Inglés — `content/en/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabic Braille Reading Notes'
summary: "Quran Braille reading rules: direction, vowel writing and important notes."
---

## Reading Direction
...
```

Alemán — `content/de/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabische Braille-Lesehinweise'
summary: "Braille-Leseregeln für den Koran: Richtung, Vokalsetzung und wichtige Hinweise."
---

## Leserichtung
...
```

La línea `{{</* sections */>}}` genera automáticamente una lista de las páginas hijas. Consérvala siempre.

## Añadir un nuevo idioma

Si tu idioma aún no está admitido, sigue estos pasos.

### 1. Añadir la configuración del idioma

Añade un bloque de idioma a `config/_default/hugo.yaml`:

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

A continuación, crea el archivo de menú correspondiente `config/_default/menus.ar.yaml` (copia uno existente como `menus.en.yaml` y traduce los valores de `name`). Conserva los valores de `pageRef` sin cambios. Esto es obligatorio; sin él, la navegación del sitio para ese idioma estará ausente o incompleta.

La redirección raíz en `layouts/alias.html` lee automáticamente los idiomas configurados de Hugo, por lo que normalmente no requiere cambios de código. Comprueba que el nuevo idioma aparezca en la redirección raíz generada.

### 2. Crear el archivo de cadenas de la interfaz

Crea `i18n/<lang>.toml` con las traducciones de las cadenas de la interfaz. Copia `i18n/en.toml` y traduce cada valor de `other`, por ejemplo:

```toml
[show_list]
other = "عرض كقائمة"
```

El tema Ananke ya incluye traducciones de la interfaz para muchos idiomas en `themes/ananke/i18n/`. Tu archivo `i18n/<lang>.toml` solo necesita contener las cadenas que falten o que quieras sobrescribir.

### 3. Crear el directorio de contenidos

Reproduce la estructura existente (usa `content/en/` como referencia estructural):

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

### 4. Traducir la página de inicio

La página de inicio es `content/<lang>/_index.md`. Sigue la estructura de la página de inicio de origen (en este proyecto incluye la oración inicial, la introducción y la lista de lecciones) en lugar de inventar una nueva disposición. Conserva intactos los enlaces, rutas y shortcodes, y traduce el texto visible.

### 5. Traducir todas las demás páginas

Recorre cada archivo `.md`, traduciendo el `title` y el texto del cuerpo mientras conservas la estructura de archivos y los shortcodes intactos.

## Lista de comprobación de la traducción

Para cada idioma, asegúrate de que:

- [ ] `config/_default/hugo.yaml` — bloque de idioma añadido (`label`, `weight`, `title`, `contentDir`, `params.description`, `languageDirection` si hace falta)
- [ ] `config/_default/menus.<lang>.yaml` — etiquetas del menú traducidas, valores de `pageRef` sin cambios
- [ ] `i18n/<lang>.toml` — todas las cadenas de la interfaz de `i18n/en.toml` traducidas (incluido `contribute`)
- [ ] `content/<lang>/_index.md` — página de inicio traducida
- [ ] `content/<lang>/contribute.md` y `content/<lang>/translation.md` — traducidos
- [ ] Cada `_index.md` de sección y cada página hoja traducidos (reproduciendo la estructura de `content/en/`)
- [ ] Las páginas de `content/<lang>/tr_ism/` traducidas desde la fuente turca (`content/tr/tr_ism/`), no desde otra traducción
- [ ] `reviewed: true` establecido solo tras una revisión humana; mantén `false` para traducciones generadas por IA o sin revisar
- [ ] La redirección de idioma raíz funciona para el nuevo idioma (véase "Detección automática de idioma")

Si no se ha realizado la configuración (`hugo.yaml`, `menus.<lang>.yaml` o `i18n/<lang>.toml`), la traducción no está plenamente integrada en el sitio.

## Referencia del formato de archivo

Todos los archivos de contenido son Markdown con front matter YAML:

```markdown
---
title: "Título traducido"    ← TRADUCE esto
weight: 1                    ← MANTÉN sin cambios
description: "Opcional"      ← TRADUCE si está presente
reviewed: false              ← MANTÉN sin cambios hasta que una persona revise la página
---

Aquí va el texto traducido.

{{</* sections */>}}          ← MANTÉN sin cambios (no lo traduzcas)
```

## Detección automática de idioma

La página raíz (`/`) se genera a partir de `layouts/alias.html`. Para la página de inicio/raíz:

- Construye la lista de idiomas admitidos a partir de los sitios configurados de Hugo (`hugo.Sites`).
- Usa `localStorage["preferred-lang"]` si es un idioma admitido.
- De lo contrario, comprueba los idiomas del navegador (`navigator.languages` / `navigator.language`) y elige el primer código base de idioma admitido.
- Recurre al idioma predeterminado del sitio.
- Guarda el idioma seleccionado en `localStorage` y redirige a `/<lang>/`.

Al añadir un idioma, asegúrate de que el código de idioma en la configuración de Hugo coincida con la carpeta/código al que deben llegar los usuarios (por ejemplo `tr`, `en`, `de`, `fr`, `sq`, `ar`, `id`, `ur`, `bs`, `es`, `fa`). Si introduces variantes regionales o alias, actualiza `layouts/alias.html` en consecuencia.

## Consejos

- Usa la fuente real de verdad: turco para `tr_ism` y, en los demás casos, inglés salvo que se indique lo contrario.
- Las traducciones generadas por IA comienzan con `reviewed: false`, lo que muestra la insignia de «aún no revisado». Establécelo en `true` solo después de que una persona haya comprobado la página.
- Los nombres de archivos y carpetas nunca se traducen: solo el contenido de los archivos.
- Puedes previsualizar tu trabajo localmente ejecutando `hugo server --environment development` y navegando a `http://localhost:1313/<lang>/`.
- Si una página aún no está traducida, sencillamente no aparecerá en la navegación de ese idioma. No hace falta crear archivos de marcador de posición.
- El selector de idioma de la cabecera siempre enlaza a la página de inicio de cada idioma, de modo que los visitantes pueden cambiar de idioma incluso si una página concreta aún no está traducida.

Para otras formas de ayudar, consulta [Contribuir]({{< relref "contribute.md" >}}).
