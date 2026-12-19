# Sovrano maskotunu siteye ekle

Bu klasör Next.js sitesinin içine eklenecek. Aşağıdakileri yap:

1. `public/mascot/` klasörünü sitenin `public/` klasörüne kopyala.
2. `components/` içindeki iki dosyayı sitenin components klasörüne kopyala.
3. `app/[lang]/layout` dosyasına `<SovranoMascot lang={lang} />` ekle (dosya adını projede kontrol et).
4. `SovranoMascot.jsx` içindeki bölüm seçicilerini sitedeki gerçek id'lerle eşleştir.
5. Mevcut chat bileşenine bağla:
   - `sovrano:open-chat` olayını dinle ve chat'i aç.
   - Açılınca/kapanınca: `window.dispatchEvent(new CustomEvent("sovrano:chat", { detail: isOpen }))`
   - Soru gönderilince: `sovrano:mood` detail `"thinking"`
   - Cevap gelirken `"talking"`, bitince `null`, hata olursa `"error"`
6. Chat şu an her mesaja "I'm having trouble connecting" diyor. Chat API route'unu ve
   `npm run dev` terminalindeki hatayı incele, sebebini düzelt. API anahtarını yalnızca
   sunucu tarafında, `.env.local` ve Vercel environment variables içinde tut; koda yazma.
7. Dil: açılışta müşteri English / Español seçer. `sovrano:lang` olayını dinle ve chat'in
   yazı dilini ve AI'ın cevap dilini buna göre ayarla.
8. AI cevapları yalnızca yazıyla gösterilsin; tarayıcının sentetik sesini kullanma.
