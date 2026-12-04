import '@fontsource-variable/geist';
import './style.css';
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';

type Item = {
  company: string;
  title: string;
  role: string;
  date: string;
  description: string;
  focus: string[];
  impact: string[];
  phone: 'green' | 'sports' | 'pmb' | 'tempo' | 'anugerah' | 'runway' | 'resume' | 'home' | 'branova';
  url: string;
};

type Lang = 'en' | 'id';
type Theme = 'light' | 'dark';
type ContributionDay = { date: string; count: number; level: number };

const profile = {
  name: 'Bintang Hari Kahono',
  handle: 'harikahono',
  tagline: 'builder · systems · product tooling',
  line: 'I like to build something.',
  github: 'https://github.com/harikahono',
  linkedin: 'https://www.linkedin.com/in/kahonokun777/',
  email: 'kahonokun@gmail.com',
};
const profileId = { ...profile, tagline: 'pengembang · sistem · produk digital', line: 'Saya suka membangun sesuatu.' };

const work: Item[] = [
  { company: 'SEIRIS', title: 'Dynamic Equity Management Platform', role: 'Full-stack Developer', date: 'Final-year academic project', description: 'A full-stack web application that automates equity allocation for student startup teams using the Slicing Pie model, solving undocumented or unfair early-stage equity splits.', focus: ['Laravel 12', 'React 19', 'PostgreSQL', 'Pusher real-time collaboration'], impact: ['Balanced academic rigor with production-quality engineering', 'Designed UML and FSM diagrams, then shipped a working real-time system solo'], phone: 'green', url: 'https://seiris.codiroom.tech/' },
  { company: 'Z4 Foundation', title: 'Web3 Agricultural Land Investment Platform', role: 'Frontend Developer', date: 'Community Web3 pilot', description: 'A Web3 platform on Solana that fractionalizes agricultural land ownership, opening land investment to smaller-scale investors through blockchain-based smart contracts.', focus: ['Next.js 16', 'React 19 + Tailwind v4', 'Solana wallet adapter', 'Framer Motion + GSAP'], impact: ['Built investor-facing flows for blockchain-backed land assets', 'Translated a complex Web3 concept into a clearer product interface'], phone: 'sports', url: 'https://z4foundation.io/' },
  { company: 'PMB PKU-MI', title: 'New Student Admission System', role: 'Frontend Developer', date: 'Institutional team project', description: 'An end-to-end admission platform for the Ulama Education Program at Istiqlal Mosque Jakarta — covering the full S2/S3 lifecycle: registration, documents, verification, Zoom interviews, and results across Regular and LOA tracks.', focus: ['Next.js 16', 'Laravel 12 REST API', 'MySQL', 'RBAC + queue workers'], impact: ['Automated 11 application statuses through a state-machine workflow', 'Paperless operations: PDF invitations, LOA letters, and Excel exports'], phone: 'pmb', url: 'https://pmbpku.istiqlal.or.id/' },
  { company: 'Ola-ATK', title: 'Stationery Retail SaaS', role: 'Full-stack Developer', date: 'Retail operations platform', description: 'A SaaS platform for managing stationery store operations — inventory, sales, and admin — with a React-based admin dashboard.', focus: ['Express', 'TypeScript', 'Prisma', 'MySQL'], impact: ['Built admin workflows around inventory, sales, and store operations', 'Connected backend data models with a practical dashboard experience'], phone: 'tempo', url: 'https://ola.codiroom.tech/' },
  { company: 'Anugerah Printer', title: 'Company Profile Website', role: 'Frontend Developer', date: 'Printing business website', description: 'Static company profile website for a Jakarta printing business with service pages, portfolio filtering, WhatsApp quote intake, and location details.', focus: ['Vanilla HTML/CSS/JavaScript', 'Tailwind CDN', 'Static MPA architecture', 'WhatsApp quote flow', 'Portfolio gallery + lightbox', 'Leaflet map', 'Local SEO metadata'], impact: ['Built a clearer service-first website for printing customers', 'Added portfolio filtering to showcase different print categories', 'Improved inquiry flow with direct WhatsApp quote requests'], phone: 'anugerah', url: 'https://anugerahprinter.com/' },
  { company: 'wtf-bro', title: 'CLI Safety Net for AI-Assisted Coding', role: 'Individual project', date: 'Self-initiated', description: 'A command-line tool that gives an instant undo when an AI coding agent damages a codebase — tiered rollback levels, automatic backups, and audit logging before destructive actions.', focus: ['Node 18 + TypeScript', 'tsup build', 'Clack prompts', 'cross-spawn'], impact: ['Designed safety-critical CLI UX', 'Researched risky-change detection for dependency shifts and schema drift'], phone: 'runway', url: 'https://www.npmjs.com/package/wtf-bro' },
  { company: 'BRANOVA', title: 'Botanical Hair Tonic Storefront', role: 'Frontend Developer', date: 'Product competition build', description: 'A product storefront for a rice-bran hair tonic — variant catalog, cart, and a checkout simulation that hands off to WhatsApp or Shopee instead of pretending to process money, with a claim-safe copy system behind it.', focus: ['Next.js 16 static export', 'React 19 + Tailwind v4', 'ID/EN toggle', 'Multi-currency checkout with live FX + fallback'], impact: ['Built variant, cart, and checkout flows that stop at WhatsApp/Shopee by design', 'Applied an evidence-first copy rule: every number on screen traces back to the product spec'], phone: 'branova', url: 'https://branova-hair.vercel.app/' },
];

const workId: Item[] = [
  { ...work[0], date: 'Proyek akhir akademik', description: 'Aplikasi web full-stack yang mengotomatiskan pembagian ekuitas untuk tim startup mahasiswa dengan model Slicing Pie — menjawab masalah saham awal yang tidak terdokumentasi atau tidak adil.', impact: ['Menyeimbangkan ketelitian akademik dengan kualitas engineering produksi', 'Merancang diagram UML dan FSM, lalu meluncurkan sistem real-time secara mandiri'] },
  { ...work[1], date: 'Pilot Web3 komunitas', description: 'Platform Web3 di Solana yang memecah kepemilikan lahan pertanian menjadi bagian kecil, membuka investasi lahan untuk investor skala kecil lewat smart contract.', focus: ['Next.js 16', 'React 19 + Tailwind v4', 'Solana wallet adapter', 'Framer Motion + GSAP'], impact: ['Membangun alur investor untuk aset lahan berbasis blockchain', 'Menerjemahkan konsep Web3 yang kompleks menjadi antarmuka produk yang lebih jelas'] },
  { ...work[2], date: 'Proyek tim institusi', description: 'Platform penerimaan end-to-end untuk Program Pendidikan Kader Ulama Masjid Istiqlal Jakarta — mengelola seluruh siklus penerimaan S2/S3: registrasi, dokumen, verifikasi, wawancara Zoom, dan pengumuman hasil untuk jalur Reguler dan LOA.', focus: ['Next.js 16', 'Laravel 12 REST API', 'MySQL', 'RBAC + queue workers'], impact: ['Mengotomatiskan 11 status pendaftaran lewat workflow state machine', 'Operasional paperless: undangan PDF, surat LOA, dan ekspor Excel'] },
  { ...work[3], description: 'Platform SaaS untuk mengelola operasional toko alat tulis — inventaris, penjualan, dan admin — dengan dashboard admin berbasis React.', impact: ['Membangun alur admin untuk inventaris, penjualan, dan operasional toko', 'Menghubungkan model data backend dengan dashboard yang praktis dipakai'] },
  { ...work[4], date: 'Website bisnis percetakan', description: 'Website company profile statis untuk bisnis percetakan Jakarta dengan halaman layanan, filter portfolio, quote WhatsApp, dan detail lokasi.', focus: ['Vanilla HTML/CSS/JavaScript', 'Tailwind CDN', 'Arsitektur MPA statis', 'Alur quote WhatsApp', 'Galeri portfolio + lightbox', 'Leaflet map', 'Metadata SEO lokal'], impact: ['Membuat website layanan percetakan yang lebih jelas untuk calon pelanggan', 'Menambahkan filter portfolio untuk menampilkan kategori hasil cetak', 'Mempermudah alur inquiry lewat request quote langsung ke WhatsApp'] },
  { ...work[5], description: 'Perkakas command-line yang memberi tombol undo instan saat agen coding AI merusak codebase — rollback bertingkat, backup otomatis, dan audit log sebelum aksi destruktif.', focus: ['Node 18 + TypeScript', 'tsup build', 'Clack prompts', 'cross-spawn'], impact: ['Merancang UX CLI untuk skenario yang kritis terhadap keamanan', 'Meneliti deteksi perubahan berisiko seperti dependency shift dan schema drift sebelum menimbulkan kerusakan'] },
  { ...work[6], date: 'Proyek lomba inovasi produk', description: 'Etalase produk hair tonic berbahan bekatul — katalog varian, keranjang, dan simulasi checkout yang diserahkan ke WhatsApp atau Shopee, bukan memproses uang sungguhan, dengan sistem copy yang menjaga batas klaim.', focus: ['Next.js 16 static export', 'React 19 + Tailwind v4', 'Toggle ID/EN', 'Checkout multi-mata uang dengan kurs live + fallback'], impact: ['Membangun alur varian, keranjang, dan checkout yang berhenti di WhatsApp/Shopee sesuai desain', 'Menerapkan aturan copy berbasis bukti: setiap angka di layar bisa ditelusuri ke spesifikasi produk'] },
];

const label = {
  en: { contact: 'Contact', work: 'Work', resume: 'Resume', description: 'Description', focus: 'Focus', impact: 'Impact', link: 'Link', visit: 'Visit project ↗', openTo: 'Open to', roles: ['Frontend · Web · Fullstack', 'Internship · Freelance · Full-time'], headline: 'Build first. Make it make sense.', roleLine: 'Frontend, web, and fullstack developer in Tangerang, Indonesia.', subline: 'I turn rough ideas into usable systems, products, and interfaces.', resumes: [{ label: 'ATS', title: 'Clean resume', detail: 'Plain, scanner-safe, built for HR systems and job portals.', cta: 'Download ↓', href: '/BintangHariKahono_CV_Academy.pdf' }, { label: 'Creative', title: 'Portfolio CV', detail: 'Editorial version for founders, design leads, and direct shares.', cta: 'Download ↓', href: '/BintangHariKahono_Portfolio_Academy.pdf' }], emailSubject: 'Interested in your work — [Name / Company]', emailBody: 'Hi Bintang,\n\nI’m interested in your work and would like to invite you to discuss [role / project] at [company].\n\nWould you be open to a quick conversation?\n\nThank you,\n[Name]' },
  id: { contact: 'Kontak', work: 'Proyek', resume: 'Resume', description: 'Deskripsi', focus: 'Fokus', impact: 'Hasil', link: 'Tautan', visit: 'Lihat proyek ↗', openTo: 'Terbuka untuk', roles: ['Frontend · Web · Fullstack', 'Magang · Freelance · Penuh waktu'], headline: 'Dari ide mentah menjadi produk yang siap dipakai.', roleLine: 'Pengembang frontend, web, dan fullstack di Tangerang, Indonesia.', subline: 'Saya mengubah ide mentah menjadi sistem, produk, dan antarmuka yang siap dipakai.', resumes: [{ label: 'ATS', title: 'Resume bersih', detail: 'Polos, aman untuk ATS, cocok untuk sistem HR dan portal loker.', cta: 'Unduh ↓', href: '/BintangHariKahono_CV_Academy.pdf' }, { label: 'Creative', title: 'CV Portofolio', detail: 'Versi editorial untuk founder, design lead, dan kiriman langsung.', cta: 'Unduh ↓', href: '/BintangHariKahono_Portfolio_Academy.pdf' }], emailSubject: 'Tertarik dengan hasil kerja kamu — [Nama / Perusahaan]', emailBody: 'Halo Bintang,\n\nAku tertarik sama hasil kerjamu dan ingin mengajak kamu [diskusi / interview / kolaborasi] untuk [posisi / proyek] di [perusahaan].\n\nBoleh minta waktu untuk ngobrol lebih lanjut?\n\nTerima kasih,\n[Nama]' },
};

const mailto = (copy: typeof label.en) => `mailto:${profile.email}?subject=${encodeURIComponent(copy.emailSubject)}&body=${encodeURIComponent(copy.emailBody)}`;

const sections: (Item | null)[] = [null, ...work, null];
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function useDeck(max: number, disabled = false) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const indexRef = useRef(0);
  const lock = useRef(0);
  const touchY = useRef(0);
  const wheel = useRef({ delta: 0, timer: 0 });
  const go = (next: number) => { const c = Math.max(0, Math.min(max, next)); setDir(c >= indexRef.current ? 1 : -1); indexRef.current = c; setIndex(c); };
  const step = (d: number) => {
    if (disabled || matchMedia('(max-width: 1023px)').matches) return;
    const now = Date.now();
    if (now - lock.current < 750) return;
    lock.current = now;
    setDir(d >= 0 ? 1 : -1);
    setIndex(current => { const c = Math.max(0, Math.min(max, current + d)); indexRef.current = c; return c; });
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) step(1); if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) step(-1); };
    const wheelEvent = (e: WheelEvent) => {
      if (matchMedia('(max-width: 1023px)').matches) return;
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      wheel.current.delta += dy;
      window.clearTimeout(wheel.current.timer);
      wheel.current.timer = window.setTimeout(() => { wheel.current.delta = 0; }, 200);
      if (Math.abs(wheel.current.delta) < 60) return;
      step(Math.sign(wheel.current.delta));
      wheel.current.delta = 0;
    };
    const start = (e: TouchEvent) => { touchY.current = e.touches[0]?.clientY ?? 0; };
    const end = (e: TouchEvent) => { const dy = touchY.current - (e.changedTouches[0]?.clientY ?? touchY.current); if (Math.abs(dy) > 42) step(Math.sign(dy)); };
    addEventListener('keydown', key); addEventListener('wheel', wheelEvent, { passive: true }); addEventListener('touchstart', start, { passive: true }); addEventListener('touchend', end, { passive: true });
    return () => { removeEventListener('keydown', key); removeEventListener('wheel', wheelEvent); removeEventListener('touchstart', start); removeEventListener('touchend', end); };
  }, [max]);

  return { index, go, dir };
}

function App() {
  const [lang, setLang] = useState<Lang>(() => typeof window === 'undefined' ? 'en' : localStorage.getItem('lang') === 'id' ? 'id' : 'en');
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#141412' : '#f5f4f1');
    document.documentElement.classList.add('theme-anim');
    const t = window.setTimeout(() => document.documentElement.classList.remove('theme-anim'), 300);
    return () => window.clearTimeout(t);
  }, [theme]);
  // ponytail: 16KB, biar toggle tema pertama ga kedip
  useEffect(() => { const i = new Image(); i.src = '/imacdark.webp'; }, []);
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const fn = (e: MediaQueryListEvent) => { if (!localStorage.getItem('theme')) setTheme(e.matches ? 'dark' : 'light'); };
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);
  const { index, go, dir } = useDeck(sections.length - 1, !!preview);
  const deckAnim = dir >= 0 ? 'deck-down' : 'deck-up';
  const items = lang === 'id' ? workId : work;
  const item = index > 0 && index <= items.length ? items[index - 1] : null;
  const copy = label[lang];
  const bio = lang === 'id' ? profileId : profile;
  const switchLang = () => setLang(current => { const next = current === 'en' ? 'id' : 'en'; localStorage.setItem('lang', next); return next; });
  const toggleTheme = () => setTheme(current => { const next = current === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', next); return next; });
  return <main className="min-h-dvh bg-stone text-ink antialiased lg:h-dvh lg:overflow-hidden">
    <div className="top-toggles"><ThemeToggle theme={theme} onClick={toggleTheme} /><LangToggle lang={lang} onClick={switchLang} /></div>
    <MobilePage lang={lang} theme={theme} onPreview={setPreview} />
    <div className="mx-auto hidden h-full max-w-[1440px] grid-cols-[240px_minmax(300px,1fr)_360px] px-16 py-7 lg:grid">
      <Sidebar index={index} go={go} lang={lang} />
      <section className="grid place-items-center overflow-hidden py-0"><div key={`c-${index}`} className={`grid place-items-center ${deckAnim}`}>{item ? <ImacMockup mode={item.phone} label={`${item.company} — ${item.title}`} theme={theme} /> : index === 0 ? <ContributionGraph lang={lang} /> : <Phone mode="resume" />}</div></section>
      <section className="relative flex items-center overflow-hidden"><div key={`d-${index}`} className={`w-full ${deckAnim}`}><Detail index={index} item={item} copy={copy} bio={bio} onPreview={setPreview} /></div></section>
    </div>
    <PdfModal src={preview} onClose={() => setPreview(null)} lang={lang} />
  </main>;
}

function LinkedinBanner() {
  return <main className="linkedin-banner-wrap bg-stone text-ink antialiased">
    <section className="linkedin-banner" aria-label="LinkedIn banner">
      <div className="banner-copy">
        <p className="banner-kicker">@{profile.handle}</p>
        <h1>{profile.name}</h1>
        <p>{profile.tagline}</p>
      </div>
      <div className="banner-statement">
        <p>Build first.<br/>Make it make sense.</p>
        <span>{profile.github.replace('https://', '')}</span>
      </div>
      <div className="banner-graph" aria-hidden="true">
        {fallbackDays.slice(-196).map(day => <i key={day.date} data-level={day.level} />)}
      </div>
    </section>
  </main>;
}

function LangToggle({ lang, onClick }: { lang: Lang; onClick: () => void }) {
  return <button className="lang-toggle" onClick={onClick} aria-label="Switch language"><span className={lang === 'en' ? 'active' : ''}>EN</span><i>/</i><span className={lang === 'id' ? 'active' : ''}>ID</span></button>;
}

function ThemeToggle({ theme, onClick }: { theme: Theme; onClick: () => void }) {
  return <button className="theme-toggle" onClick={onClick} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
    {theme === 'dark'
      ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" /></svg>
      : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 13.2A8.2 8.2 0 0 1 10.8 4 8.2 8.2 0 1 0 20 13.2Z" /></svg>}
  </button>;
}

function MobilePage({ lang, theme, onPreview }: { lang: Lang; theme: Theme; onPreview: (href: string) => void }) {
  const items = lang === 'id' ? workId : work;
  const bio = lang === 'id' ? profileId : profile;
  const copy = label[lang];
  return <div className="mobile-page w-full px-5 py-5 lg:hidden">
    <header className="sticky top-0 z-20 -mx-5 border-b border-ink/5 bg-stone/88 px-5 py-4 backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div><h1 className="text-[20px] font-semibold leading-none tracking-[-.03em]">{bio.name}</h1><p className="mt-1 text-[13px] text-muted">{bio.tagline}</p><p className="mt-1 text-[13px] text-muted">Tangerang, Indonesia</p></div>
        <a className="text-[13px] text-ink underline decoration-faint underline-offset-4" href="#resume">{copy.contact}</a>
      </div>
      <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 text-[12px] text-muted" aria-label="Mobile sections">
        {items.map((item) => <a key={item.title} className="shrink-0 rounded-full bg-card px-3 py-1.5" href={`#${slug(item.company)}`}>{item.company}</a>)}
        <a className="shrink-0 rounded-full bg-card px-3 py-1.5" href="#resume">{copy.resume}</a>
      </nav>
    </header>
    <section className="mobile-hero py-12"><Detail index={0} item={null} copy={copy} bio={bio} onPreview={onPreview} /><ContributionGraph lang={lang} /></section>
    {items.map((item, i) => <article id={slug(item.company)} key={item.title} className="scroll-mt-28 border-t border-ink/8 py-10">
      <MobileProjectPreview index={i + 1} item={item} />
      <div className="mb-8 grid place-items-center"><ImacMockup mode={item.phone} label={`${item.company} — ${item.title}`} theme={theme} /></div>
      <Detail index={i + 1} item={item} copy={copy} bio={bio} onPreview={onPreview} />
    </article>)}
    <section id="resume" className="scroll-mt-28 border-t border-ink/8 py-10">
      <Detail index={sections.length - 1} item={null} copy={copy} bio={bio} onPreview={onPreview} />
    </section>
  </div>;
}

function MobileProjectPreview({ index, item }: { index: number; item: Item }) {
  return <div className="mobile-project mb-8 ease-page">
    <div className="flex items-start justify-between gap-5"><p>{`{0${index}}`}</p><span>{item.role}</span></div>
    <h2><a href={item.url} target="_blank" rel="noreferrer">{item.company}</a></h2>
    <h3>{item.title}</h3>
    <div>{item.focus.slice(0, 3).map(value => <span key={value}>{value}</span>)}</div>
  </div>;
}

function Sidebar({ index, go, lang }: { index: number; go: (i: number) => void; lang: Lang }) {
  const bio = lang === 'id' ? profileId : profile;
  const copy = label[lang];
  const items = lang === 'id' ? workId : work;
  const navRef = useRef<HTMLElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const checkScroll = () => {
    const el = navRef.current;
    setCanScroll(!!el && el.scrollTop + el.clientHeight < el.scrollHeight - 4);
  };
  useEffect(() => { checkScroll(); addEventListener('resize', checkScroll); return () => removeEventListener('resize', checkScroll); }, [lang]);
  return <aside className="relative z-10 flex h-full min-h-0 flex-col text-[13px]">
    <div className="space-y-10">
      <div className="hidden lg:block"><h1 className="ease-text text-2xl font-semibold leading-none">{bio.name}</h1><p className="ease-text mt-2 text-muted">{bio.tagline}</p><p className="ease-text mt-1 text-muted">Tangerang, Indonesia</p></div>
      <div className="flex gap-2 pt-1" aria-label="Section navigation">{sections.map((_, i) => <button key={i} aria-label={`Go to section ${i + 1}`} onClick={() => go(i)} className={`h-[2px] rounded-full transition-[width,opacity,background-color] duration-200 ease-out active:scale-95 ${i === index ? 'w-9 bg-ink' : 'w-4 bg-faint hover:bg-muted'}`} />)}</div>
    </div>
    <div className={`sidebar-nav-wrap mt-10 min-h-0 flex-1${canScroll ? ' has-scroll' : ''}`}>
      <nav ref={navRef} onScroll={checkScroll} onWheel={e => e.stopPropagation()} className="sidebar-nav space-y-6 md:space-y-5">
          <button onClick={() => go(0)} className={`block space-y-1 text-left ease-text ${index === 0 ? 'opacity-100' : 'opacity-45 hover:opacity-80'}`} aria-label="Go to intro"><p className="font-medium text-ink">{bio.name}</p><p className="text-muted">{copy.work}</p></button>
          {items.map((item, i) => <button key={item.title} onClick={() => go(i + 1)} aria-label={`Open details for ${item.company} ${item.title}`} aria-expanded={index === i + 1} className={`block text-left transition-[opacity,transform] duration-200 ease-out active:scale-[0.97] ${index === i + 1 ? 'translate-x-0 opacity-100' : 'opacity-45 hover:opacity-80 lg:translate-x-0'}`}><p className="text-ink">{item.company}</p><p className="text-muted">{item.title}</p></button>)}
          <button onClick={() => go(sections.length - 1)} className={`block space-y-1 pt-1 text-left transition-[opacity,transform] duration-200 ease-out active:scale-[0.97] ${index === sections.length - 1 ? 'opacity-100' : 'opacity-45 hover:opacity-80'}`}><p className="text-ink">{copy.resume}</p><p className="text-muted">ATS + Creative</p></button>
      </nav>
      <span className={`sidebar-scroll-hint${canScroll ? ' show' : ''}`} aria-hidden="true">⌄</span>
    </div>
    <p className="hidden text-xs text-faint lg:block">Designed &amp; built by hand</p>
  </aside>;
}

function Detail({ index, item, copy, bio, onPreview }: { index: number; item: Item | null; copy: typeof label.en; bio: typeof profile; onPreview: (href: string) => void }) {
  if (!item && index === 0) return <div className="w-full ease-page"><p className="text-[22px] font-semibold leading-tight">{copy.headline}</p><p className="mt-4 max-w-[290px] text-[17px] leading-snug text-muted">{bio.line} {copy.subline}</p><p className="mt-2 max-w-[290px] text-[15px] leading-snug text-muted">{copy.roleLine}</p></div>;
  if (!item) return <div className="w-full ease-page space-y-9 text-[14px]"><ResumeChoices items={copy.resumes} onPreview={onPreview} /><Group title={copy.openTo} values={copy.roles} /><div className="mb-6 grid grid-cols-[92px_1fr] items-start gap-5"><p className="text-muted">{copy.contact}</p><div className="flex items-center gap-3"><IconLink href={mailto(copy)} label="Gmail" icon="mail" /><IconLink href={profile.github} label="GitHub" icon="github" /><IconLink href={profile.linkedin} label="LinkedIn" icon="linkedin" /></div></div></div>;
  return <div key={item.title} className="w-full max-w-[340px] ease-page text-[13px] leading-snug">
    <h2 className="mb-6 flex justify-between text-[13px] font-normal text-ink"><span>{item.role}</span><span>{`{0${index}}`}</span></h2>
    <h3 className="mb-7 flex justify-between gap-5 text-[13px] font-normal"><a className="project-link font-medium" href={item.url} target="_blank" rel="noreferrer">{item.company}</a><span className="text-muted">{item.date}</span></h3>
    <Group title={copy.description} values={[item.description]} />
    <Group title={copy.focus} values={item.focus} />
    <Group title={copy.impact} values={item.impact} />
    <div className="mb-6 grid grid-cols-[92px_1fr] gap-5"><p className="text-muted">{copy.link}</p><a className="project-link" href={item.url} target="_blank" rel="noreferrer">{copy.visit}</a></div>
  </div>;
}

function Group({ title, values }: { title: string; values: string[] }) {
  return <div className="mb-6 grid grid-cols-[92px_1fr] gap-5"><p className="text-muted">{title}</p><div className="space-y-1.5">{values.map(v => <p key={v}>{v}</p>)}</div></div>;
}

function ResumeChoices({ items, onPreview }: { items: { label: string; title: string; detail: string; cta: string; href: string }[]; onPreview: (href: string) => void }) {
  return <div className="grid gap-3">{items.map(r => r.href
    ? <button key={r.label} className="resume-choice text-left" onClick={() => onPreview(r.href)}><span>{r.label}</span><b>{r.title}</b><p>{r.detail}</p><em>{r.cta}</em></button>
    : <div key={r.label} className="resume-choice soon" aria-disabled="true"><span>{r.label}</span><b>{r.title}</b><p>{r.detail}</p><em>{r.cta}</em></div>)}</div>;
}

function PdfModal({ src, onClose, lang }: { src: string | null; onClose: () => void; lang: Lang }) {
  useEffect(() => {
    if (!src) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    const lock = (e: TouchEvent) => e.preventDefault();
    addEventListener('keydown', key);
    addEventListener('touchmove', lock, { passive: false });
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', key); removeEventListener('touchmove', lock); document.body.style.overflow = prev; };
  }, [src, onClose]);
  if (!src) return null;
  const name = src.split('/').pop();
  const mobile = matchMedia('(max-width: 1023px)').matches;
  return <div className="pdf-overlay" onClick={onClose}>
    <div className="pdf-sheet" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Resume preview">
      <div className="pdf-bar">
        <span>{name}</span>
        <span><a href={src} target="_blank" rel="noreferrer">{lang === 'en' ? 'Open ↗' : 'Buka ↗'}</a><a href={src} download>{lang === 'en' ? 'Download ↓' : 'Unduh ↓'}</a><button onClick={onClose} aria-label="Close preview">✕</button></span>
      </div>
      {mobile ? <div className="pdf-mobile"><a href={src} target="_blank" rel="noreferrer">{lang === 'en' ? 'Open PDF in new tab ↗' : 'Buka PDF di tab baru ↗'}</a></div> : <iframe className="pdf-frame" src={src} title={name} />}
    </div>
  </div>;
}

function IconLink({ href, label, icon }: { href: string; label: string; icon: 'mail' | 'github' | 'linkedin' }) {
  return <a className="icon-link" href={href} aria-label={label} title={label} target="_blank" rel="noreferrer">
    {icon === 'mail' && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 6.2v11.6c0 .7-.5 1.2-1.2 1.2h-3.1V9.9l4.3-3.7ZM2.5 6.2 6.8 10v9H3.7c-.7 0-1.2-.5-1.2-1.2V6.2Zm14.7 3.8L12 14 6.8 10V5.7L12 9.7l5.2-4V10ZM2.5 6.2v-.1c0-1 .9-1.5 1.7-.9l2.6 2v2.8L2.5 6.2Zm19 0-4.3 3.8V7.2l2.6-2c.8-.6 1.7-.1 1.7.9v.1Z"/></svg>}
    {icon === 'github' && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.9 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A12 12 0 0 0 12 .5Z" /></svg>}
    {icon === 'linkedin' && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v12H3v-12Zm7 0h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6v6.3h-4v-5.6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.7h-4v-12Z" /></svg>}
  </a>;
}

function ContributionGraph({ lang }: { lang: Lang }) {
  const [days, setDays] = useState<ContributionDay[]>(fallbackDays);
  const [tooltip, setTooltip] = useState<{ quote: string; x: number; y: number; visible: boolean }>({ quote: '', x: 0, y: 0, visible: false });
  const wrapRef = useRef<HTMLDivElement>(null);
  const lastQuoteRef = useRef<string | null>(null);
  const cooldownRef = useRef(0);

  const total = days.reduce((sum, day) => sum + day.count, 0);
  const isHighActivity = total >= 150;

  const statusMessages = {
    en: {
      high: [
        "Deep in the zone, do not disturb",
        "Third coffee, first bug fixed",
        "Shipped before lunch, feeling unstoppable",
        "Refactoring at 3am and loving it",
        "Chasing a bug that doesn't exist",
        "Git log looking clean today",
        "Cursor's been moving nonstop for an hour",
        "Just pushed, fingers crossed",
        "On a roll, don't jinx it",
        "Whole day disappeared into this feature",
        "Four PRs merged before noon",
        "Finally cracked that race condition",
        "Terminal's been open since 6am",
        "Flow state activated, snacks nearby",
        "Tests green, mood green too",
        "Skipped breakfast for this commit streak",
        "Headphones on, world off",
        "Found the root cause, feels amazing",
        "Two features down, one to go",
        "This is the good kind of tired"
      ],
      medium: [
        "Few commits in, few more coffee breaks",
        "Making progress, slower than I'd like",
        "Half focused, half distracted by Slack",
        "Steady pace, nothing broken yet",
        "Chipping away at the backlog",
        "Some wins, some rabbit holes",
        "Bouncing between two tickets",
        "Decent morning, unclear afternoon",
        "Small wins add up eventually",
        "Distracted but still shipping",
        "One eye on code, one on lunch",
        "Getting there, just not fast",
        "Mixed bag of progress today",
        "In between deep work and small talk"
      ],
      low: [
        "Staring at the screen, nothing's happening",
        "Still on my first coffee, be patient",
        "Stuck in meetings all day",
        "Brain's fried, code can wait",
        "Haven't opened the editor yet, don't judge",
        "Taking the day slow on purpose",
        "Reading docs instead of writing code",
        "Everything's on pause right now",
        "Not proud of today's commit count",
        "Waiting for motivation to show up",
        "Browser has 30 tabs, none of them useful",
        "Today's a thinking day, not a coding day",
        "Existing, barely typing",
        "Rebooting my brain, please hold"
      ]
    },
    id: {
      high: [
        "Lagi fokus banget, jangan diganggu",
        "Kopi ketiga, bug pertama kelar",
        "Udah ngeship sebelum makan siang",
        "Refactor jam 3 pagi dan enjoy aja",
        "Ngoding tanpa nengok WA sejam lebih",
        "Git log rapi hari ini, jarang-jarang",
        "Baru push, semoga CI-nya lolos",
        "Lagi kenceng, jangan disemprot dulu",
        "Sehari full kelarin satu fitur doang",
        "Empat PR kelar sebelum siang",
        "Akhirnya nemu race condition-nya",
        "Terminal udah nyala dari jam 6",
        "Lagi flow, sambil ngemil",
        "Test hijau semua, mood juga ikut hijau",
        "Skip sarapan demi ngejar streak commit",
        "Headset nyala, dunia luar off dulu",
        "Nemu root cause-nya, lega banget",
        "Dua fitur kelar, satu lagi tinggal dikit",
        "Capek yang enak nih rasanya",
        "Lupa waktu gara-gara asik ngoding"
      ],
      medium: [
        "Beberapa commit, beberapa kali rehat kopi juga",
        "Progress jalan, tapi nggak secepet yang dibayangin",
        "Setengah fokus, setengah keganggu chat kerjaan",
        "Santai tapi jalan, belum ada yang rusak",
        "Nyicil backlog pelan-pelan",
        "Ada yang kelar, ada yang malah muter-muter debug",
        "Gantian antara dua tiket",
        "Pagi lumayan, siang belum jelas",
        "Progress kecil tapi lama-lama numpuk",
        "Keganggu tapi tetep jalan",
        "Sambil mikir makan siang, sambil ngoding",
        "Jalan sih, tapi nggak ngebut",
        "Hari ini campur-campur hasilnya",
        "Antara mode serius sama mode ngobrol"
      ],
      low: [
        "Mandangin layar doang, belum ada progress",
        "Kopi pertama belum abis, sabar ya",
        "Kejebak meeting dari pagi",
        "Otak udah lelet, ngoding nanti aja",
        "Belum buka editor, jangan judge dulu",
        "Emang lagi santai-santain hari ini",
        "Baca dokumentasi doang, belum nulis kode",
        "Semua lagi dipause dulu",
        "Nggak pede sama jumlah commit hari ini",
        "Nunggu mood dateng, belum nongol",
        "Tab browser 30, nggak ada yang guna",
        "Hari ini mikir doang, belum ngoding",
        "Ada tapi cuma numpang lewat",
        "Otak lagi restart, tunggu bentar"
      ]
    }
  };

  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${profile.handle}?y=last`)
      .then(response => response.ok ? response.json() : Promise.reject())
      .then(data => {
        const fetched = (data.contributions ?? []).map((day: { date: string; count: number; level?: number }) => ({ date: day.date, count: day.count, level: day.level ?? Math.min(4, day.count) }));
        if (fetched.length) setDays(fetched.slice(-364));
      })
      .catch(() => undefined);
  }, []);

  const getQuote = (level: number) => {
    let pool;
    if (total >= 150) pool = statusMessages[lang].high;
    else if (total >= 75) pool = statusMessages[lang].medium;
    else pool = statusMessages[lang].low;

    let quote = pool[Math.floor(Math.random() * pool.length)];
    const now = Date.now();
    if (quote === lastQuoteRef.current && now - cooldownRef.current < 1200 && pool.length > 1) {
      quote = pool[Math.floor(Math.random() * pool.length)];
    }
    lastQuoteRef.current = quote;
    cooldownRef.current = now;
    return quote;
  };

  const handleCellEnter = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    const quote = getQuote(0);
    const rect = wrapRef.current?.getBoundingClientRect();
    const x = rect ? event.clientX - rect.left : 0;
    const y = rect ? event.clientY - rect.top : 0;
    setTooltip({ quote, x, y, visible: true });
  };

  const handleCellLeave = () => setTooltip(current => ({ ...current, visible: false }));
  const handleGraphLeave = () => setTooltip(current => ({ ...current, visible: false }));

  return (
    <a
      className="contrib"
      href={profile.github}
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub activity"
      onMouseLeave={handleGraphLeave}
    >
      <div className="contrib-head"><span>@{profile.handle}</span><b>{lang === 'id' ? 'Aktivitas GitHub' : 'GitHub activity'}</b></div>
      <div ref={wrapRef} className="contrib-grid">
        {days.slice(-364).map((day, i) => (
          <i
            key={day.date}
            data-level={day.level}
            className="contrib-cell"
            style={{ animationDelay: `${Math.min(i * 4, 1200)}ms` }}
            title={`${day.date}: ${day.count}`}
            onMouseEnter={handleCellEnter}
            onMouseLeave={handleCellLeave}
          />
        ))}
      </div>
      <p>{total.toLocaleString()} {lang === 'id' ? 'kontribusi dalam setahun terakhir' : 'contributions in the last year'}</p>

      <div className="contrib-tooltip-wrap" style={{ left: tooltip.x, top: tooltip.y }}>
        <div className={`contrib-tooltip${tooltip.visible ? ' show' : ''}`} role="tooltip">{tooltip.quote}</div>
      </div>
    </a>
  );
}

const fallbackDays: ContributionDay[] = Array.from({ length: 364 }, (_, i) => {
  const count = (i * 17 + i % 9) % 11;
  return { date: `day-${i}`, count, level: count > 8 ? 4 : count > 5 ? 3 : count > 2 ? 2 : count > 0 ? 1 : 0 };
});

function Phone({ mode }: { mode: Item['phone'] }) {
  return <div className="phone transition-fade" key={mode}>
    <div className="status"><span>9:41</span><span>▴ ))) ▰</span></div>
    {mode === 'home' && <ResumeScreen />}
    {mode === 'green' && <GreenScreen />}
    {mode === 'sports' && <SportsScreen />}
    {mode === 'tempo' && <TempoScreen />}
    {mode === 'runway' && <RunwayScreen />}
    {mode === 'resume' && <ResumeScreen />}
  </div>;
}

// Touch devices get tap-to-play only, so phones never autoplay-stream 63MB of previews.
// Every video here is Chrome's MediaRecorder output: H.264 in a .webm container, no duration in the
// header, so the browser cannot seek or know when it ends and shows a loading spinner forever.
// Fix is on the files, not in here: remux to .mp4 (h264 is already mp4-native) with -movflags +faststart.
const mobileScreen = () => window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;

function ImacMockup({ mode, label, theme }: { mode: Item['phone']; label: string; theme: Theme }) {
  return <div className="imac transition-fade" key={mode}>
    <img src={theme === 'dark' ? '/imacdark.webp' : '/imac.webp'} alt={`${label} website preview on iMac mockup`} />
    <div className="imac-screen"><WebPreview mode={mode} /></div>
  </div>;
}

function WebPreview({ mode }: { mode: Item['phone'] }) {
  if (mode === 'green') return <SequencedVideo files={['/seiris1.mp4', '/seiris2.mp4']} />;
  if (mode === 'sports') return <SequencedVideo files={['/z4-1.mp4']} />;
  if (mode === 'tempo') return <SequencedVideo files={['/olaatk1.mp4', '/olaatk2.mp4']} />;
  if (mode === 'anugerah') return <SequencedVideo files={['/anugerah.mp4']} />;
  if (mode === 'pmb') return <SequencedVideo files={['/pkumi1.mp4']} />;
  if (mode === 'branova') return <SequencedVideo files={['/branova1.mp4']} />;
  return <SequencedVideo files={['/wtf1.mp4', '/wtf2.mp4']} />;
}

function SequencedVideo({ files }: { files: string[] }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [flash, setFlash] = useState(true);
  const [manual, setManual] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const hide = useRef(0);
  useEffect(() => {
    if (!visible) return;
    // Phones: wait for an explicit tap so play() never gets blocked by the browser.
    if (mobileScreen() && !manual) { setPlaying(false); return; }
    const v = video.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [visible, index, manual]);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } }, { rootMargin: '240px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => () => window.clearTimeout(hide.current), []);
  useEffect(() => { if (visible) hide.current = window.setTimeout(() => setFlash(false), 1600); }, [visible]);
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    setManual(true);
    if (v.paused) { void v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
    setFlash(true);
    window.clearTimeout(hide.current);
    hide.current = window.setTimeout(() => setFlash(false), 1200);
  };
  return <div ref={ref} className="web-video-wrap" onClick={toggle} role="button" aria-label={playing ? 'Pause preview' : 'Play preview'}>
    {visible && <video ref={video} className="web-video" src={files[index]} autoPlay={!mobileScreen()} muted loop={index === files.length - 1} playsInline preload="metadata" onEnded={() => setIndex(i => Math.min(i + 1, files.length - 1))} />}
    <span className={`play-badge${!playing || flash ? ' show' : ''}`} aria-hidden="true">{playing
      ? <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
      : <svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>}</span>
  </div>;
}

function GreenScreen() { return <div className="screen"><p className="top">Cash App</p><h2>$4,280</h2><div className="green-card">Green status<br/><b>Direct deposit active</b></div><div className="tile-grid"><span>Pools</span><span>Bitcoin</span><span>Card</span><span>Save</span></div></div>; }
function SportsScreen() { return <div className="screen"><p className="top">Live</p><h2>3–2</h2><div className="play">Scoring drive<br/><b>Goal at 89'</b></div><p className="caption">Key moments, translated fast.</p></div>; }
function TempoScreen() { return <div className="screen readiness"><p className="top">Readiness</p><div className="score">89</div><b>Strong</b><p>Your body is recovered and ready for a challenging workout.</p><div className="muscles"><span/><span/></div></div>; }
function RunwayScreen() { return <div className="screen"><p className="top">Runway</p><h2>12 roles</h2><div className="play"><b>Next move</b><br/>Follow up with Foundry before 3 PM.</div><div className="tile-grid"><span>Email</span><span>Calendar</span><span>Notes</span><span>Offers</span></div></div>; }
function ResumeScreen() { return <div className="screen resume"><p className="top">Resume</p><div className="doc doc-ats"><b>ATS</b><span>{profile.name}</span><i/><i/><i/><i/></div><div className="doc doc-creative"><b>Creative CV</b><span>@{profile.handle}</span><i/><i/><i/></div></div>; }

export { App, LinkedinBanner };
