# SOVRANO Web Sitesi Tasarım Kuralları

Marka: SOVRANO — Gourmet Kitchen • Pizza • Breakfast • Pro Catering
Amaç: Sade, şık, hızlı ve sipariş/iletişime yönlendiren bir web sitesi.
Bu dosya, sitenin kodunu yazan kişi veya araç (Antigravity) için kesin kurallardır.

---

## 1. Logo Dosyaları ve Kullanımı

Tüm logolar `logos/` klasöründedir. Logolar yeniden çizilmez, renkleri değiştirilmez, gerilmez, döndürülmez.

| Dosya | İçerik | Nerede kullanılır |
|---|---|---|
| `logo-social-media.svg` | Amblem + SOVRANO yazısı + slogan (yeşil yazı) | Açık (krem) zeminli bölümler, footer, Hakkımızda |
| `logo-full-cream.svg` | Amblem + SOVRANO yazısı + slogan (krem yazı) | Koyu veya yeşil zeminli bölümler, hero üstü |
| `logo-icon-primary.svg` | Sadece amblem, renkli | Header (açık zemin), favicon kaynağı |
| `logo-icon-cream.svg` | Sadece amblem, krem halka + renkli alev | Koyu zeminli header, mobil menü |
| `logo-icon-olive.svg` | Tek renk yeşil amblem | Filigran, küçük süsleme gereken yerler |
| `logo-icon-black.svg` | Tek renk siyah amblem | Baskı, fatura, menü PDF |
| `logo-icon-cream-solid.svg` | Tek renk krem amblem | Fotoğraf üzerinde, koyu zeminde tek renk ihtiyacı |

Kurallar:
- Logonun her yanında, amblem genişliğinin en az %25'i kadar boş alan bırakılır.
- Header'da logo yüksekliği: masaüstünde 48px, mobilde 40px.
- Logo, kontrastı düşük bir fotoğrafın üzerine doğrudan konmaz; altına koyu bir katman eklenir.

---

## 2. Renk Paleti (Logodan alınmıştır)

| Rol | Ad | Hex | Kullanım |
|---|---|---|---|
| Ana zemin | Krem | `#F9F7EA` | Sayfa arka planı (%60) |
| Ana marka rengi | Zeytin Yeşili | `#5E6030` | Yalnızca başlıklar, linkler, çizgiler ve ikonlar (asla zemin olarak kullanılmaz) |
| Vurgu | Alev Turuncusu | `#F26622` | Sadece ana buton ve küçük vurgular (%10) |
| İkincil vurgu | Güneş Sarısı | `#FDB813` | Rozet, "Yeni", fiyat etiketi gibi çok küçük alanlar |
| Metin | Kömür | `#211F1F` | Gövde metni |
| Koyu yeşil (hover) | Derin Zeytin | `#4A4C25` | Yeşil butonların üzerine gelince |
| Çizgi / kenarlık | Açık Bej | `#E6E2CC` | Ayırıcılar, kart kenarları, form kutuları |
| Yumuşak yüzey | Bej | `#F1EEDB` | Kartlar, alternatif bölüm zemini |

### Ölçülmüş kontrast değerleri (WCAG)

| Kombinasyon | Oran | Sonuç |
|---|---|---|
| Kömür metin / Krem zemin | 15.2:1 | Her yerde kullanılabilir |
| Zeytin metin / Krem zemin | 6.1:1 | Başlık ve link için uygun |
| Krem metin / Zeytin zemin | 6.1:1 | Koyu bölümlerde uygun |
| Kömür metin / Turuncu buton | 5.2:1 | Ana buton için uygun |
| Beyaz metin / Turuncu buton | 3.1:1 | Yetersiz, kullanılmaz |
| Turuncu metin / Krem zemin | 2.9:1 | Yetersiz, turuncu metin olarak kullanılmaz |
| Kömür metin / Sarı zemin | 9.4:1 | Rozetler için uygun |

Renk kuralları:
1. Turuncu asla yazı rengi olarak kullanılmaz; sadece dolgu (buton, ikon, ince çizgi).
2. Turuncu butonun yazısı Kömür (`#211F1F`) renktir, beyaz değil.
3. Sarı geniş alanlarda kullanılmaz.
4. Saf beyaz (`#FFFFFF`) ve saf siyah (`#000000`) kullanılmaz.
5. Renkli canlılığı yemek fotoğrafları verir; arayüz sade kalır.
6. **Koyu zemin yok:** Tüm bölümler, kartlar, footer, modal ve çekmeceler açık zeminlidir (`#F9F7EA` ana zemin, `#F1EEDB` ayrım yüzeyleri, `#E6E2CC` kenarlık). Zeytin yeşili (`#5E6030`) yalnızca yazı, başlık, link, çizgi ve ikon rengidir; asla arka plan zemini olmaz. Krem renkli yazı kullanılmaz; gövde yazısı her yerde `#211F1F`'dir. Modal/çekmece arka perdesi en fazla `bg-text/40`, modalın kendisi kremdir. Footer logosu açık zeminli `/brand/logo-social-media.svg` olarak kullanılır.

---

## 3. Yazı Tipleri

- Başlıklar: **Oswald** (600) — logodaki dik, güçlü harf yapısına yakın, Google Fonts'ta ücretsiz.
- Gövde ve arayüz: **Montserrat** (400, 500, 600) — logodaki slogan yazısına yakın.
- SOVRANO kelimesi web fontuyla yazılmaz; her zaman logo dosyası kullanılır.
- Not: Logonun orijinal yazı tipi adı tasarımcıdan öğrenilirse başlıklarda o kullanılabilir.

| Seviye | Masaüstü | Mobil | Font / Kalınlık | Satır aralığı |
|---|---|---|---|---|
| Hero başlık | 60px | 40px | Oswald 600, BÜYÜK HARF, +0.02em | 1.1 |
| H1 | 48px | 34px | Oswald 600 | 1.15 |
| H2 | 38px | 28px | Oswald 600 | 1.2 |
| H3 | 26px | 22px | Montserrat 600 | 1.3 |
| Gövde | 17px | 16px | Montserrat 400 | 1.6 |
| Küçük metin | 14px | 14px | Montserrat 400 | 1.5 |
| Buton / etiket | 15px | 15px | Montserrat 600, BÜYÜK HARF, +0.06em | 1 |

Kurallar:
- Gövde metni 16px'in altına inmez.
- Paragraf genişliği en fazla 68 karakter (yaklaşık 680px).
- Gövde metni sola hizalı; ortalama sadece kısa başlıklarda.
- En fazla 2 font ailesi, toplam 4 kalınlık.

---

## 4. Yerleşim (Layout)

- İçerik en fazla 1200px genişlikte, ortada.
- Kenar boşluğu: mobil 20px, tablet 32px, masaüstü otomatik.
- Masaüstü 12 sütun, tablet 8, mobil 4.
- Her bölümde tek bir ana mesaj ve en fazla bir turuncu buton.
- Menü en fazla 5 öğe: Menü, Catering, Hakkımızda, İletişim + "Sipariş Ver" butonu.
- Header yapışkan (sticky), 72px yüksek, krem zemin, altında 1px Açık Bej çizgi.
- Slider/karusel, açılışta pop-up, otomatik sesli video yok.

### Önerilen ana sayfa sırası

1. **Hero:** Büyük yemek fotoğrafı + koyu katman, krem logo, tek cümle başlık, "Sipariş Ver" (turuncu) ve "Menüyü Gör" (çerçeveli) butonları.
2. **Dört hizmet kartı:** Gourmet Kitchen, Pizza, Breakfast, Pro Catering (masaüstünde 4 sütun, mobilde 1).
3. **Öne çıkan ürünler:** 3 ürün kartı, fotoğraf + ad + fiyat.
4. **Catering bölümü:** Zeytin yeşili zemin, krem yazı, teklif iste butonu.
5. **Hakkımızda kısa metni:** Tek sütun, ortalanmış.
6. **Adres, saatler, harita, telefon.**
7. **Footer:** Zeytin yeşili zemin, krem logo, sosyal medya ikonları.

---

## 5. Boşluk (Whitespace) Kuralları

Sadece şu değerler kullanılır (8px tabanlı):
`4, 8, 16, 24, 32, 48, 64, 96, 128` px

| Nerede | Değer |
|---|---|
| Bölümler arası dikey boşluk | Masaüstü 128px, tablet 96px, mobil 64px |
| Kart iç boşluğu | 24–32px |
| Kartlar arası boşluk | 24px |
| Başlık ile altındaki metin | 16px |
| Başlığın üstü | Altındaki boşluğun 2 katı |
| Ana butonun etrafı | En az 32px boş alan |

Kurallar:
- Birbiriyle ilgili öğeler yakın, ilgisiz öğeler uzak durur.
- Kalabalık görünen bir bölümde önce içerik azaltılır, yazı küçültülmez.
- Boş alanı ikon veya stok görselle doldurmak yasak.

---

## 6. Bileşenler

**Ana buton:** Turuncu `#F26622` zemin, Kömür yazı, 8px köşe, 14px × 28px iç boşluk, hover'da `#D9551A`.
**İkincil buton:** 2px Zeytin çerçeve, Zeytin yazı, şeffaf zemin; hover'da Zeytin zemin + Krem yazı.
**Kartlar:** Bej `#F1EEDB` zemin, 12px köşe, gölge yok veya çok hafif.
**Formlar:** Etiket kutunun üstünde, kutu 48px yüksek, 1px Açık Bej kenar, odaklanınca 2px Zeytin kenar.
**Fotoğraflar:** Gerçek SOVRANO ürün fotoğrafları, sıcak tonlu, aynı ışık stili. Hero 16:9, ürün kartı 4:3. WebP formatı, alt metin zorunlu.
**İkonlar:** Tek set (ör. Lucide), 2px çizgi kalınlığı, Zeytin renk.
**Animasyon:** Sadece yumuşak belirme (200–300ms). `prefers-reduced-motion` desteklenir.

---

## 7. Hazır CSS Değişkenleri

Fontlar `@import` ile değil, `next/font/google` ile yüklenir (projenin güvenlik politikası fonts.googleapis.com stil dosyasını engeller). Tailwind 4 kullanıldığı için değişkenler `globals.css` içinde `@theme` bloğuna da bağlanır.

```css
:root {
  --color-bg: #F9F7EA;
  --color-surface: #F1EEDB;
  --color-border: #E6E2CC;
  --color-text: #211F1F;
  --color-brand: #5E6030;
  --color-brand-hover: #4A4C25;
  --color-accent: #F26622;
  --color-accent-hover: #D9551A;
  --color-highlight: #FDB813;

  --font-heading: "Oswald", "Arial Narrow", sans-serif;
  --font-body: "Montserrat", system-ui, sans-serif;

  --space-1: 4px;  --space-2: 8px;  --space-3: 16px;
  --space-4: 24px; --space-5: 32px; --space-6: 48px;
  --space-7: 64px; --space-8: 96px; --space-9: 128px;

  --radius-button: 8px;
  --radius-card: 12px;
  --container: 1200px;
  --header-height: 72px;
}
```

---

## 8. Yayın Öncesi Kontrol Listesi

- [ ] Logolar `logos/` klasöründen, orijinal haliyle kullanıldı
- [ ] Turuncu hiçbir yerde yazı rengi değil
- [ ] Turuncu butonların yazısı koyu renk
- [ ] Her bölümde en fazla bir turuncu buton
- [ ] Gövde yazısı 16px veya üzeri
- [ ] Sadece listedeki boşluk değerleri kullanıldı
- [ ] Mobilde (375px genişlik) her şey düzgün görünüyor
- [ ] Tüm görsellerde alt metin var
- [ ] Telefon numarası tıklanınca arama açıyor
- [ ] Sayfa mobilde 3 saniyenin altında açılıyor
