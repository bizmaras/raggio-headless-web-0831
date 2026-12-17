---
name: sovrano-brand
description: Sovrano Kitchen sitesinde kod, tasarım veya içerik değişikliği yaparken marka, iletişim bilgisi ve tasarım kurallarını uygula. Renk, metin, SEO, logo ve sipariş akışı işlerinde kullan.
---

# Sovrano Kitchen proje kuralları

## Öncelik kuralı
Başka bir skill (apple-design, brand-identity, design-taste-frontend, animate vb.) bu dosyadaki palet, logo, ad, telefon, saat veya yorum kurallarıyla çelişirse BU DOSYA geçerlidir.

## İşletme
- Ad: Sovrano Kitchen. Eski adı Philly Style Express Pizza. Footer'da "Formerly Philly Style Express Pizza" ifadesi ve şemada alternateName olarak kalır. "Raggio" yalnızca eski proje adıdır, sitede hiçbir yerde kullanılmaz.
- Adres: 681 E Chestnut Hill Rd, Newark, DE 19713
- Telefonlar: (302) 775-7777 (tel:+13027757777) ve (302) 369-0553 (catering bölümü ve şemada contactPoint olarak). Ana telefon hangisi: DOĞRULANMADI. Kullanıcı netleştirene kadar iki numarayı da kesin 'ana' diye yazma.
- Durum: Dükkân henüz AÇILMADI. Site yalnızca Vercel Preview'da, canlıya alınmaz. Çalışma saatleri ve açılış tarihi DOĞRULANMADI; '24/7', 'açık' veya belirli bir saat yazma. Eski site (raggiogourmetpizza.com) farklı saat ve telefon gösteriyor, bunlar yeni marka için geçerli sayılmaz.
- Alan adı: https://sovranokitchen.com (www yok, kanonik bu).
- Dil: EN ve ES. Her görünür metin iki dilde yazılır.
- Menü: pizza, kahvaltı, Latin yemekleri (pupusas, empanadas), cheesesteak, catering vb. Menüde olmayan şey yazma.

## Açılış öncesi mod
- IS_LAUNCHED (NEXT_PUBLIC_IS_LAUNCHED) false iken: noindex, robots Disallow, boş sitemap, JSON-LD yok, ürün kartlarında sipariş butonu yok, yalnızca Header/Hero/StickyMobileBar'da 'Coming soon / Muy pronto'. Sipariş linkleri yalnızca getOrderUrl() ile üretilir; FoodTec/eski siteye link yok. Duyuru metni: 'Soft opening coming soon. Newark, DE.'

## Sipariş
- Sipariş Toast üzerinden alınır. Sepet/checkout kullanılmaz. CartDrawer.tsx ve useCartStore.ts'e dokunma.
- Toast URL NEXT_PUBLIC_TOAST_ORDER_URL ortam değişkeninden okunur. getOrderUrl() null ise sipariş butonları kartlarda gösterilmez; yalnızca Header, Hero ve StickyMobileBar'da devre dışı 'Coming soon / Muy pronto' görünür.

## Yorumlar
- Yorumlar sıfırdan başlar. Eski Raggio / Philly Style Express yorumları ve 4.2 puanı kullanılmaz. Sahte veya doğrulanamayan puan ve yorum yok. aggregateRating ve review şema alanları yok. Yorum karşılığında indirim, bedava ürün veya başka ödül vaat eden metin yok (Google politikası). Yalnızca NEXT_PUBLIC_GOOGLE_REVIEW_URL doluysa 'Google'da deneyimini paylaş' çağrısı.

## Tasarım
- Palet: krem #F9F6EA, bej-krem #F1E9D6, bej #DCC3A4, ana CTA/buton domates kırmızısı #B8321F (hover #9A2817, beyaz yazı #FFFFFF, focus ring altın #FCB815), koyu bölüm ve footer #16170B (üzerinde krem #F9F6EA yazı).
- Turuncu #F26622 ve altın #FCB815 yalnızca rozet, ince şerit ve promosyon kartı vurgusunda kullanılır; tam genişlik büyük bloklarda kullanılmaz.
- Zeytin #3A3B1C artık ana blok rengi değildir. Koyu kahverengi (#442515, #1e1b17) kullanılmaz.
- Header ve kartlar krem, koyu bölüm ve footer #16170B zeminlidir. Footer'da logo krem rozet içinde durur (koyu zeminde doğrudan kullanılmaz).
- Renkler globals.css içinde merkezi tanımlıdır, bileşenlerde sabit hex kullanma.
- Her metin-zemin çifti WCAG AA (4.5:1) olmalı. Domates kırmızısı üzerinde beyaz (#FFFFFF), turuncu/altın üzerinde koyu (#16170B) yazı kullan.

## SEO
- Tek Restaurant JSON-LD şeması. Şemadaki bilgi görünür içerikle birebir aynı olmalı.
- Ad, adres, telefon ve saat sitede, şemada ve robotta tutarlı olmalı.
- llms.txt Google Search'te kullanılmaz, ama zararsız. Önemli olan Google Business Profile, yorumlar ve doğru bilgi.

## Çalışma kuralları
- Dosya silme, logo/görsel değiştirme yapma, önceden sormadan.
- Her değişiklikten sonra npx tsc --noEmit ve npm run build çalıştır.
- Değişen dosyaları ve emin olmadığın şeyleri raporla. Bilgi uydurma.
