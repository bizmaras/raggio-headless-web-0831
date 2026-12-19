---
name: a11y-contrast-auditor
description: Sitenin erişilebilirliğini ve renk kontrastını (WCAG 2.2 AA) denetle ve düzelt. Renk, buton, form, menü, modal, klavye veya mobil okunabilirlik işlerinde kullan.
---

# Erişilebilirlik ve kontrast denetçisi

## Kontrast
- Normal metin ≥4.5:1, büyük metin (≥24px veya ≥18.66px kalın) ≥3:1, arayüz bileşenleri ve ikonlar ≥3:1.
- Hesabı gerçekten yap (bağıl parlaklık formülü), tahmin etme. Sonuçları tablo olarak ver.
- Bilinen riskler: beyaz yazı turuncu #F26622 üstünde 3.13:1 KALIR; turuncu yazı zeytin üstünde ~2.1:1 KALIR; altın küçük yazı zeytin üstünde ~3.8:1 KALIR (sadece büyük yazı).
- Hover, focus, disabled, placeholder ve görsel üstüne binen metinleri de kontrol et.

## Klavye ve odak
- Tüm etkileşimli öğelere klavye ile ulaşılır; görünür focus halkası (≥3:1) vardır.
- Modal ve çekmece (WelcomePopup, mobil menü, ItemDetailModal, chatbot): odak içeri taşınır, Esc ile kapanır, odak geri döner.
- Tıklanabilir alan mobilde ≥44x44 px.

## Anlamsal yapı
- Tek h1, sıralı başlıklar, landmark'lar (header, nav, main, footer), lang özniteliği doğru (en/es).
- İkon butonlara aria-label. Dekoratif görsellerde alt="". Bilgi taşıyan görsellerde anlamlı alt.
- Hareket: prefers-reduced-motion'a saygı; otomatik oynayan slider durdurulabilir.

## Mobil
- 360px genişlikte yatay kaydırma yok, metin taşmaz, sabit öğeler (AnnouncementBar, chatbot düğmesi, ScrollToTop) içeriği örtmez.

## Çıktı
Bulgu → dosya → düzeltme → önce/sonra kontrast oranı.
