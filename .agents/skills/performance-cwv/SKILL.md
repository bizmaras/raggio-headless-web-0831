---
name: performance-cwv
description: Next.js sitesinin hız ve Core Web Vitals (LCP, CLS, INP) sorunlarını bul ve düzelt. Yavaşlık, görsel boyutu, bundle, mobil performans, hydration veya build çıktısı ile ilgili işlerde kullan.
---

# Performans ve Core Web Vitals

Hedefler (mobil): LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1.

## Bilinen risk
Ana sayfada ~171 ürün kartı birden DOM'a basılıyor (binlerce etkileşimli öğe). Bu mobilde INP ve TBT'yi bozar.

## Kontroller
1. LCP öğesi (hero görseli): next/image, priority, doğru sizes, modern format (WebP/AVIF). Gereksiz büyük PNG'leri raporla (silme).
2. Aşağıdaki bölümler: lazy loading, content-visibility veya sayfalama/"daha fazla göster" ile DOM boyutunu azalt.
3. Gereksiz client component: "use client" gerektirmeyen yerleri server component'e al. Büyük istemci kütüphanelerini dinamik import et (chatbot, popup zaten ssr:false).
4. Layout kayması: görsel ve video için width/height veya aspect-ratio; font yüklemede font-display: swap; üst duyuru çubuğu yüksekliği sabit.
5. Üçüncü taraf script'leri: gerçekten gerekli mi, defer/async mı.
6. Önbellek: statik sayfalar, görseller için uzun cache başlıkları.
7. Build çıktısını oku: sayfa başına JS boyutu, en ağır 5 route.

## Kural
Önce ölç, sonra değiştir. Görünüm veya davranışı bozma. Her optimizasyondan sonra build'i çalıştır; mümkünse önce/sonra rakamları ver. Ölçemediğini ölçtüm deme.
