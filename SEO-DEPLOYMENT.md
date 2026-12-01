# AS YAPI yayın ve yerel SEO notları

## Doğrulama

`pnpm exec tsc --noEmit && pnpm run build && node scripts/check-seo.mjs`

17 indekslenebilir rota statik HTML olarak üretilir. Sitemap her build sırasında
aynı sayfa kayıtlarından yeniden oluşturulur. `scripts/check-seo.mjs` build
çıktısındaki başlık, açıklama, canonical, JSON-LD, telefon, WhatsApp, görsel,
dahili bağlantı ve 404 kurallarını denetler. Bu kontrol Google Rich Results Test
veya gerçek cihaz Core Web Vitals ölçümü yerine geçmez.

## Bluehost cPanel

- `dist/` **içeriğini** domainin belge köküne yükleyin; gizli `.htaccess`
  dosyasını da aktarın. `dist` klasörünün kendisini alt dizin olarak yüklemeyin.
- SSL ve Apache `mod_rewrite` etkin olmalı. Gerçek sunucuda hizmet ve rehber
  adreslerini doğrudan açıp yenileyin; olmayan bir adresin HTTP 404 döndürdüğünü
  kontrol edin. Önizleme Vite üzerinden çalışır; Apache kurallarını test etmez.
- HTTP / www olmayan adresler HTTPS www adresine; `.html`, `index.html` ve
  bilinen sayfalardaki son slash varyantları canonical adrese yönlendirilir.
- Yayından sonra eski HTML ve CDN önbelleklerini temizleyin. Eski telefon
  sıralaması bulunan önceki dosyaları belge kökünde bırakmayın.

## Harici hesaplarda yapılacaklar

- Google İşletme Profili'nin gerçek işletme adıyla sitedeki
  **AS YAPI PVC & Cam Kapı ve Pencere Sistemleri** adını karşılaştırın.
  Ana telefon **0532 386 00 57**, ikinci telefon **0532 271 30 59**.
  Adres: Reşadiye Mah. Fevzi Çakmak Cad. Avcı Apt. No:71/7 Çorlu/Tekirdağ.
  Saatler: **Pazartesi – Pazar: 07.00 – 24.00**, haftanın 7 günü.
  JSON-LD içinde `opens: "07:00"`, `closes: "00:00"` kullanılır:
  kapanış, o iş gününün sonundaki gece yarısıdır (ertesi takvim günü).
- Search Console mülkünü doğrulayıp
  `https://www.asyapii.com/sitemap.xml` adresini gönderin.
  DNS'e dokunmadan kullanılabilecek yöntem: **URL öneki mülkü** olarak
  `https://www.asyapii.com/` ekleyin → **HTML dosyası** doğrulamasını seçin →
  Google'ın hesabınız için verdiği gerçek dosyayı indirin. Yetkili yayınınız
  sırasında dosyayı belge köküne yükleyin ve Search Console'da **Doğrula** deyin.
  Dosyayı ilerideki yayınlarda da koruyun. Bu projede doğrulama kodu uydurulmaz.
  Alternatif Domain mülkü DNS TXT kaydı gerektirir; bu çalışma DNS'i değiştirmez.
- Doğrulamadan sonra **Dizin oluşturma → Site Haritaları → Yeni site haritası**
  bölümüne `sitemap.xml` yazıp gönderin. Başarılı okunma durumunu kontrol edin.
  Harita ana sayfa, 9 hizmet ve 7 rehberden oluşan 17 canonical adresi içerir;
  404 ve URL varyantları dahil edilmez.
- `robots.txt`, `User-agent: *` ve `Allow: /` ile taramaya izin verir ve doğru
  HTTPS www sitemap adresini bildirir. Önemli sayfalarda `index, follow`,
  404'te `noindex, follow` bulunur. İzin vermek indeksleme garantisi değildir.
- Ana sayfa ve hizmet URL'lerini URL Denetimi ile kontrol edin.
  **Canlı URL'yi test et** ardından uygunsa **Dizine eklenmesini iste** kullanın.
  Google'ın seçtiği canonical ile bildirilen canonical'ın eşleşmesini, Sayfalar
  raporunda engellenen veya keşfedilip indekslenmeyen adresleri takip edin.
- Rich Results Test ile canlı sayfalardaki şemayı kontrol edin. FAQ işaretlemesi
  Google'ın zengin sonuç göstereceğini garanti etmez.
- PageSpeed Insights / Search Console üzerinden mobil LCP, INP ve CLS ölçün.
  Kod değişiklikleri tek başına ölçülmüş bir hız veya sıralama garantisi değildir.

## Paket boyutu ve cihaz kontrolleri

React, React DOM, ortak çalışma zamanı ve bütün sayfaların içeriği daha önce
tek JavaScript dosyasındaydı. Vite/Rolldown yapılandırması React çalışma zamanını
ayrı, içerik karmalı bir vendor dosyasına ayırır. Bu değişiklik bağımsız
önbelleklemeyi iyileştirir; toplam indirmenin veya Core Web Vitals'ın aynı oranda
azaldığı iddia edilmez. Uyarı eşiği yükseltilerek sorun gizlenmemiştir.

Yayın onayı sonrası gerçek telefonlarda 360/390/800 ve masaüstünde 1024/1280/1440
genişliklerini kontrol edin. Menü aç/kapat, Escape, arama, WhatsApp, footer,
form hataları, e-posta istemcisine geçiş ve ekran altı güvenli alanını deneyin.
Arama ve WhatsApp URL'lerinin doğruluğu otomatik denetlenebilir; hesabın aktif
olması ve gerçek çağrı/mesaj teslimatı işletme sahibi tarafından doğrulanmalıdır.
Canlı sitede 17 URL'nin HTTP 200, bilinmeyen URL'nin HTTP 404 döndürmesini,
yönlendirmelerde döngü olmamasını ve tarayıcı konsolunu kontrol edin.
Hosting, DNS, Cloudflare ve Vercel'de bu çalışma kapsamında değişiklik yapılmaz.

Son denetimde önizlemede 390 piksel genişlikte ana sayfa kontrolü ve konsol
incelemesi yapıldı. Geniş kapsamlı iframe tabanlı 17 rota / çoklu ekran testi
başlatıldı, fakat önizleme bağlantısı kesildiğinden tamamlanmış kabul edilmedi.
Bu nedenle tüm rotaların gerçek cihaz görsel ve etkileşim kontrolü hâlâ
manuel yayın öncesi listesindedir. Otomatik statik denetimin geçmesi, tüm
cihazlarda görsel kontrolün tamamlandığı anlamına gelmez.

## İçerik ve form sınırları

Çorlu ana hizmet merkezidir. Diğer ilçe ve iller için uygunluk teyidi istenir;
doğrulanmamış bölgesel hizmet sayfaları oluşturulmamıştır. Gerçek yerel uygulama
ve hizmet kapsamı onaylandığında özgün bölge içerikleri eklenebilir.

35+ yıl ve 2.500+ proje bilgileri işletme sahibinin bu talepte verdiği bilgilerdir;
yeni istatistik, müşteri yorumu veya puan üretilmemiştir.

Form sunucuya veri göndermez. E-posta istemcisinde talep hazırlar; gönderim
kullanıcı tarafından tamamlanır. İsteğe bağlı WhatsApp alternatifi vardır.
Son hazırlanan form taslağı tarayıcının localStorage alanında tutulur; ortak bir
veritabanı veya teslimat kaydı değildir. Ortak cihazlarda tarayıcı site verilerini
temizleyerek taslağı kaldırabilirsiniz.
