# Git & Vercel Deployment Rules
- **Marka kontrolü:** `src/app/[lang]/layout.tsx` ve sayfa metadata başlıkları "Sovrano Kitchen" adını kullanır (örn. "Sovrano Kitchen | Newark, DE"). "Raggio" hiçbir başlıkta, açıklamada veya şemada geçmez. Öncelik: `.agents/skills/sovrano-brand`.
- **Clean Structure:** İç içe `.git` klasörü veya bozuk git submodule referansı olmamalı.
- **Vercel Sync:** Deploy öncesi menü PDF'leri ve statik linklerin çalıştığını test et.
- **Onay kuralı:** `git push`, Production'a alma, ortam değişkeni ve alan adı değişikliği yalnızca kullanıcı onayıyla yapılır.
