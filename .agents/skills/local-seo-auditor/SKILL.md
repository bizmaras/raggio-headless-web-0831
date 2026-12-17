---
name: local-seo-auditor
description: Sovrano Kitchen sitesinin yerel SEO'sunu (Google yerel sıralama, Google Business Profile uyumu, metadata, sitemap, canonical, hreflang, JSON-LD) denetle ve düzelt. SEO, şema, sitemap, başlık veya "Google'da çıkmak" ile ilgili işlerde kullan.
---

# Yerel SEO denetçisi

Önce sovrano-brand'i oku. Google yerel sıralamayı alaka, mesafe ve öne çıkma belirler; en güçlü kod-dışı etken Google Business Profile ve yorumlardır. Kod tarafında yalnızca sinyalleri doğru ve tutarlı yapabilirsin; sıralama garantisi verme.

## Kontrol listesi
1. Metadata: her sayfa (ana, kategori, ürün, EN/ES) için benzersiz title (≤60 karakter) ve description (≤160), doğru canonical, hreflang (en, es, x-default), openGraph (url, gerçekten var olan görsel).
2. sitemap.ts: /en, /es, tüm kategori ve ürün sayfaları, alternates.languages. robots.ts: sitemap adresi https://sovranokitchen.com/sitemap.xml, /api/ disallow.
3. JSON-LD: sayfa başına TEK Restaurant şeması (@id, url, name, alternateName, telephone, address, geo, openingHoursSpecification 24/7, servesCuisine [Pizza, Italian, Breakfast, Latin American, Cheesesteaks], areaServed, priceRange, menu/hasMenu, sameAs, contactPoint). Şemadaki her bilgi sayfada görünür olmalı. Ürün sayfalarında fiyat görünür fiyatla birebir.
4. NAP tutarlılığı: ad, adres, telefon her yerde aynı (site, şema, footer, llms.txt, chatbot).
5. Başlık yapısı: sayfada tek H1, mantıklı H2/H3. Görsellerde anlamlı alt metni (yemek adı + Sovrano Kitchen, Newark DE).
6. İç linkleme: kategori ↔ ürün ↔ ana sayfa; kırık link yok.
7. Yerel içerik: Newark, DE, University of Delaware çevresi, 24/7, kahvaltı, Latin yemekleri, catering doğal biçimde geçsin. Anahtar kelime doldurma (keyword stuffing) yapma.
8. AI arama: Google llms.txt kullanmaz ve AI için özel şema gerektirmez; önemli olan doğru, güncel, taranabilir, gerçek deneyime dayalı içerik. llms.txt zararsızdır ama öncelik değildir.
9. Eski alan adı (raggiogourmetpizza.com) hiçbir yerde kalmasın.

## Kod dışı (raporda ayrıca listele, yapamazsın)
Google Business Profile (ad, kategoriler, menü, Toast linki, saatler), Apple Business Connect, Yelp, Bing Places, yorum toplama (teşvikli yorum yasak), yerel dizinler ve backlink, eski alan adından 301.

## Çıktı
Bulgu, öncelik (Yüksek/Orta/Düşük), düzeltilen dosya, doğrulama kanıtı.
