# AS YAPI yayın ve yerel SEO notları

## Doğrulama

`pnpm verify`

17 indekslenebilir rota statik HTML olarak üretilir. Sitemap her build sırasında
aynı sayfa kayıtlarından yeniden oluşturulur. `scripts/check-seo.mjs` build
çıktısındaki başlık, açıklama, canonical, JSON-LD, telefon, WhatsApp, görsel,
dahili bağlantı ve 404 kurallarını denetler. `vercel.json` ve `dist/.htaccess`
eşlemelerini build çıktısı ve sitemap karşısında kontrol eder; Vercel veya Apache
üzerinde HTTP testi yerine geçmez.

## Canlı denetim: önce 404 sorunu çözülmeli

- `https://asyapii.com/` HTTPS `www` ana sayfasına yönlendi ve HTTP 200 döndü.
  `www` üzerinde robots.txt ve sitemap.xml HTTP 200 döndü; sitemap 17 URL içerdi.
- Ana sayfa **200**, sitemap’teki **9 hizmet ve 7 rehberin tamamı uzantısız
  canonical adreste ve son slash ile 404** döndü. Bu 16 sayfanın `.html`
  sürümleri ve `/index.html` 200 döndü; beklenen durum 301’dir. Kontrol edilen
  `.html` örnekleri 404 dönen uzantısız URL’yi canonical olarak bildiriyor.
- Yetkili DNS sunucuları `damiete.ns.cloudflare.com` ve `meera.ns.cloudflare.com`.
  `Server: cloudflare`, `CF-Ray` ve `X-Vercel-Id` başlıkları mevcut HTTP
  yolunda Cloudflare proxy ve Vercel yayın katmanını gösteriyor. Cloudflare
  arkasındaki özel origin kaydı, Vercel proje adı ve olası Bluehost hesabı
  herkese açık kayıtlardan doğrulanamıyor.
- Tüm canonical URL’ler HTTP 200, uzantılı ve son-slash varyantları 301,
  bilinmeyen adresler HTTP 404 dönmeden Search Console’a sitemap göndermeyin.
  Canlı yayın, CDN, DNS ve hosting ayarlarında değişiklik yapılmadı.

## Vercel: mevcut yayın yoluna uygun yöntem

- `vercel.json` dosyası, kaynak proje kökünde `package.json` yanında bulunmalı
  (Vercel’de ayarlı **Root Directory**). `dist/` içine kopyalamayın. Kaynak
  proje ile dağıtım yapıldığında `pnpm build` çalışır ve `dist/` yayımlanır.
  Sadece çıktı klasörünü yükleyen bir araç kökteki `vercel.json` dosyasını
  uygulamayabilir; bu hat için Vercel’de kaynak proje dağıtımı kullanın.
- Kural `index.html` adresini `/` yoluna, bilinen `.html` ve son-slash
  varyantlarını mevcut canonical adrese 301 ile yönlendirir. Uzantısız
  yollar statik HTML dosyasına içeriden eşlenir. Ana sayfa, statik dosyalar
  ve bilinmeyen URL’ler için platformun mevcut davranışına müdahale etmez.
- Hesapta `www.asyapii.com` alan adının bağlı olduğu proje ve üretim dalını
  doğrulayın. Framework, komut ve çıktı klasörünü kontrol edin; rotaları
  etkileyen mevcut kuralları inceleyin. `cleanUrls` ve `trailingSlash`
  normalizasyonlarını bu 301 kurallarıyla birlikte kullanmayın.
- Üretim alan adını bağlamadan bir Preview dağıtımında 17 canonical yolu,
  `/index.html` dahil tüm varyantları ve bilinmeyen bir yolu test edin. Örnek:
  `curl -sS -D - -o /dev/null "${PREVIEW_URL}/cam-balkon.html"` komutu ilk
  yanıt için `301` ve `Location: /cam-balkon` göstermeli; aynı aracı
  uzantısız yolda kullandığınızda `200` beklenir. Erişim koruması varsa
  yetkili oturumdan kontrol edin. Önizlemede canonical etiketi yine canlı
  `https://www.asyapii.com` adresini göstermelidir.

## Bluehost cPanel: yalnızca bilinçli altyapı geçişi yapılırsa

- `dist/` **içeriğini** domainin belge köküne yükleyin; gizli `.htaccess`
  dosyasını da aktarın. `dist` klasörünün kendisini alt dizin olarak yüklemeyin.
- SSL, Apache 2.4 `mod_rewrite` ve `.htaccess` izinleri etkin olmalı. Gerçek sunucuda hizmet ve rehber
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

Son Make önizleme denetiminde 17 rota 390 ve 1280 piksel genişliklerde
tarayıcıda açıldı. Yatay taşma, H1, hızlı iletişim çubuğu, iki telefon
bağlantısı, WhatsApp hedefi ve görsellerin yüklenmesi denetlendi. Mobil menü,
Escape, hizmetin forma aktarılması ve geçersiz telefon uyarısı ayrıca
denendi. Bu tarayıcı denetimi fiziksel cihaz, tüm ekranların görsel
incelemesi, çağrı veya mesaj teslimatı ya da Core Web Vitals ölçümü değildir.

## İçerik ve form sınırları

Çorlu ana hizmet merkezidir. Diğer ilçe ve iller için uygunluk teyidi istenir;
doğrulanmamış bölgesel hizmet sayfaları oluşturulmamıştır. Gerçek yerel uygulama
ve hizmet kapsamı onaylandığında özgün bölge içerikleri eklenebilir.

Bu talepte doğrulanan 35 yılı aşkın tecrübe bilgisi korundu. Proje sayısı,
yorum, puan, sertifika veya ödül iddiası kullanılmadı.

Form sunucuya veri göndermez. E-posta istemcisinde talep hazırlar; gönderim
kullanıcı tarafından tamamlanır. İsteğe bağlı WhatsApp alternatifi vardır.
Hizmet sayfasından geçildiğinde ilgili hizmet formda önceden seçilir.
Son hazırlanan form taslağı tarayıcının localStorage alanında tutulur; ortak bir
veritabanı veya teslimat kaydı değildir. Ortak cihazlarda tarayıcı site verilerini
temizleyerek taslağı kaldırabilirsiniz.
