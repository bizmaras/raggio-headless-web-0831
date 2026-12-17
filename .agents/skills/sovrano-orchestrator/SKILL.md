---
name: sovrano-orchestrator
description: Çok adımlı, büyük veya riskli Sovrano Kitchen işlerini otonom yürütmek için kullan: planla, uygula, bağımsız doğrulat, düzelt, raporla. Kullanıcı "otonom çalış", "tamamla" veya "hepsini yap" dediğinde devreye gir.
---

# Otonom iş akışı (Plan → Uygula → Doğrula → Düzelt → Raporla)

Önce sovrano-brand skill'ini oku. Her büyük iş bu 6 aşamadan geçer; aşama atlama.

## 1. Keşif
- İlgili dosyaları oku, mevcut durumu listele. Varsayımları ayrı yaz.
- Belirsiz ve geri dönüşü zor bir şey varsa (silme, alan adı, fiyat, saat, hukuki metin) DUR ve kullanıcıya sor. Diğer her şeyde sormadan ilerle.

## 2. Plan
- Madde madde: ne değişecek, hangi dosya, risk, nasıl doğrulanacak.
- İş birbirinden bağımsız parçalara bölünebiliyorsa parçaları ayrı ayrı yap, her parçadan sonra doğrula.

## 3. Uygulama
- Küçük, odaklı değişiklikler. Kapsam dışına çıkma. Mevcut kod stiline uy.

## 4. Bağımsız doğrulama
- Uygulayan kendi işini onaylamaz. Bu aşamada sovrano-verifier skill'ini ÇALIŞTIR; sanki başkasının yaptığı işi inceliyormuşsun gibi, değişiklik listesine değil hedef kriterlere karşı kontrol et.
- Konuya göre ilgili denetim skill'lerini de çalıştır (seo, erişilebilirlik, performans, çeviri, güvenlik, tasarım).

## 5. Düzeltme döngüsü
- Doğrulayıcı bulgu çıkarırsa düzelt ve aşama 4'ü tekrarla. En fazla 3 tur. Hâlâ geçmiyorsa durdur, nedenini raporla.

## 6. Rapor
- Değişen dosyalar, her kriter için GEÇTİ/KALDI, çalıştırılan komutların gerçek çıktısı, yapılamayanlar ve emin olunmayanlar.
- "Başarılı" demeden önce komutu gerçekten çalıştırmış ve çıktıyı okumuş olmalısın. Çalıştırmadığın şeyi çalıştırdım deme.
