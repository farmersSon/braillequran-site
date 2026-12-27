---
reviewed: false
title: "Çevirmen Kılavuzu"
summary: "Web sitesini yeni bir dile nasıl çevireceğiniz veya mevcut çevirileri nasıl güncelleyeceğiniz."
---

Bu kılavuz, web sitesini yeni bir dile çevirmeyi veya mevcut çevirileri güncellemeyi açıklar. Programlama bilgisi gerekmez — yalnızca Markdown (`.md`) metin dosyalarını düzenlemeniz yeterlidir.

## Çeviriler Nasıl Çalışır

Her dilin `content/` altında kendi klasörü vardır:

```
content/
  en/          ← İngilizce
  tr/          ← Türkçe
  de/          ← Almanca
  fr/          ← Fransızca
  sq/          ← Arnavutça (Shqip)
  ar/          ← Arapça (العربية)
```

Her dil klasörünün içindeki klasör yapısı birebir aynı olmalıdır. Hugo, diller arasındaki sayfaları dosya yollarına göre eşleştirir. Örneğin şunlar aynı sayfanın çevirileridir:

```
content/en/onsoz/_index.md
content/tr/onsoz/_index.md
content/de/onsoz/_index.md
```

### Kaynak materyal

- Kaynak/orijinal dil mevcutsa onu kullanın. Kaynak varken önceden çevrilmiş bir sürümden çevirmeyin.
- Bazı içeriklerin belirtilmiş bir kaynağı/kökeni vardır. Örneğin `tr_ism`, Türkçeden (`tr`) kaynaklanan materyali belirtir; bu nedenle `content/*/tr_ism/` sayfaları doğrudan `content/tr/tr_ism/` kaynağından çevrilmelidir.
- Ortak ders/veri dosyaları da böyle bir kaynağa ait olabilir (örneğin `data/tr_ism/`). Kaynak verinin kendisi değişmedikçe bu verileri dil bazında çevirmeyin veya çoğaltmayın; sayfalar bunlara `datatable` kısa kodlarıyla başvurur.
- Belirli bir kökeni olmayan genel site sayfalarında, bir bakımcı başka bir kaynak belirtmedikçe referans olarak İngilizceyi (`content/en/`) kullanın.

## Mevcut İçeriği Çevirmek

### Adım 1: Kaynak dosyayı bulun

Türetilmiş bir çeviriden değil, kaynak dosyadan başlayın.

- `tr_ism` sayfaları için kaynak olarak `content/tr/tr_ism/` altındaki Türkçe dosyayı kullanın.
- Diğer sayfalar için, aksi söylenmedikçe `content/en/` altındaki İngilizce dosyayı referans alın.

Örnek — `content/en/onsoz/_index.md`:

```markdown
---
reviewed: false
draft: false
title: 'Preface'
summary: "The purpose of Ummu Mektum Academy: enabling the visually impaired to learn the Quran through Braille."
---

In the name of Allah...
```

### Adım 2: Çevrilmiş dosyayı oluşturun

Dosyayı kendi dil klasörünüzde aynı yola kopyalayın ve içeriği çevirin:

```markdown
---
reviewed: false
draft: false
title: 'Önsöz'
summary: "Ümmü Mektum Akademi'nin amacı: görme engellilerin Kur'an'ı Braille ile öğrenebilmesi."
---

Rahman ve Rahim olan Allah'ın adıyla...
```

Kurallar:
- Kullanıcıya görünen `title`, `description` ve `summary` (varsa) gibi ön bilgi (front matter) değerlerini ve kaynaktaki gövde metnini **çevirin**.
- `weight`, `draft` ve diğer metin olmayan alanları **olduğu gibi bırakın**.
- Bir insan çevrilmiş sayfayı incelemedikçe `reviewed` değerini **değiştirmeyin**; yapay zekâ/incelenmemiş çeviriler `reviewed: false` olmalıdır.
- `{{</* sections */>}}` ve `{{</* datatable ... */>}}` gibi kısa kodları **birebir koruyun** (çevirmeyin).
- Dosya adını **değiştirmeyin** — dosya adı diller arasında aynı olmalıdır.
- `tr_ism` gibi kaynak kökenli içeriklerde, kaynak verinin kendisi değişmedikçe ortak kaynak veri yollarını/adlarını (örneğin `data/tr_ism/...`) olduğu gibi bırakın.

### Adım 3: Bölüm dizin dosyaları

Bölümlerin (klasörlerin) özel bir `_index.md` dosyası vardır. Bunlar da çevrilmelidir. Örnek:

İngilizce — `content/en/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabic Braille Reading Notes'
summary: "Quran Braille reading rules: direction, vowel writing and important notes."
---

## Reading Direction
...
```

Almanca — `content/de/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabische Braille-Lesehinweise'
summary: "Braille-Leseregeln für den Koran: Richtung, Vokalsetzung und wichtige Hinweise."
---

## Leserichtung
...
```

`{{</* sections */>}}` satırı alt sayfaların listesini otomatik oluşturur. Her zaman koruyun.

## Yeni Dil Eklemek

Diliniz henüz desteklenmiyorsa şu adımları izleyin.

### 1. Dil yapılandırmasını ekleyin

`config/_default/hugo.yaml` dosyasına bir dil bloğu ekleyin:

```yaml
languages:
  # ... mevcut diller ...
  ar:
    label: العربية
    weight: 5
    title: "Ummu Mektum Academy"
    contentDir: content/ar
    languageDirection: rtl    # yalnızca sağdan sola (RTL) diller için
    params:
      description: "تعلم قراءة القرآن الكريم بطريقة برايل"
```

Ardından eşleşen menü dosyasını `config/_default/menus.ar.yaml` olarak oluşturun (`menus.en.yaml` gibi mevcut bir dosyayı kopyalayıp `name` değerlerini çevirin). `pageRef` değerlerini değiştirmeyin. Bu adım zorunludur; yapılmazsa o dilin gezinme menüsü eksik veya tamamen yok olur.

`layouts/alias.html` içindeki kök yönlendirme, yapılandırılmış Hugo dillerini otomatik okur; genellikle kod değişikliği gerekmez. Yeni dilin oluşturulan kök yönlendirmede yer aldığını doğrulayın.

### 2. Arayüz metinleri dosyasını oluşturun

Arayüz metinleri çevirileriyle `i18n/<lang>.toml` dosyasını oluşturun. `i18n/en.toml` dosyasını kopyalayıp her `other` değerini çevirin, örneğin:

```toml
[show_list]
other = "عرض كقائمة"
```

Ananke teması `themes/ananke/i18n/` altında birçok dil için arayüz çevirileriyle birlikte gelir. `i18n/<lang>.toml` dosyanız yalnızca eksik olan veya geçersiz kılmak istediğiniz dizeleri içermelidir.

### 3. İçerik klasörünü oluşturun

Mevcut yapıyı yansıtın (yapısal referans olarak `content/en/` kullanın):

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

### 4. Ana sayfayı çevirin

Ana sayfa `content/<lang>/_index.md` dosyasıdır. Yeni bir düzen icat etmek yerine kaynak ana sayfanın yapısını izleyin (bu projede açılış duası, giriş ve ders listesi içerir). Bağlantıları/yolları ve kısa kodları olduğu gibi bırakın, yalnızca görünen metni çevirin.

### 5. Diğer tüm sayfaları çevirin

Her `.md` dosyasını tek tek ele alın; dosya yapısını ve kısa kodları koruyarak `title` ve gövde metnini çevirin.

## Çeviri Kontrol Listesi

Her dil için şunları doğrulayın:

- [ ] `config/_default/hugo.yaml` — dil bloğu eklendi (`label`, `weight`, `title`, `contentDir`, `params.description`, gerekirse `languageDirection`)
- [ ] `config/_default/menus.<lang>.yaml` — menü etiketleri çevrildi, `pageRef` değerleri değiştirilmedi
- [ ] `i18n/<lang>.toml` — `i18n/en.toml` içindeki tüm arayüz metinleri çevrildi (`contribute` dahil)
- [ ] `content/<lang>/_index.md` — ana sayfa çevrildi
- [ ] `content/<lang>/contribute.md` ve `content/<lang>/translation.md` — çevrildi
- [ ] Her bölüm `_index.md` ve yaprak sayfa çevrildi (`content/en/` yapısını yansıtır)
- [ ] `content/<lang>/tr_ism/` sayfaları başka bir çeviriden değil, Türkçe kaynaktan (`content/tr/tr_ism/`) çevrildi
- [ ] `reviewed: true` yalnızca insan incelemesinden sonra ayarlandı; yapay zekâ/incelenmemiş çevirilerde `false` bırakıldı
- [ ] Kök dil yönlendirmesi yeni dil için çalışıyor (bkz. "Dil Otomatik Algılama")

Yapılandırma işleri (`hugo.yaml`, `menus.<lang>.yaml` veya `i18n/<lang>.toml`) yapılmazsa çeviri siteye tam olarak entegre olmaz.

## Dosya Biçimi Referansı

Tüm içerik dosyaları YAML ön bilgili Markdown dosyalarıdır:

```markdown
---
title: "Çevrilmiş Başlık"    ← BUNU çevirin
weight: 1                    ← Olduğu gibi bırakın
description: "İsteğe bağlı"  ← Varsa çevirin
reviewed: false              ← Bir insan sayfayı kontrol edene kadar olduğu gibi bırakın
---

Çevrilmiş gövde metni buraya.

{{</* sections */>}}          ← Olduğu gibi bırakın (çevirmeyin)
```

## Dil Otomatik Algılama

Kök sayfa (`/`) `layouts/alias.html` dosyasından oluşturulur. Ana/kök sayfa için:

- Desteklenen dil listesini yapılandırılmış Hugo sitelerinden (`hugo.Sites`) oluşturur.
- Desteklenen bir dil ise `localStorage["preferred-lang"]` değerini kullanır.
- Aksi hâlde tarayıcı dillerini (`navigator.languages` / `navigator.language`) kontrol eder ve desteklenen ilk temel dil kodunu seçer.
- Site'nin varsayılan diline geri döner.
- Seçilen dili `localStorage` içine kaydeder ve `/<lang>/` adresine yönlendirir.

Yeni bir dil eklerken Hugo yapılandırmasındaki dil kodunun, kullanıcıların yönlendirileceği klasör/kod ile eşleştiğinden emin olun (ör. `tr`, `en`, `de`, `fr`, `sq`, `ar`). Bölgesel varyantlar veya takma adlar eklerseniz `layouts/alias.html` dosyasını buna göre güncelleyin.

## İpuçları

- Gerçek kaynağı kullanın: `tr_ism` için Türkçe, aksi belirtilmedikçe diğerleri için İngilizce.
- Yapay zekâ ile oluşturulan çeviriler `reviewed: false` ile başlar; bu durum "henüz incelenmedi" etiketini gösterir. Yalnızca bir insan sayfayı kontrol ettikten sonra `true` yapın.
- Dosya ve klasör adları hiçbir zaman çevrilmez — yalnızca dosyaların içindeki içerik çevrilir.
- Çalışmanızı yerel olarak `hugo server --environment development` komutuyla çalıştırıp `http://localhost:1313/<lang>/` adresine giderek önizleyebilirsiniz.
- Bir sayfa henüz çevrilmediyse o dilin gezinmesinde görünmez; yer tutucu dosya oluşturmaya gerek yoktur.
- Üstteki dil değiştirici her zaman her dilin ana sayfasına bağlanır, böylece belirli bir sayfa çevrilmemiş olsa bile ziyaretçiler dil değiştirebilir.

Diğer katkı yolları için bkz. [Katkıda Bulun]({{< relref "contribute.md" >}}).
