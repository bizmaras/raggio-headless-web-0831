---
name: release-checklist
description: Canlıya çıkış öncesi son kontrol: build, ortam değişkenleri, alan adı, Toast linki, tutarlılık ve geri alma planı. Deploy, Production, merge, alan adı bağlama veya "yayına alalım" işlerinde kullan.
---

# Yayın öncesi kontrol listesi

Hiçbir adımı kullanıcı onayı olmadan yapma: git push, main'e merge, ortam değişkeni değişikliği, alan adı bağlama.

## Kod
- npx tsc --noEmit, npm run build, lint: hepsi temiz.
- sovrano-verifier ve ilgili denetim skill'leri son kez çalıştırıldı, ONAY aldı.
- Eski marka izleri (raggio, FoodTec, Philly Express) kalmadı; "Formerly Philly Style Express Pizza" notu var.

## Ortam (Vercel)
- Preview ve Production için ayrı ayrı: NEXT_PUBLIC_TOAST_ORDER_URL, NEXT_PUBLIC_CHAT_ENABLED, GEMINI_API_KEY. Production'da eksik olanı listele.
- Production branch doğru mu? Preview dalı (sovrano-donusum) ile Production dalı karışmıyor mu?

## Alan adı
- sovranokitchen.com Vercel'e eklenmeden önce canonical/OG adresleri bu alan adına işaret ediyor; bağlanmadan Production'a alma uyarısı ver.
- Eski alan adından sovranokitchen.com'a 301 planı.
- SSL, www→apex yönlendirmesi, sitemap.xml ve robots.txt canlıda erişilebilir.

## Canlı doğrulama (yayından sonra)
- Ana sayfa, bir kategori, bir ürün, /es sürümü, 404 sayfası; telefon linkleri; Toast butonu; chatbot cevabı; mobil görünüm.
- Google Search Console'a site ve sitemap eklenir (kullanıcıya hatırlat).

## Geri alma
- Önceki çalışan deployment'ın adını not et; sorun olursa Vercel'de "Promote to Production" ile geri dön.

## Çıktı
Her madde için GEÇTİ / KALDI / KULLANICI İŞİ.
