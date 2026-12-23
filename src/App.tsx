import { useState, useEffect, useRef, type ImgHTMLAttributes } from "react";
import { articles, BUSINESS, CONTACT, HOURS, getArticle, getPage, home, isValidContactPhone, pages, serviceGuidance, SITE, structuredData, type Article, type Page } from "./seo";
import { getServiceImages, projectImages } from "./projects";

const PRIMARY_PHONE = CONTACT.primary.tel;
const WHATSAPP_PHONE = CONTACT.primary.wa;
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Re%C5%9Fadiye+Mahallesi+Fevzi+%C3%87akmak+Caddesi+Avc%C4%B1+Apt+No+71%2F7+%C3%87orlu+Tekirda%C4%9F";

function whatsappUrl() {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(CONTACT.message)}`;
}

function ProjectPhoto(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = imageRef.current;
    // Also catch cached failures that occurred before hydration attached onError.
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, [props.src]);
  if (failed) return (
    <div role="img" aria-label={props.alt} className="bg-[#1a1f2e] p-8 text-center text-slate-300 min-h-48 grid place-content-center">
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" className="w-12 h-12 shrink-0 mx-auto mb-3" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="2" /><path d="M4 32 18 18 30 30 36 24 44 32M24 4v40" /></svg>
      <span className="text-sm">Uygulama fotoğrafı yüklenemedi.</span>
    </div>
  );
  return <img {...props} ref={imageRef} onError={() => setFailed(true)} />;
}

function ContactFooter() {
  return (
    <footer className="bg-[#1a1f2e] border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-6 text-sm text-slate-300">
        <div><p className="font-semibold text-white mb-2">{BUSINESS}</p><p>{CONTACT.address}</p><p className="mt-2">{HOURS.days}: {HOURS.display} · Haftanın 7 günü</p></div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
          <a href={`tel:${PRIMARY_PHONE}`} className="min-h-11 inline-flex items-center font-bold text-lg text-[#ff8b4f]">{CONTACT.primary.number} · Ana hat</a>
          <a href={`tel:${CONTACT.secondary.tel}`} className="min-h-11 inline-flex items-center">{CONTACT.secondary.number} · İkinci hat</a>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center">WhatsApp</a>
          <a href="mailto:55asyapi@gmail.com" className="min-h-11 inline-flex items-center">55asyapi@gmail.com</a>
          <a href="/" className="min-h-11 inline-flex items-center">Ana Sayfa</a>
        </div>
      </div>
    </footer>
  );
}

function MobileActions() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] grid grid-cols-2 md:hidden shadow-2xl" aria-label="Hızlı iletişim">
      <a href={`tel:${PRIMARY_PHONE}`} aria-label={`Hemen ara: ${CONTACT.primary.number}`} className="bg-[#e85d14] text-[#0f1117] min-h-14 pb-[env(safe-area-inset-bottom)] flex items-center justify-center gap-2 font-bold uppercase text-sm tracking-wider">Hemen Ara</a>
      <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="bg-[#25d366] text-[#0f1117] min-h-14 pb-[env(safe-area-inset-bottom)] flex items-center justify-center gap-2 font-bold uppercase text-sm tracking-wider">WhatsApp</a>
    </div>
  );
}

function ServicePage({ page }: { page: Page }) {
  const serviceImages = getServiceImages(page.path);
  const relatedArticles = articles.filter((article) => article.related.includes(page.path));
  return (
    <div className="min-h-screen overflow-x-hidden [&_a]:focus-visible:ring-2 [&_button]:focus-visible:ring-2 [&_a]:min-h-11 [&_button]:min-h-11 bg-[#0f1117] text-white font-[Outfit,sans-serif] pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <nav className="bg-[#0f1117] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 min-h-20 flex flex-wrap items-center justify-between gap-4 py-4">
          <a href="/" className="flex min-w-0 items-center gap-3">
            <span className="w-10 h-10 shrink-0 bg-[#e85d14] text-[#0f1117] flex items-center justify-center font-[Barlow_Condensed,sans-serif] font-900 text-lg">AS</span>
            <span className="min-w-0 font-[Barlow_Condensed,sans-serif] font-800 text-xl tracking-widest">AS YAPI PVC & Cam Kapı ve Pencere Sistemleri</span>
          </a>
          <div className="flex flex-wrap items-center gap-5 text-sm uppercase tracking-wider">
            <a href="/#hizmetler" className="text-[#c8cdd8] hover:text-[#e85d14]">Hizmetler</a>
            <a href="#sss" className="text-[#c8cdd8] hover:text-[#e85d14]">SSS</a>
            <a href="/#iletisim" className="text-[#c8cdd8] hover:text-[#e85d14]">İletişim</a>
            <a href={`tel:${PRIMARY_PHONE}`} className="bg-[#e85d14] text-[#0f1117] px-5 py-2.5 font-semibold">Hemen Ara</a>
          </div>
        </div>
      </nav>
      <main>
        <section className="bg-[#1a1f2e] pt-20 pb-16">
          <div className="max-w-7xl mx-auto px-6">
            <nav aria-label="İçerik yolu" className="text-sm text-slate-300 mb-10"><a href="/" className="hover:text-[#e85d14]">Ana Sayfa</a> <span aria-hidden="true">/</span> {page.label}</nav>
            <div className="w-12 h-0.5 bg-[#e85d14] mb-6" />
            <h1 className="font-[Barlow_Condensed,sans-serif] font-900 text-5xl md:text-7xl uppercase leading-tight max-w-4xl mb-6">{page.h1}</h1>
            <p className="text-[#c8cdd8] text-lg leading-relaxed max-w-3xl">{page.intro}</p>
          </div>
        </section>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] gap-14">
            <div className="space-y-12">
              <div><h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase mb-4">{page.label} seçenekleri</h2><p className="text-[#c8cdd8] leading-8">{page.details}</p></div>
              <div>
                <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase mb-5">Avantajları ve kullanım alanları</h2>
                <p className="text-[#c8cdd8] leading-8 mb-6">{page.uses}</p>
                <div className="grid sm:grid-cols-3 gap-3">
                  {["Yerinde ölçü ve ihtiyaca uygun planlama", "Kullanım alanına uygun sistem seçimi", "Montaj sonrası açılım ve bağlantı kontrolü"].map((benefit) => (
                    <div key={benefit} className="border border-white/10 bg-[#1a1f2e] p-4 text-sm text-[#c8cdd8]"><span className="text-[#e85d14] mr-2">✓</span>{benefit}</div>
                  ))}
                </div>
              </div>
              <div><h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase mb-4">Keşif, ölçü ve uygulama süreci</h2><p className="text-[#c8cdd8] leading-8">{page.installation}</p></div>
              <section aria-label="Sistem seçimi ve bakım" className="space-y-6">
                <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase">Karar vermeden önce</h2>
                {[
                  { title: `${page.label} ne sağlar?`, text: serviceGuidance[page.path].benefit },
                  { title: "Keşifte hangi detaylar kontrol edilir?", text: serviceGuidance[page.path].preparation },
                  { title: "Kullanım ve bakımda nelere dikkat edilmeli?", text: serviceGuidance[page.path].care },
                ].map((item) => <div key={item.title}><h3 className="font-[Barlow_Condensed,sans-serif] text-2xl font-bold mb-2">{item.title}</h3><p className="text-slate-300 leading-8">{item.text}</p></div>)}
              </section>
              {page.path === "/aluminyum-sistemleri" && (
                <section aria-labelledby="kis-bahcesi">
                  <h2 id="kis-bahcesi" className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase mb-4">Çorlu’da kış bahçesi uygulamaları</h2>
                  <p className="text-[#c8cdd8] leading-8">Terası veya bahçeye açılan oturma alanını kapatmayı düşünüyorsanız, önce alanı hangi mevsimlerde kullanmak istediğinizi belirleyin. Alüminyum kış bahçesinde cam seçimi, havalandırma, çatı bağlantısı ve yağmur tahliyesi birlikte planlanır. Isıtılan bir alan düşünüyorsanız bunu keşifte paylaşın; cam ve profil seçimi kullanım amacına göre değişir.</p>
                </section>
              )}
              <div><h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase mb-4">Hizmet bölgesi</h2><p className="text-[#c8cdd8] leading-8">{page.area}</p></div>
              {serviceImages.length > 0 && (
                <section aria-labelledby="uygulama-fotograflari">
                  <h2 id="uygulama-fotograflari" className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase mb-3">Gerçek {page.label} uygulamalarımız</h2>
                  <p className="text-slate-300 leading-7 mb-7">AS YAPI tarafından gerçekleştirilen uygulamalardan seçilmiş gerçek fotoğraflar.</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {serviceImages.map((image) => (
                      <figure key={image.src} className="bg-[#1a1f2e] border border-white/5 overflow-hidden">
                        <ProjectPhoto src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" className="w-full h-auto object-contain bg-[#11151d]" />
                        <figcaption className="px-4 py-3 text-sm text-[#c8cdd8]">{image.label}</figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}
            </div>
            <aside className="bg-[#1a1f2e] border border-white/5 p-8 h-fit lg:sticky lg:top-8">
              <div className="text-[#e85d14] text-xs uppercase tracking-[0.3em] font-semibold mb-4">Birlikte planlayalım</div>
              <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-3xl uppercase mb-4">Ücretsiz keşif ve fiyat teklifi</h2>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">Çorlu'da yapınıza uygun çözüm için ölçü ve fiyat bilgisi alın.</p>
              <a href={`tel:${PRIMARY_PHONE}`} className="block bg-[#e85d14] text-[#0f1117] text-center font-semibold uppercase text-sm tracking-wider px-5 py-4 mb-3 hover:bg-[#ff6b24]">{CONTACT.primary.number} · Ara</a>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="block bg-[#116b36] text-center font-semibold uppercase text-sm tracking-wider px-5 py-4 mb-3 hover:bg-[#116b36]">WhatsApp ile teklif al</a>
              <a href={`/?hizmet=${page.path.slice(1)}#iletisim`} className="block border border-white/30 text-center font-semibold uppercase text-sm tracking-wider px-5 py-4 hover:border-[#e85d14]">Keşif formuna git</a>
            </aside>
          </div>
        </section>
        <section id="sss" className="bg-[#1a1f2e] py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl md:text-5xl uppercase mb-8">Sık sorulan sorular</h2>
            <div className="grid md:grid-cols-2 gap-4">{page.faq.map(({ question, answer }) => (
              <div key={question} className="bg-[#0f1117] p-6 border border-white/5">
                <h3 className="font-[Barlow_Condensed,sans-serif] font-700 text-2xl mb-2">{question}</h3>
                <p className="text-[#c8cdd8] text-sm leading-relaxed">{answer}</p>
              </div>
            ))}</div>
          </div>
        </section>
        <section className="py-16 max-w-7xl mx-auto px-6">
          <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase mb-6">İlgili hizmetler</h2>
          <div className="flex flex-wrap gap-3">{page.related.map((path) => {
            const related = getPage(path)!;
            return <a key={path} href={path} className="border border-white/20 px-5 py-3 text-[#c8cdd8] hover:border-[#e85d14] hover:text-white">{related.label} hakkında bilgi alın →</a>;
          })}</div>
          {relatedArticles.length > 0 && (
            <div className="mt-10">
              <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase mb-4">İlgili rehberler</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {relatedArticles.map((article) => <li key={article.path}><a href={article.path} className="inline-flex items-center min-h-11 underline underline-offset-4 text-slate-300 hover:text-white">{article.label}</a></li>)}
              </ul>
            </div>
          )}
        </section>
      </main>
      <ContactFooter />
      <MobileActions />
    </div>
  );
}

function ArticlePage({ article }: { article: Article }) {
  return (
    <div className="min-h-screen overflow-x-hidden [&_a]:focus-visible:ring-2 [&_button]:focus-visible:ring-2 [&_a]:min-h-11 [&_button]:min-h-11 bg-[#0f1117] text-white pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <header className="border-b border-white/10 bg-[#0f1117]">
        <div className="max-w-5xl mx-auto px-6 min-h-20 flex flex-wrap items-center justify-between gap-4 py-4">
          <a href="/" className="flex min-w-0 items-center gap-3"><span className="w-10 h-10 shrink-0 bg-[#e85d14] text-[#0f1117] flex items-center justify-center font-bold">AS</span><span className="min-w-0 font-[Barlow_Condensed,sans-serif] font-800 tracking-widest">AS YAPI PVC & Cam Kapı ve Pencere Sistemleri</span></a>
          <a href="/#rehber" className="text-sm uppercase tracking-wider text-[#c8cdd8] hover:text-[#e85d14]">Tüm rehberler</a>
        </div>
      </header>
      <main>
        <article>
          <header className="bg-[#1a1f2e] py-16 md:py-24">
            <div className="max-w-4xl mx-auto px-6">
              <nav aria-label="İçerik yolu" className="text-sm text-slate-300 mb-8"><a href="/">Ana Sayfa</a> / <a href="/#rehber">Rehber</a> / {article.label}</nav>
              <p className="text-[#e85d14] text-xs uppercase tracking-[0.3em] font-semibold mb-5">AS YAPI Bilgi Rehberi</p>
              <h1 className="font-[Barlow_Condensed,sans-serif] font-900 text-5xl md:text-7xl uppercase leading-tight mb-6">{article.h1}</h1>
              <p className="text-[#c8cdd8] text-lg leading-8">{article.intro}</p>
            </div>
          </header>
          <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-4xl uppercase mb-4">{section.heading}</h2>
                <p className="text-[#c8cdd8] leading-8">{section.body}</p>
                {section.points && <ul className="mt-5 space-y-3">{section.points.map((point) => <li key={point} className="flex gap-3 text-[#c8cdd8]"><span className="text-[#e85d14]">✓</span>{point}</li>)}</ul>}
              </section>
            ))}
            <aside className="bg-[#1a1f2e] border-l-4 border-[#e85d14] p-7">
              <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-3xl uppercase mb-3">Yerinde değerlendirme isteyin</h2>
              <p className="text-[#c8cdd8] mb-5">Çorlu’da ölçü, sistem seçimi ve teklif için AS YAPI ile iletişime geçin. Çorlu dışındaysanız konumunuzu paylaşarak uygunluğu sorabilirsiniz.</p>
              <div className="flex flex-wrap gap-3"><a href={`tel:${PRIMARY_PHONE}`} className="bg-[#e85d14] text-[#0f1117] px-6 py-3 font-semibold">Telefonla Ara</a><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="bg-[#116b36] px-6 py-3 font-semibold">WhatsApp</a></div>
            </aside>
            <section>
              <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-3xl uppercase mb-5">İlgili hizmetler</h2>
              <div className="flex flex-wrap gap-3">{article.related.map((path) => {
                const related = getPage(path)!;
                return <a key={path} href={path} className="border border-white/20 px-5 py-3 hover:border-[#e85d14]">{related.label} →</a>;
              })}</div>
            </section>
          </div>
        </article>
      </main>
      <ContactFooter />
      <MobileActions />
    </div>
  );
}

function NotFound() {
  return <><main className="min-h-screen overflow-x-hidden [&_a]:focus-visible:ring-2 [&_a]:min-h-11 bg-[#0f1117] text-white flex items-center justify-center px-6 pb-20"><div className="text-center"><p className="text-[#e85d14] text-sm tracking-widest mb-4">404</p><h1 className="font-[Barlow_Condensed,sans-serif] font-800 text-5xl uppercase mb-4">Sayfa bulunamadı</h1><p className="text-[#c8cdd8] mb-8">Aradığınız sayfa mevcut değil.</p><a href="/" className="inline-block bg-[#e85d14] text-[#0f1117] px-8 py-4 font-semibold">Ana Sayfaya Dön</a></div></main><MobileActions /></>;
}

const NAV_LINKS = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "SSS", href: "#sss" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Galeri", href: "#referanslar" },
  { label: "Rehber", href: "#rehber" },
  { label: "İletişim", href: "#iletisim" },
];

const PHONES = [
  { label: "Ana Hat / WhatsApp", ...CONTACT.primary },
  { label: "İkinci Hat", ...CONTACT.secondary, wa: CONTACT.primary.wa },
];

const SERVICES = [
  {
    title: "Alüminyum Sistemler",
    desc: "Pencere, kapı, cephe ve her türlü alüminyum profil sistemi. Yüksek kaliteli alüminyum profil ve aksesuarlarla uzun ömürlü çözümler.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="40" height="40" rx="2" />
        <line x1="4" y1="16" x2="44" y2="16" />
        <line x1="4" y1="32" x2="44" y2="32" />
        <line x1="16" y1="4" x2="16" y2="44" />
        <line x1="32" y1="4" x2="32" y2="44" />
      </svg>
    ),
  },
  {
    title: "Kapı & Pencere Sistemleri",
    desc: "PVC ve alüminyum kapı-pencere sistemleri, cam kapılar, sürgülü ve katlanır kapılar. Konut, ofis ve işyerlerine özel ölçü üretim.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true" stroke="currentColor" strokeWidth="2">
        <rect x="6" y="4" width="36" height="40" rx="2" />
        <line x1="6" y1="24" x2="42" y2="24" />
        <rect x="10" y="8" width="12" height="12" rx="1" />
        <rect x="26" y="8" width="12" height="12" rx="1" />
        <rect x="14" y="28" width="20" height="12" rx="1" />
        <circle cx="24" cy="34" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Cam Kapı Sistemleri",
    desc: "Ofis, dükkan ve konut için temperli ve lamine camlı kapı sistemleri. Sürgülü, menteşeli ve döner kapı çeşitleri mevcut.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true" stroke="currentColor" strokeWidth="2">
        <rect x="10" y="4" width="28" height="40" rx="2" />
        <line x1="10" y1="24" x2="38" y2="24" />
        <circle cx="33" cy="24" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Cam Balkon",
    desc: "Giyotin, katlanır ve sabit cam balkon sistemleri. Isıcamlı seçeneklerle balkonunuzu dört mevsim kullanılabilir yaşam alanına dönüştürün.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true" stroke="currentColor" strokeWidth="2">
        <rect x="6" y="8" width="36" height="32" rx="2" />
        <line x1="24" y1="8" x2="24" y2="40" />
        <line x1="6" y1="24" x2="42" y2="24" />
        <line x1="15" y1="8" x2="15" y2="24" />
        <line x1="33" y1="8" x2="33" y2="24" />
      </svg>
    ),
  },
  {
    title: "Küpeşte Sistemleri",
    desc: "Paslanmaz çelik, alüminyum ve cam küpeşte sistemleri. Balkon, merdiven ve teras korkulukları için estetik ve güvenli çözümler.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true" stroke="currentColor" strokeWidth="2">
        <line x1="4" y1="12" x2="44" y2="12" strokeWidth="3" />
        <line x1="8" y1="12" x2="8" y2="40" />
        <line x1="16" y1="12" x2="16" y2="40" />
        <line x1="24" y1="12" x2="24" y2="40" />
        <line x1="32" y1="12" x2="32" y2="40" />
        <line x1="40" y1="12" x2="40" y2="40" />
        <line x1="4" y1="40" x2="44" y2="40" />
      </svg>
    ),
  },
  {
    title: "Duşakabin Sistemleri",
    desc: "Sabit, sürgülü ve katlanır duşakabin modelleri. Temperli cam ve krom/mat aksesuar seçenekleriyle banyonuza şıklık katın.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true" stroke="currentColor" strokeWidth="2">
        <rect x="8" y="8" width="32" height="36" rx="1" />
        <line x1="24" y1="8" x2="24" y2="44" />
        <path d="M14 20 Q17 17 20 20" />
        <path d="M28 20 Q31 17 34 20" />
        <circle cx="18" cy="28" r="3" />
        <circle cx="30" cy="28" r="3" />
      </svg>
    ),
  },
  {
    title: "Sineklik Sistemleri",
    desc: "Plise, rulo, sürgülü ve sabit sineklik sistemleri. Her pencere ve kapı tipine uygun özel ölçü üretim ile böceklerden korunun.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 shrink-0" aria-hidden="true" stroke="currentColor" strokeWidth="2">
        <rect x="6" y="6" width="36" height="36" rx="2" />
        <line x1="6" y1="14" x2="42" y2="14" />
        <line x1="6" y1="22" x2="42" y2="22" />
        <line x1="6" y1="30" x2="42" y2="30" />
        <line x1="6" y1="38" x2="42" y2="38" />
        <line x1="14" y1="6" x2="14" y2="42" />
        <line x1="22" y1="6" x2="22" y2="42" />
        <line x1="30" y1="6" x2="30" y2="42" />
        <line x1="38" y1="6" x2="38" y2="42" />
      </svg>
    ),
  },
];

const SERVICE_OPTIONS = [
  { path: "aluminyum-sistemleri", label: "Alüminyum Sistemler" },
  { path: "pvc-kapi-pencere", label: "Kapı & Pencere Sistemleri" },
  { path: "cam-balkon", label: "Cam Balkon" },
  { path: "cam-kapi", label: "Cam Kapı" },
  { path: "pimapen-tamiri", label: "Pimapen Tamiri" },
  { path: "celik-kapi", label: "Çelik Kapı" },
  { path: "kupeste", label: "Küpeşte Sistemleri" },
  { path: "dusakabin", label: "Duşakabin" },
  { path: "sineklik", label: "Sineklik Sistemleri" },
];

const STATS = [
  { value: "35+", label: "Yıllık Tecrübe" },
  { value: "Yerinde", label: "Ücretsiz Keşif" },
  { value: "7 Gün", label: HOURS.display },
  { value: "Çorlu", label: "Hizmet Merkezimiz" },
];

export default function App({ path = typeof window === "undefined" ? "/" : window.location.pathname }: { path?: string }) {
  const normalizedPath = path === "/" || path === "/index.html" ? "/" : path.replace(/\/$/, "").replace(/\.html$/, "");
  const servicePage = getPage(normalizedPath);
  const articlePage = getArticle(normalizedPath);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [activePhone, setActivePhone] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      setActivePhone(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const page = servicePage || articlePage || home;
    if (normalizedPath !== "/" && !servicePage && !articlePage) {
      document.title = "Sayfa Bulunamadı | AS YAPI";
      document.querySelector('meta[name="robots"]')?.setAttribute("content", "noindex, follow");
      document.querySelector('link[rel="canonical"]')?.remove();
      return;
    }
    document.title = page.title;
    const values: [string, string, string][] = [
      ["meta", "name", "description"], ["link", "rel", "canonical"],
      ["meta", "property", "og:url"], ["meta", "property", "og:title"],
      ["meta", "property", "og:description"], ["meta", "name", "twitter:title"],
      ["meta", "name", "twitter:description"], ["meta", "property", "og:type"],
    ];
    const content = [page.description, `${SITE}${page.path}`, `${SITE}${page.path}`, page.title, page.description, page.title, page.description, articlePage ? "article" : "website"];
    values.forEach(([tag, attribute, key], index) => {
      const element = document.querySelector(`${tag}[${attribute}="${key}"]`) || document.head.appendChild(document.createElement(tag));
      element.setAttribute(attribute, key);
      element.setAttribute(tag === "link" ? "href" : "content", content[index]);
    });
    const script = document.querySelector('script[type="application/ld+json"]') || document.head.appendChild(document.createElement("script"));
    script.setAttribute("type", "application/ld+json");
    script.textContent = JSON.stringify(structuredData(page));
  }, [normalizedPath, servicePage, articlePage]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (activePhone === null) return;
    const close = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".phone-popup")) setActivePhone(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [activePhone]);

  useEffect(() => {
    if (normalizedPath !== "/") return;
    let savedDraft: Record<string, unknown> | null = null;
    try {
      const saved = JSON.parse(localStorage.getItem("asyapi-contact-draft") || "null");
      if (saved && ["name", "phone", "service", "message"].every((key) => typeof saved[key] === "string")) savedDraft = saved;
    } catch { /* Storage may be disabled. The form still works. */ }
    const service = SERVICE_OPTIONS.find(({ path }) => path === new URLSearchParams(window.location.search).get("hizmet"))?.label;
    if (savedDraft || service) {
      setFormData({
        name: String(savedDraft?.name ?? ""), phone: String(savedDraft?.phone ?? ""),
        service: service ?? String(savedDraft?.service ?? ""), message: String(savedDraft?.message ?? ""),
      });
    }
  }, [normalizedPath]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setFormError("Lütfen adınızı ve soyadınızı girin.");
      document.getElementById("contact-name")?.focus();
      return;
    }
    if (!isValidContactPhone(formData.phone)) {
      setFormError("Lütfen adınızı ve geçerli bir Türkiye telefon numarası girin. Örnek: 0532 386 00 57.");
      document.getElementById("contact-phone")?.focus();
      return;
    }
    setFormError("");
    try { localStorage.setItem("asyapi-contact-draft", JSON.stringify(formData)); } catch { /* Optional local draft only. */ }
    const subject = encodeURIComponent(`AS YAPI - Yeni Keşif Talebi: ${formData.name}`);
    const body = encodeURIComponent(
      `Ad Soyad: ${formData.name}\nTelefon: ${formData.phone}\nHizmet: ${formData.service || "Belirtilmedi"}\n\nMesaj:\n${formData.message || "-"}`
    );
    window.location.href = `mailto:55asyapi@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (servicePage) return <ServicePage page={servicePage} />;
  if (articlePage) return <ArticlePage article={articlePage} />;
  if (normalizedPath !== "/") return <NotFound />;

  return (
    <div className="min-h-full [&_a]:focus-visible:ring-2 [&_button]:focus-visible:ring-2 [&_input]:focus-visible:ring-2 [&_select]:focus-visible:ring-2 [&_textarea]:focus-visible:ring-2 [&_a]:focus-visible:ring-orange-300 [&_button]:focus-visible:ring-orange-300 [&_button]:min-h-11 [&_a]:min-h-11 bg-[#0f1117] text-[#f0f0f0] font-[Outfit,sans-serif] overflow-x-hidden pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">

      {/* ─── NAVBAR ─── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#0f1117]/95 backdrop-blur-sm shadow-lg shadow-black/30" : "bg-[#0f1117]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          <a href="#hero" className="flex min-w-0 items-center gap-3 group">
            <div className="w-10 h-10 bg-[#e85d14] flex items-center justify-center font-[Barlow_Condensed,sans-serif] font-900 text-white text-lg tracking-tight">
              AS
            </div>
            <div className="leading-none">
              <div className="font-[Barlow_Condensed,sans-serif] font-800 text-lg tracking-wide text-white max-w-52 sm:max-w-72">AS YAPI PVC & Cam Kapı ve Pencere Sistemleri</div>
              <div className="text-xs tracking-[0.2em] text-[#e85d14] uppercase">Çorlu / Tekirdağ</div>
            </div>
          </a>

          <div className="hidden xl:flex items-center gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm tracking-widest uppercase text-[#c8cdd8] hover:text-[#e85d14] transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
            <div className="relative phone-popup">
              <button
                aria-expanded={activePhone === 99}
                onClick={() => setActivePhone(activePhone === 99 ? null : 99)}
                className="bg-[#e85d14] text-[#0f1117] text-sm font-semibold px-5 py-2.5 uppercase tracking-wider hover:bg-[#ff6b24] transition-colors duration-200 flex items-center gap-2"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Hemen Ara
              </button>
              {activePhone === 99 && (
                <div className="absolute right-0 top-full mt-2 w-60 bg-[#1a1f2e] border border-white/10 shadow-xl z-50 phone-popup">
                  {PHONES.map((p) => (
                    <div key={p.tel} className="p-3 border-b border-white/5 last:border-0">
                      <div className="text-xs text-slate-300 uppercase tracking-widest mb-2">{p.label}</div>
                      <div className="flex gap-2">
                        <a href={`tel:${p.tel}`} className="flex-1 bg-[#262c3e] text-white text-xs py-2 px-3 flex items-center justify-center gap-1.5 hover:bg-[#e85d14] transition-colors">
                          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                          Ara
                        </a>
                        <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="flex-1 bg-[#25d366]/20 text-[#25d366] text-xs py-2 px-3 flex items-center justify-center gap-1.5 hover:bg-[#25d366] hover:text-white transition-colors">
                          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.553 4.103 1.522 5.827L.057 23.882l6.219-1.433A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.788 9.788 0 01-4.99-1.368l-.357-.212-3.696.852.88-3.574-.233-.369A9.818 9.818 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
                          </svg>
                          WhatsApp
                        </a>
                      </div>
                      <div className="text-white text-sm font-semibold mt-2">{p.number}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            className="xl:hidden p-2 min-w-11 shrink-0 text-[#e85d14]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü"
            aria-expanded={menuOpen}
          >
            <div className={`w-6 h-0.5 bg-current transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <div className={`w-6 h-0.5 bg-current mt-1.5 transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <div className={`w-6 h-0.5 bg-current mt-1.5 transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </button>
        </div>

        {menuOpen && (
          <div className="xl:hidden bg-[#1a1f2e] border-t border-white/10 px-6 py-4 flex flex-col gap-3 max-h-[calc(100dvh-9rem)] overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-widest uppercase text-[#c8cdd8] hover:text-[#e85d14] transition-colors py-2 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${PRIMARY_PHONE}`}
              className="bg-[#e85d14] text-[#0f1117] text-sm font-semibold px-5 py-3 uppercase tracking-wider text-center mt-2"
            >
              {CONTACT.primary.number} · Ana hat
            </a>
            <a href={`tel:${CONTACT.secondary.tel}`} className="min-h-11 inline-flex items-center justify-center text-sm text-slate-300">{CONTACT.secondary.number} · İkinci hat</a>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center justify-center text-[#25d366]">WhatsApp</a>
            <p className="text-sm text-slate-300 text-center">{HOURS.days}: {HOURS.display}</p>
          </div>
        )}
      </nav>

      {/* ─── HERO ─── */}
      <main>
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1117] via-[#0f1117]/90 to-[#1a1f2e]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1117] via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-20 grid lg:grid-cols-[1.1fr_0.9fr] items-center gap-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-0.5 bg-[#e85d14]" />
              <span className="text-[#e85d14] text-xs tracking-[0.3em] uppercase font-semibold">
                35 Yılı Aşkın Tecrübe · Çorlu Merkezli Uygulama
              </span>
            </div>

            <h1
              className="font-[Barlow_Condensed,sans-serif] font-900 text-5xl md:text-7xl xl:text-8xl uppercase leading-none tracking-tight text-white mb-6"
              style={{ fontStyle: "italic" }}
            >
              Çorlu <span className="text-[#e85d14]">Cam Balkon,</span>
              <br />{" "}
              PVC ve Yapı Sistemleri
            </h1>

            <p className="text-lg text-[#c8cdd8] max-w-xl leading-relaxed mb-10">
              Çorlu merkezli AS YAPI ile cam balkon, duşakabin, sineklik, PVC kapı ve pencere,
              cam kapı, alüminyum sistemleri, küpeşte ve çelik kapı ihtiyaçlarınız için görüşün.
              Pimapen tamiri ve PVC pencere ayarı konusunda da bilgi alın; ücretsiz keşif isteyin.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#iletisim"
                className="bg-[#e85d14] text-[#0f1117] font-semibold px-8 py-4 uppercase tracking-wider text-sm hover:bg-[#ff6b24] transition-colors duration-200 text-center"
              >
                Ücretsiz Keşif İste
              </a>
              <a
                href="#hizmetler"
                className="border border-white/30 text-white font-semibold px-8 py-4 uppercase tracking-wider text-sm hover:border-[#e85d14] hover:text-[#e85d14] transition-colors duration-200 text-center"
              >
                Hizmetlerimiz
              </a>
            </div>
            <div className="flex flex-wrap gap-4 mt-5">
              <a href={`tel:${PRIMARY_PHONE}`} className="min-h-11 inline-flex items-center text-xl font-bold text-[#ff8b4f]">{CONTACT.primary.number} · Hemen Ara</a>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center text-[#25d366] font-semibold">WhatsApp ile bilgi ve fiyat al →</a>
            </div>
          </div>
          <figure className="relative min-w-0 bg-[#1a1f2e] border border-white/10 p-2 shadow-2xl shadow-black/40">
            <ProjectPhoto
              src="/images/uygulamalar/corlu-cam-balkon-surgulu-sistem.webp"
              alt="Çorlu'da AS YAPI tarafından uygulanan siyah profilli sürgülü cam balkon"
              width={1470}
              height={827}
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto"
            />
            <figcaption className="relative sm:absolute sm:bottom-5 sm:left-5 bg-[#0f1117]/90 border-l-4 border-[#e85d14] px-4 py-3">
              <span className="block text-white text-sm font-semibold">Gerçek AS YAPI Uygulaması</span>
              <span className="block text-slate-300 text-xs mt-1">Çorlu Cam Balkon</span>
            </figcaption>
          </figure>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-0.5 h-8 bg-[#e85d14]/60" />
          <svg viewBox="0 0 20 20" fill="#e85d14" className="w-4 h-4 opacity-60">
            <path d="M10 14l-5-5h10z" />
          </svg>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="bg-[#e85d14] py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-white/30">
            {STATS.map((s) => (
              <div key={s.label} className="text-center px-6">
                <div className="font-[Barlow_Condensed,sans-serif] font-900 text-4xl text-white">{s.value}</div>
                <div className="text-[#0f1117] text-xs uppercase tracking-widest mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="hizmetler" className="py-28 bg-[#0f1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#e85d14]" />
            <span className="text-[#e85d14] text-xs tracking-[0.3em] uppercase font-semibold">Ne Yapıyoruz</span>
          </div>
          <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-5xl md:text-6xl uppercase text-white mb-16">
            Hizmetlerimiz
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className="bg-[#1a1f2e] p-8 group hover:bg-[#1e2435] transition-colors duration-300 flex flex-col gap-6"
              >
                <div className="text-[#e85d14] group-hover:scale-110 transition-transform duration-300 w-fit">
                  {s.icon}
                </div>
                <div>
                  <h3 className="font-[Barlow_Condensed,sans-serif] font-700 text-2xl uppercase text-white mb-3">
                    {s.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{s.desc}</p>
                </div>
                <a href={["/aluminyum-sistemleri", "/pvc-kapi-pencere", "/cam-kapi", "/cam-balkon", "/kupeste", "/dusakabin", "/sineklik"][i]} className="text-[#e85d14] text-sm font-semibold hover:text-white">{s.title} hakkında bilgi alın →</a>
                <div className="mt-auto">
                  <div className="w-0 h-0.5 bg-[#e85d14] group-hover:w-full transition-all duration-400" />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-6 mt-8 text-sm">
            <a href="/pimapen-tamiri" className="text-[#e85d14] hover:text-white">Pimapen tamiri ve PVC pencere ayarı →</a>
            <a href="/celik-kapi" className="text-[#e85d14] hover:text-white">Çelik kapı sistemleri →</a>
            <a href="#iletisim" className="text-[#e85d14] hover:text-white">İletişim ve ücretsiz keşif →</a>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="hakkimizda" className="py-28 bg-[#1a1f2e]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 [&>*]:min-w-0 items-center">
            <div className="relative">
              <div className="bg-[#111722] overflow-hidden relative border border-white/5">
                <ProjectPhoto
                  src="/images/uygulamalar/corlu-aluminyum-kis-bahcesi.webp"
                  alt="Çorlu'da AS YAPI tarafından uygulanan alüminyum profilli cam kış bahçesi"
                  width={1086}
                  height={1448}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#e85d14] p-6 hidden md:block">
                <div className="font-[Barlow_Condensed,sans-serif] font-900 text-5xl text-white leading-none">35</div>
                <div className="text-[#0f1117] text-xs uppercase tracking-widest mt-1">Yıllık Tecrübe</div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-0.5 bg-[#e85d14]" />
                <span className="text-[#e85d14] text-xs tracking-[0.3em] uppercase font-semibold">Biz Kimiz</span>
              </div>
              <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-5xl md:text-6xl uppercase text-white mb-6">
                AS YAPI PVC & Cam Kapı ve Pencere Sistemleri<br />Hakkında
              </h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                AS YAPI, 35 yılı aşkın tecrübesiyle Çorlu’da ölçü, sistem seçimi ve montaj hizmetleri sunar. Çorlu dışındaysanız konumunuzun uygunluğunu telefon veya WhatsApp üzerinden sorabilirsiniz.
              </p>
              <p className="text-slate-300 leading-relaxed mb-10">
                Alüminyum sistemlerden cam balkona, küpeşteden duşakabine, sineklikten cam kapıya kadar geniş ürün yelpazemizle hizmetinizdeyiz. Her projede müşteri memnuniyetini ve uzun ömürlü kaliteyi ön planda tutuyoruz.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  "Ücretsiz Keşif & Ölçüm",
                  "Çorlu Merkezli Hizmet",
                  "Ölçüye Uygun Çözümler",
                  "Haftanın 7 Günü İletişim",
                  "PVC Pencere Bakımı",
                  "Montaj ve Uygulama",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-[#e85d14] rounded-full flex-shrink-0" />
                    <span className="text-sm text-[#c8cdd8]">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── GALLERY ─── */}
      <section id="referanslar" className="py-28 bg-[#0f1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#e85d14]" />
            <span className="text-[#e85d14] text-xs tracking-[0.3em] uppercase font-semibold">Gerçek Uygulamalar</span>
          </div>
          <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-5xl md:text-6xl uppercase text-white mb-5">
            Uygulama Galerisi
          </h2>
          <p className="text-slate-300 leading-7 max-w-3xl mb-10">Cam balkon, duşakabin, PVC kapı ve pencere, sineklik, cam kapı ve kış bahçesinden seçilmiş gerçek AS YAPI uygulamaları.</p>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {projectImages.map((image) => (
              <figure key={image.src} className="break-inside-avoid mb-4 bg-[#1a1f2e] border border-white/5 overflow-hidden group">
                <ProjectPhoto src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" className="w-full h-auto group-hover:opacity-90 transition-opacity" />
                <figcaption className="px-4 py-3 flex items-center justify-between gap-4">
                  <a href={`${image.services[0]}#uygulama-fotograflari`} className="inline-flex items-center text-sm text-[#c8cdd8] underline underline-offset-4 hover:text-white">{image.label}</a>
                  <span className="text-xs text-[#e85d14] uppercase tracking-widest">Gerçek Uygulama</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 text-center"><a href="#iletisim" className="inline-block bg-[#e85d14] px-8 py-4 uppercase text-[#0f1117] text-sm font-semibold tracking-wider hover:bg-[#ff6b24]">Benzer bir uygulama için teklif alın</a></div>
        </div>
      </section>

      <section id="rehber" className="py-28 bg-[#0b0e14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-4"><div className="w-12 h-0.5 bg-[#e85d14]" /><span className="text-[#e85d14] text-xs tracking-[0.3em] uppercase font-semibold">Faydalı Bilgiler</span></div>
          <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-5xl md:text-6xl uppercase text-white mb-5">Çorlu Yapı Sistemleri Rehberi</h2>
          <p className="text-slate-300 leading-7 max-w-3xl mb-12">Cam balkon, duşakabin, sineklik, PVC pencere bakımı ve küpeşte seçimi hakkında karar vermenizi kolaylaştıran pratik içerikler.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.map((article, index) => (
              <a key={article.path} href={article.path} className="group bg-[#1a1f2e] border border-white/5 p-7 hover:border-[#e85d14]/50 transition-colors">
                <span className="text-[#e85d14] text-xs font-semibold tracking-widest">0{index + 1}</span>
                <h3 className="font-[Barlow_Condensed,sans-serif] font-700 text-2xl leading-tight mt-4 mb-3 group-hover:text-[#e85d14]">{article.label}</h3>
                <p className="text-slate-300 text-sm leading-6">{article.description}</p>
                <span className="inline-block text-[#e85d14] text-sm font-semibold mt-5">Rehberi okuyun →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="sss" className="py-28 bg-[#1a1f2e]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#e85d14]" />
            <span className="text-[#e85d14] text-xs tracking-[0.3em] uppercase font-semibold">Bilgi Alın</span>
          </div>
          <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-5xl md:text-6xl uppercase text-white mb-16">
            Sık Sorulan<br />Sorular
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {home.faq.map(({ question, answer }) => (
              <div key={question} className="bg-[#0f1117] p-8 border border-white/5 hover:border-[#e85d14]/30 transition-colors duration-300">
                <h3 className="font-[Barlow_Condensed,sans-serif] font-700 text-2xl text-white mb-3">{question}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BAND ─── */}
      <section className="py-20 bg-[#e85d14] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute font-[Barlow_Condensed,sans-serif] text-9xl font-900 uppercase text-white whitespace-nowrap"
              style={{ top: `${i * 80 - 20}px`, left: `${(i % 2) * -100}px`, letterSpacing: "0.3em" }}
            >
              AS YAPI PVC & Cam Kapı ve Pencere Sistemleri &nbsp; ÇORLU &nbsp; TEKİRDAĞ &nbsp;
            </div>
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-[Barlow_Condensed,sans-serif] font-900 text-5xl md:text-6xl uppercase text-white mb-4">
            Ücretsiz Keşif Randevusu Alın
          </h2>
          <p className="text-[#0f1117] mb-8 text-lg max-w-xl mx-auto">
            Uzman ekibimiz evinize gelsin, ölçüm yapsın ve size en uygun çözümü ücretsiz sunsun.
          </p>
          <a
            href="#iletisim"
            className="inline-block bg-white text-[#e85d14] font-bold px-10 py-4 uppercase tracking-wider text-sm hover:bg-[#0f1117] hover:text-white transition-colors duration-300"
          >
            Hemen Başvur
          </a>
        </div>
      </section>

      <section id="hizmet-bolgeleri" className="py-16 bg-[#1a1f2e]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-[Barlow_Condensed,sans-serif] font-bold text-4xl uppercase mb-5">Hizmet merkezimiz Çorlu</h2>
          <div className="grid md:grid-cols-2 gap-8 text-slate-300 leading-8">
            <div><h3 className="font-[Barlow_Condensed,sans-serif] text-2xl text-white mb-2">Çorlu'da keşif ve ölçüm</h3><p>Cam balkon, duşakabin, plise sineklik ve PVC sistemleri için keşif talebinizi doğrudan Çorlu merkezimize iletebilirsiniz. Mekânın ölçüsü ve ihtiyaçlarınız değerlendirildikten sonra uygulama kapsamı ve teklif netleştirilir.</p></div>
            <div><h3 className="font-[Barlow_Condensed,sans-serif] text-2xl text-white mb-2">Tekirdağ ve Trakya'dan talepler</h3><p>Ergene, Çerkezköy, Kapaklı, Süleymanpaşa ve diğer Tekirdağ ilçelerinden; Lüleburgaz, Kırklareli veya Edirne'den ulaşırken konumunuzu ve istediğiniz hizmeti paylaşın. Çorlu dışındaki adresler için hizmet ve keşif uygunluğu ayrıca teyit edilir; her bölge için montaj sözü verilmez.</p></div>
          </div>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center min-h-11 mt-6 text-[#25d366] font-semibold">Konumunuz için bilgi alın →</a>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="iletisim" className="py-28 bg-[#0f1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 [&>*]:min-w-0">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-0.5 bg-[#e85d14]" />
                <span className="text-[#e85d14] text-xs tracking-[0.3em] uppercase font-semibold">Bize Ulaşın</span>
              </div>
              <h2 className="font-[Barlow_Condensed,sans-serif] font-800 text-5xl md:text-6xl uppercase text-white mb-8">
                İletişim
              </h2>

              <div className="space-y-4 mb-10">
                {/* Phone cards with call + WhatsApp options */}
                {PHONES.map((p, idx) => (
                  <div key={p.tel} className="relative phone-popup">
                    <button
                      aria-expanded={activePhone === idx}
                      onClick={() => setActivePhone(activePhone === idx ? null : idx)}
                      className="w-full flex items-center gap-4 group text-left"
                    >
                      <div className="w-10 h-10 bg-[#e85d14]/15 flex items-center justify-center text-[#e85d14] flex-shrink-0 group-hover:bg-[#e85d14] group-hover:text-white transition-colors">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.59A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006.94 6.94l1.41-1.41a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-xs text-slate-300 uppercase tracking-widest mb-0.5">{p.label}</div>
                        <div className={idx === 0 ? "text-[#ff8b4f] text-2xl font-bold" : "text-white text-lg font-semibold"}>{p.number}</div>
                      </div>
                      <svg viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 text-[#e85d14] ml-auto transition-transform ${activePhone === idx ? "rotate-180" : ""}`}>
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    {activePhone === idx && (
                      <div className="mt-2 ml-14 flex gap-2 phone-popup">
                        <a
                          href={`tel:${p.tel}`}
                          className="flex-1 bg-[#262c3e] border border-white/10 text-white text-xs py-2.5 px-3 flex items-center justify-center gap-2 hover:bg-[#e85d14] hover:border-[#e85d14] transition-colors font-medium"
                        >
                          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                          Ara
                        </a>
                        <a
                          href={whatsappUrl()}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 bg-[#25d366]/10 border border-[#25d366]/30 text-[#25d366] text-xs py-2.5 px-3 flex items-center justify-center gap-2 hover:bg-[#25d366] hover:text-white transition-colors font-medium"
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /><path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.553 4.103 1.522 5.827L.057 23.882l6.219-1.433A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.788 9.788 0 01-4.99-1.368l-.357-.212-3.696.852.88-3.574-.233-.369A9.818 9.818 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
                          </svg>
                          WhatsApp
                        </a>
                      </div>
                    )}
                  </div>
                ))}

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#e85d14]/15 flex items-center justify-center text-[#e85d14] flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-slate-300 uppercase tracking-widest mb-1">E-posta</div>
                    <a href="mailto:55asyapi@gmail.com" className="text-white font-medium hover:text-[#e85d14] transition-colors">55asyapi@gmail.com</a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#e85d14]/15 flex items-center justify-center text-[#e85d14] flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-slate-300 uppercase tracking-widest mb-1">Adres</div>
                    <div className="text-white font-medium">{CONTACT.address}</div>
                    <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-block text-[#e85d14] text-sm mt-2 hover:text-white">Google Haritalar'da yol tarifi alın →</a>
                  </div>
                </div>
              </div>

              <div className="border border-white/5 p-6 bg-[#1a1f2e]">
                <div className="text-xs text-[#e85d14] uppercase tracking-widest mb-2">Çalışma Saatleri</div>
                <div className="text-white font-medium">{HOURS.days} · Haftanın 7 günü</div>
                <div className="text-slate-300 text-sm">{HOURS.display}</div>
              </div>
            </div>

            <div>
              {submitted ? (
                <div role="status" className="h-full flex items-center justify-center bg-[#1a1f2e] border border-[#e85d14]/30 p-12 text-center">
                  <div>
                    <div className="w-16 h-16 bg-[#e85d14] mx-auto mb-6 flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="w-8 h-8">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 className="font-[Barlow_Condensed,sans-serif] font-700 text-3xl text-white uppercase mb-3">
                      Talebiniz Hazırlandı
                    </h3>
                    <p className="text-slate-300">E-posta uygulamanıza geçiş istendi. Bu bildirim gönderim onayı değildir; talebinizi iletmek için açılan e-postayı gönderin. Form taslağı, tarayıcınız izin veriyorsa yalnızca bu cihazda saklanır.</p>
                    <div className="flex flex-wrap justify-center gap-4 mt-5">
                      <button type="button" onClick={() => setSubmitted(false)} className="min-h-11 border border-white/30 px-4">Forma dön</button>
                      <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center px-4 bg-[#25d366] text-[#0f1117] font-semibold">WhatsApp ile iletişime geç</a>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-[#1a1f2e] p-8 border border-white/5 space-y-5">
                  <h3 className="font-[Barlow_Condensed,sans-serif] font-700 text-2xl text-white uppercase mb-2">
                    Ücretsiz Keşif Formu
                  </h3>
                  <p className="text-sm text-slate-300">Form, e-posta uygulamanızda bir talep hazırlar; otomatik gönderim yapmaz. Gönder düğmesine e-posta uygulamanızdan basmanız gerekir. Taslağınız yalnızca bu tarayıcıda saklanır.</p>
                  {formError && <p id="contact-error" role="alert" className="text-sm text-red-200">{formError}</p>}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="text-sm text-slate-300 uppercase tracking-widest block mb-2">Ad Soyad *</label>
                      <input
                        id="contact-name"
                        aria-label="Ad Soyad"
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#262c3e] border border-white/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#e85d14] transition-colors"
                        placeholder="Adınız Soyadınız"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="text-sm text-slate-300 uppercase tracking-widest block mb-2">Telefon *</label>
                      <input
                        id="contact-phone"
                        aria-label="Telefon"
                        aria-invalid={!!formError}
                        aria-describedby={formError ? "contact-error" : "phone-help"}
                        inputMode="tel"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#262c3e] border border-white/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#e85d14] transition-colors"
                        placeholder="05XX XXX XX XX"
                      />
                      <p id="phone-help" className="text-sm text-slate-300 mt-2">Örnek: 0532 386 00 57 veya +90 532 386 00 57</p>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-service" className="text-sm text-slate-300 uppercase tracking-widest block mb-2">Hizmet</label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-[#262c3e] border border-white/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#e85d14] transition-colors"
                    >
                      <option value="">Hizmet Seçin</option>
                      {SERVICE_OPTIONS.map(({ path, label }) => <option key={path}>{label}</option>)}
                      <option>Diğer</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="text-sm text-slate-300 uppercase tracking-widest block mb-2">Mesaj</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#262c3e] border border-white/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#e85d14] transition-colors resize-none"
                      placeholder="Projeniz hakkında kısaca bilgi verin..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#e85d14] text-[#0f1117] font-semibold py-4 uppercase tracking-wider text-sm hover:bg-[#ff6b24] transition-colors duration-200"
                  >
                    Keşif Talebini E-postada Hazırla
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      </main>
      <footer className="bg-[#0a0d13] border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-[#e85d14] flex items-center justify-center font-[Barlow_Condensed,sans-serif] font-900 text-white text-sm">
                  AS
                </div>
                <div>
                  <div className="font-[Barlow_Condensed,sans-serif] font-800 text-lg tracking-widest text-white">AS YAPI PVC & Cam Kapı ve Pencere Sistemleri</div>
                  <div className="text-xs tracking-[0.2em] text-[#e85d14] uppercase">Çorlu / Tekirdağ</div>
                </div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Çorlu merkezli olarak cam balkon, PVC kapı pencere, duşakabin, sineklik, küpeşte, cam kapı ve alüminyum sistemleri için ölçü ve uygulama hizmeti sunuyoruz.
              </p>
            </div>

            <div>
              <div className="text-xs text-[#e85d14] uppercase tracking-widest mb-4">Hizmetler</div>
              <ul className="space-y-2">
                {pages.map((s) => (
                  <li key={s.path}>
                    <a href={s.path} className="text-slate-300 text-sm hover:text-white transition-colors">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs text-[#e85d14] uppercase tracking-widest mb-4">İletişim</div>
              <div className="space-y-2 text-slate-300 text-sm">
                <a href={`tel:${PRIMARY_PHONE}`} className="block hover:text-white transition-colors">{CONTACT.primary.number} · Ana hat</a>
                <a href={`tel:${CONTACT.secondary.tel}`} className="block min-h-11">{CONTACT.secondary.number} · İkinci hat</a>
                <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="block min-h-11 text-[#25d366]">WhatsApp · {CONTACT.primary.number}</a>
                <p>{CONTACT.address}</p>
                <p>{HOURS.days}: {HOURS.display} · Haftanın 7 günü</p>
                <a href="mailto:55asyapi@gmail.com" className="block hover:text-white transition-colors">55asyapi@gmail.com</a>
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className="block hover:text-white transition-colors">Google Haritalar yol tarifi</a>
                <div>Çorlu / Tekirdağ</div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-slate-300 text-xs">© 2026 AS YAPI PVC & Cam Kapı ve Pencere Sistemleri. Tüm hakları saklıdır.</div>
            <div className="text-slate-300 text-xs">www.asyapii.com</div>
          </div>
        </div>
      </footer>
      <MobileActions />
    </div>
  );
}
