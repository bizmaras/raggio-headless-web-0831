# Antigravity'ye Yapıştırılacak Talimat

Aşağıdaki çizginin altındaki her şeyi kopyalayıp Antigravity sohbetine yapıştırın.
Önce `sovrano-web-kit` klasörünü proje kök dizinine (package.json'ın yanına) koyun.

---

SOVRANO Kitchen sitesine (Next.js 16 + Tailwind 4 + next-intl) yeni marka tasarım sistemini uygula.
Kurallar `sovrano-web-kit/SOVRANO-TASARIM-KURALLARI.md` dosyasında. Önce o dosyayı ve `AGENTS.md`'yi oku.
Next.js 16'da API'ler değişti; kod yazmadan önce `node_modules/next/dist/docs/` içindeki ilgili rehbere bak.

## Kesin sınırlar

- Hiçbir işlevi silme: sepet, sipariş (Toast), catering hesaplayıcı, menü sayfaları, dil değiştirici, chatbot, API route'ları, Contentful, Datadog aynen çalışmaya devam etmeli.
- Sadece görünüm değişecek: renk, font, boşluk, buton/kart stili, logo.
- `.env*` dosyalarına, `src/app/api/` klasörüne, `src/lib/security.ts`'ye ve `next.config.ts` içindeki güvenlik başlıklarına dokunma.
- Metin içeriklerini (messages/en.json, messages/es.json) değiştirme.
- Kurallarla çelişen bileşenler var (heroslider, welcomepopup, announcementbar, statscounter). Bunları SİLME; sadece yeni renk ve fontlara uyarla, sonra bana bu bileşenler için öneri listesi ver. Kaldırma kararını ben vereceğim.

## Adımlar (her adımdan sonra dur ve bana özet ver)

1. **Logolar:** `sovrano-web-kit/logos/` içindeki SVG'leri `public/brand/` klasörüne kopyala. Dosyaları değiştirme. Header'da açık zeminde `logo-icon-primary.svg`, koyu zeminde `logo-icon-cream.svg`; footer'da `logo-full-cream.svg` kullan. Favicon ve `src/app/manifest.ts` için `logo-icon-primary.svg`'den ikon üret. Her `<Image>`'e alt metin ver.

2. **Renkler ve boşluklar:** `src/app/globals.css` (veya projedeki ana CSS) içine kurallar dosyasının 7. bölümündeki CSS değişkenlerini ekle ve Tailwind 4 `@theme` bloğuna bağla (ör. `--color-brand`, `--color-accent`, `--spacing-*`). Koddaki sabit renkleri (hex, `bg-black`, `text-white`, `bg-red-*` vb.) bu değişkenlerle değiştir.
   - Turuncu (`#F26622`) asla yazı rengi olmayacak.
   - Turuncu butonların yazısı koyu (`#211F1F`) olacak.

3. **Fontlar:** `src/app/[lang]/layout.tsx` içinde Geist'i kaldır; `next/font/google` ile Oswald (600) ve Montserrat (400, 500, 600) yükle, `latin` ve `latin-ext` alt kümeleri ile. CSS değişkenleri `--font-heading` ve `--font-body` olsun. SOVRANO kelimesini fontla yazma, logo dosyasını kullan.

4. **Bileşenler:** header, footer, menuitemcard, cateringitemcard, herofeaturecard, cartdrawer, stickymobilebar, itemdetailmodal ve form alanlarını kurallar dosyasının 5. ve 6. bölümüne göre güncelle (buton, kart, form, boşluk değerleri). Sadece listedeki boşluk değerlerini kullan.

5. **Stil rehberi sayfası:** `src/app/[lang]/styleguide/page.tsx` ve `src/components/styleguide.tsx` sayfasını yeni renkleri, fontları, butonları ve logoları gösterecek şekilde güncelle.

6. **Kontrol:**
   - `npm run lint` ve `npm run build` hatasız geçmeli.
   - `npm run dev` ile ana sayfa, menü, bir ürün detayı, catering ve styleguide sayfalarını 375px (mobil) ve 1440px (masaüstü) genişlikte Playwright ile aç, ekran görüntüsü al.
   - Kurallar dosyasının 8. bölümündeki kontrol listesini tek tek işaretle; geçmeyen maddeleri bana yaz.
   - Tarayıcı konsolunda CSP (Content-Security-Policy) hatası olmamalı.

7. **Rapor:** Değişen dosyaların listesi, ekran görüntüleri, geçmeyen kontroller ve çelişen bileşenler için öneri listesi. Git commit'i ben onaylamadan atma.
