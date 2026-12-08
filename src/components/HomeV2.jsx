import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// Home page for Air-Care Connect (English, "/") and Aire Azul (Spanish, "/aire-azul").
// One layout, two languages: all words live in COPY below.
// The hero plays a silent loop; "Watch the film" opens the 1-minute film with sound
// (tall version on phones, wide version on computers).

const JOURNEY_FUNCTIONS_URL = 'https://gatndtsmjrxdgxquvydw.supabase.co/functions/v1';
const AIR_CARE_CONNECT_ORG_ID = '7194773e-a5fd-4666-bb32-2a70e736e7fb';
const ESTIMATE_URL = 'https://systemestimate.air-careconnect.com';
const APP_STORE = 'https://apps.apple.com/us/app/air-care-home/id6837530570';
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.ventexiq.homecomfort';
const NAVY = '#1B3A6B';

const COPY = {
  en: {
    accent: '#00A6D6', accentPale: '#E8F6FC', film: 'acc-film',
    phone: '352-484-6341', phoneHref: 'tel:+13524846341', smsHref: 'sms:+13524846341',
    eyebrow: 'Ocala & Central Florida · Se habla español',
    h1a: 'Your AC quit at 9 PM?', h1b: 'Someone answers.',
    lede: 'Repairs, maintenance and new systems across Marion, Lake, Sumter, Levy, Citrus and Alachua Counties and The Villages. Our first job is keeping the system you have running longer.',
    watch: 'Watch the 1-minute film', call: 'Call or text', prices: 'See real system prices',
    trust: ['Licensed & insured', 'All makes & models', 'Same-day service on most repairs', 'Se habla español'],
    stepsEyebrow: 'What a visit looks like', stepsTitle: 'No guessing. No pressure.',
    steps: [
      { img: 'shot06', t: 'Someone answers', d: 'Day or night, in English or in Spanish. You talk to us, not a phone tree.' },
      { img: 'shot08', t: 'A text tells you who and when', d: 'You get your technician\'s name and the time they\'ll arrive, so you\'re not waiting all day.', bubble: 'Your technician is on the way. Arriving 9:52 PM.' },
      { img: 'shot10', t: 'You see what he measured', d: 'Your technician shows you the readings, right there in front of you, before any work starts.' },
      { img: 'shot11', t: 'Small fix? We say so.', d: 'If a small part gets you cool again, that\'s what we recommend. Upfront pricing before we start.' },
    ],
    mEyebrow: 'Maintenance first', mTitle1: 'We do it all.', mTitle2: 'But first, we make yours last.',
    mText: 'We repair, maintain and replace every make and model. But a new system is a big expense, and most of them are replaced years too early. Regular maintenance is how you avoid that.',
    mList: ['21-point tune-up that catches small problems early', 'Drain line flushed and treated, filters checked', 'Priority scheduling in the summer rush', 'Repair discounts for members'],
    clubTitle: 'Air-Care Club', clubFrom: 'Plans from', perYear: '/yr', clubBtn: 'See Club plans', clubLink: '/club',
    tiers: { silver: 'Silver', gold: 'Gold', platinum: 'Platinum' },
    sEyebrow: 'What we do', sTitle: 'Complete home comfort service',
    services: [
      ['🔧', 'AC Repair', 'Fast diagnosis and same-day repair on most issues. All makes and models.'],
      ['🔍', 'Tune-Up & Maintenance', '21-point inspection that catches small problems before they become emergencies.'],
      ['❄️', 'System Replacement', 'When it is time, see real prices online first. No sales pitch.'],
      ['🏗️', 'New Installation', 'New construction and add-ons, properly sized, with energy calculations.'],
      ['💨', 'Duct Cleaning & Air Quality', 'MERV 8–13 filtration, UV and humidity control for Florida\'s climate.'],
      ['🌡️', 'Heat Pump Service', 'Repair, maintenance and replacement for every common refrigerant.'],
    ],
    allServices: 'All services', servicesLink: '/services',
    pEyebrow: 'If you ever need a new system', pTitle: 'Real prices. Before anyone knocks on your door.',
    pText: 'Answer a few simple questions and our estimate app shows you real prices for systems that fit your home, with financing options.',
    pList: ['No appointment required', 'No sales call required', 'No commitment'], pBtn: 'Start my estimate',
    aEyebrow: 'The Air Care Home app', aTitle: 'Your home\'s comfort, in your pocket.',
    aText: 'Your service history, your filters and your next visit, all in one app, with our name on it. Ask your technician to set it up with you on your next visit.',
    aList: ['Service history and equipment', 'Filter reminders and orders', 'Book and track your next visit'],
    areaTitle: 'Proudly serving Central Florida',
    area: ['Ocala', 'The Villages', 'Marion County', 'Lake County', 'Sumter County', 'Levy County', 'Citrus County', 'Alachua County', 'Gainesville', 'Leesburg', 'Inverness', 'Crystal River'],
    ctaTitle: 'AC down? We answer.', ctaText: 'Call or text us any time.', ctaOther: 'Español', ctaOtherHref: '/aire-azul',
    close: 'Close',
  },
  es: {
    accent: '#E07A5F', accentPale: '#FDF0EC', film: 'aa-film',
    phone: '407-963-8544', phoneHref: 'tel:+14079638544', smsHref: 'sms:+14079638544',
    eyebrow: 'Aire Azul · Ocala y el Centro de Florida',
    h1a: '¿Se apagó el aire a las 9 PM?', h1b: 'Alguien sí contesta.',
    lede: 'Reparación, mantenimiento y sistemas nuevos en los condados de Marion, Lake, Sumter, Levy, Citrus y Alachua y The Villages. Nuestro primer trabajo es que su sistema dure más.',
    watch: 'Vea el video de 1 minuto', call: 'Llame o escriba', prices: 'Vea precios reales',
    trust: ['Con licencia y asegurados', 'Todas las marcas y modelos', 'Servicio el mismo día', 'Todo en español'],
    stepsEyebrow: 'Así es una visita', stepsTitle: 'Sin adivinar. Sin presión.',
    steps: [
      { img: 'shot06', t: 'Alguien contesta', d: 'De día o de noche, en español o en inglés. Habla con nosotros, no con una grabación.' },
      { img: 'shot08', t: 'Un mensaje le dice quién y cuándo', d: 'Recibe el nombre de su técnico y la hora en que llega, para que no espere todo el día.', bubble: 'Su técnico va en camino. Llega a las 9:52 PM.' },
      { img: 'shot10', t: 'Usted ve lo que midió', d: 'Su técnico le muestra las lecturas, ahí mismo, frente a usted, antes de empezar cualquier trabajo.' },
      { img: 'shot11', t: '¿Arreglo pequeño? Se lo decimos.', d: 'Si una pieza pequeña le devuelve el fresco, eso es lo que recomendamos. Precio claro antes de empezar.' },
    ],
    mEyebrow: 'Primero el mantenimiento', mTitle1: 'Hacemos de todo.', mTitle2: 'Pero primero, que el suyo dure.',
    mText: 'Reparamos, damos mantenimiento y reemplazamos todas las marcas y modelos. Pero un sistema nuevo es un gasto grande, y la mayoría se reemplazan años antes de tiempo. El mantenimiento regular es cómo se evita.',
    mList: ['Inspección de 21 puntos que detecta problemas pequeños a tiempo', 'Línea de drenaje limpia y tratada, filtros revisados', 'Prioridad en la temporada de verano', 'Descuentos en reparaciones para miembros'],
    clubTitle: 'Club Aire Azul', clubFrom: 'Planes desde', perYear: '/año', clubBtn: 'Ver los planes', clubLink: '/aire-azul/club',
    tiers: { silver: 'Plata', gold: 'Oro', platinum: 'Platino' },
    sEyebrow: 'Lo que hacemos', sTitle: 'Servicio completo para su hogar',
    services: [
      ['🔧', 'Reparación de AC', 'Diagnóstico rápido y reparación el mismo día en la mayoría de los casos. Todas las marcas.'],
      ['🔍', 'Mantenimiento', 'Inspección de 21 puntos que detecta problemas pequeños antes de que sean emergencias.'],
      ['❄️', 'Reemplazo de Sistema', 'Cuando sea el momento, vea precios reales en línea primero. Sin presión de venta.'],
      ['🏗️', 'Instalación Nueva', 'Construcción nueva y ampliaciones, con el tamaño correcto y cálculos de energía.'],
      ['💨', 'Ductos y Calidad del Aire', 'Filtros MERV 8–13, luz UV y control de humedad para el clima de Florida.'],
      ['🌡️', 'Bomba de Calor', 'Reparación, mantenimiento y reemplazo para todos los refrigerantes comunes.'],
    ],
    allServices: 'Todos los servicios', servicesLink: '/aire-azul/services',
    pEyebrow: 'Si algún día necesita un sistema nuevo', pTitle: 'Precios reales. Antes de que nadie toque a su puerta.',
    pText: 'Conteste unas preguntas sencillas y nuestra aplicación le muestra precios reales de sistemas para su hogar, con opciones de financiamiento.',
    pList: ['No necesita cita', 'No necesita llamada de ventas', 'Sin compromiso'], pBtn: 'Empezar mi estimado',
    aEyebrow: 'La aplicación Air Care Home', aTitle: 'El confort de su hogar, en su bolsillo.',
    aText: 'Su historial de servicio, sus filtros y su próxima visita, todo en una aplicación, con nuestro nombre. Pídale a su técnico que se la instale en su próxima visita.',
    aList: ['Historial de servicio y equipos', 'Recordatorios y pedidos de filtros', 'Reserve y siga su próxima visita'],
    areaTitle: 'Al servicio del Centro de Florida',
    area: ['Ocala', 'The Villages', 'Condado de Marion', 'Condado de Lake', 'Condado de Sumter', 'Condado de Levy', 'Condado de Citrus', 'Condado de Alachua', 'Gainesville', 'Leesburg', 'Inverness', 'Crystal River'],
    ctaTitle: '¿Sin aire? Nosotros contestamos.', ctaText: 'Llame o escríbanos en cualquier momento.', ctaOther: 'English', ctaOtherHref: '/',
    close: 'Cerrar',
  },
};

const CSS = `
.hv{--acc:#00A6D6;--accp:#E8F6FC;color:#1A1A2E}
.hv h1,.hv h2,.hv h3{font-family:Poppins,sans-serif;color:${NAVY}}
.hv-eyebrow{font-family:Poppins,sans-serif;font-size:13px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:var(--acc);margin-bottom:12px}
.hv-sec{padding:96px 0}
.hv-title{font-size:clamp(30px,4vw,46px);font-weight:800;line-height:1.12;margin-bottom:18px}
.hv-text{font-size:18px;line-height:1.7;color:#4A5568}
.hv-btn{display:inline-flex;align-items:center;gap:10px;padding:16px 28px;border-radius:999px;font-family:Poppins,sans-serif;font-weight:700;font-size:17px;border:2px solid transparent;cursor:pointer;transition:transform .15s,box-shadow .15s;text-decoration:none}
.hv-btn:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.18)}
.hv-btn-acc{background:var(--acc);color:#fff}
.hv-btn-white{background:#fff;color:${NAVY}}
.hv-btn-ghost{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.6);backdrop-filter:blur(6px)}
.hv-btn-navy{background:${NAVY};color:#fff}
.hv-btn-outline{background:#fff;color:${NAVY};border-color:${NAVY}}
/* hero */
.hv-hero{position:relative;min-height:92vh;display:flex;align-items:flex-end;overflow:hidden;background:#2a1a10}
.hv-hero video,.hv-hero img.hv-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hv-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,20,40,.15) 0%,rgba(10,20,40,.25) 40%,rgba(10,20,40,.82) 100%)}
.hv-hero-in{position:relative;z-index:2;padding-top:140px;padding-bottom:72px;width:100%}
.hv-hero h1{color:#fff;font-size:clamp(38px,6.2vw,78px);font-weight:800;line-height:1.04;margin-bottom:20px;text-shadow:0 2px 20px rgba(0,0,0,.35)}
.hv-hero h1 span{color:#FFD54F;display:block}
.hv-hero .hv-eyebrow{color:#9BE3FF}
.hv-hero p{color:rgba(255,255,255,.92);font-size:clamp(16px,1.6vw,20px);line-height:1.6;max-width:640px;margin-bottom:30px}
.hv-hero-btns{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.hv-play{width:26px;height:26px;border-radius:50%;background:var(--acc);display:inline-flex;align-items:center;justify-content:center}
.hv-link-white{color:#fff;font-weight:600;text-decoration:underline;text-underline-offset:4px;margin-left:8px}
/* trust */
.hv-trust{background:${NAVY};padding:18px 0}
.hv-trust .container{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 34px}
.hv-trust span{color:#fff;font-weight:600;font-size:15px}
.hv-trust b{color:var(--acc);margin-right:8px}
/* steps */
.hv-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:44px}
.hv-step{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 10px 30px rgba(27,58,107,.10);display:flex;flex-direction:column}
.hv-step-img{position:relative;aspect-ratio:4/3;overflow:hidden}
.hv-step-img img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.hv-step:hover .hv-step-img img{transform:scale(1.05)}
.hv-num{position:absolute;top:12px;left:12px;width:38px;height:38px;border-radius:50%;background:var(--acc);color:#fff;font-family:Poppins,sans-serif;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.25)}
.hv-bubble{position:absolute;left:10px;right:10px;bottom:10px;background:rgba(255,255,255,.96);border-radius:14px;padding:10px 12px;font-size:13px;font-weight:600;color:#1A1A2E;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.hv-bubble small{display:block;font-size:10px;letter-spacing:1px;color:#6B7280;font-weight:700;margin-bottom:2px}
.hv-step-body{padding:20px 20px 24px}
.hv-step h3{font-size:19px;font-weight:700;margin-bottom:8px}
.hv-step p{font-size:15px;line-height:1.6;color:#4A5568}
/* split */
.hv-split{display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:center}
.hv-split.rev{grid-template-columns:1fr 1.05fr}
.hv-photo{border-radius:24px;overflow:hidden;box-shadow:0 20px 50px rgba(27,58,107,.18);position:relative}
.hv-photo img{width:100%;display:block}
.hv-list{list-style:none;padding:0;margin:22px 0 28px}
.hv-list li{display:flex;gap:12px;align-items:flex-start;font-size:17px;color:#2D3748;margin-bottom:12px;line-height:1.5}
.hv-list li:before{content:"✓";flex:none;width:26px;height:26px;border-radius:50%;background:var(--acc);color:#fff;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center;margin-top:1px}
.hv-club{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:26px}
.hv-tier{background:var(--accp);border-radius:14px;padding:12px 18px;min-width:110px}
.hv-tier b{display:block;font-family:Poppins,sans-serif;font-size:22px;color:${NAVY}}
.hv-tier span{font-size:13px;color:#4A5568;font-weight:600}
/* services */
.hv-svcs{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:40px}
.hv-svc{background:#fff;border-radius:18px;padding:26px;border:1px solid #EEF2F5;box-shadow:0 2px 10px rgba(27,58,107,.05);transition:transform .15s,box-shadow .15s}
.hv-svc:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(27,58,107,.12)}
.hv-svc i{font-style:normal;font-size:28px;display:inline-flex;width:54px;height:54px;border-radius:14px;background:var(--accp);align-items:center;justify-content:center;margin-bottom:14px}
.hv-svc h3{font-size:18px;font-weight:700;margin-bottom:6px}
.hv-svc p{font-size:15px;line-height:1.6;color:#4A5568}
/* prices phone */
.hv-prices{background:linear-gradient(160deg,var(--accp) 0%,#fff 70%)}
.hv-phone{width:300px;margin:0 auto;border-radius:44px;background:#12161E;padding:12px;box-shadow:0 30px 60px rgba(27,58,107,.28);transform:rotate(-3deg)}
.hv-phone div{border-radius:34px;overflow:hidden;height:600px;background:#fff}
.hv-phone img{width:100%;display:block}
.hv-stores{display:flex;gap:10px;flex-wrap:wrap}
.hv-store{display:inline-flex;align-items:center;gap:10px;background:#111;color:#fff;border-radius:12px;padding:10px 18px;font-weight:600;font-size:15px;text-decoration:none}
.hv-store small{display:block;font-size:10px;opacity:.75;font-weight:500}
/* area + cta */
.hv-area{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:26px}
.hv-area span{background:#fff;border:1px solid #DDE7EE;border-radius:999px;padding:8px 16px;font-weight:600;color:${NAVY};font-size:15px}
.hv-cta{background:linear-gradient(120deg,${NAVY} 0%,#24508f 100%);padding:70px 0;text-align:center}
.hv-cta h2{color:#fff;font-size:clamp(30px,4vw,44px);font-weight:800;margin-bottom:10px}
.hv-cta p{color:rgba(255,255,255,.85);font-size:19px;margin-bottom:28px}
/* film overlay */
.hv-film{position:fixed;inset:0;z-index:2147483600;background:rgba(5,10,20,.92);display:flex;align-items:center;justify-content:center;padding:20px}
.hv-film video{max-width:min(1200px,100%);max-height:88vh;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.6);background:#000}
.hv-film.tall video{height:88vh;width:auto;max-width:100%}
.hv-film button{position:absolute;top:16px;right:16px;background:#fff;color:${NAVY};border:none;border-radius:999px;padding:10px 18px;font-weight:700;font-family:Poppins,sans-serif;font-size:15px}
@media (max-width:1000px){.hv-steps{grid-template-columns:repeat(2,1fr)}.hv-svcs{grid-template-columns:repeat(2,1fr)}}
@media (max-width:760px){
 .hv-sec{padding:64px 0}.hv-hero{min-height:88vh}.hv-hero-in{padding-top:110px;padding-bottom:44px}
 .hv-split,.hv-split.rev{grid-template-columns:1fr;gap:32px}
 .hv-split.rev .hv-photo-wrap{order:-1}
 .hv-steps,.hv-svcs{grid-template-columns:1fr}
 .hv-btn{font-size:16px;padding:14px 22px}
 .hv-phone{width:250px}.hv-phone div{height:500px}
 .hv-film{padding:0}.hv-film.tall video{height:100vh;max-height:100vh;border-radius:0}
}
`;

function isPhone() {
  return typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches;
}

export function HomePage({ lang = 'en' }) {
  const c = COPY[lang];
  const [tall, setTall] = useState(isPhone());
  const [film, setFilm] = useState(false);
  const [tiers, setTiers] = useState({ silver: 189, gold: 249, platinum: 399 });
  const filmRef = useRef(null);

  useEffect(() => {
    const m = window.matchMedia('(max-width: 760px)');
    const on = () => setTall(m.matches);
    m.addEventListener ? m.addEventListener('change', on) : m.addListener(on);
    return () => (m.removeEventListener ? m.removeEventListener('change', on) : m.removeListener(on));
  }, []);

  // Club prices come live from Journey (same source as the Club page); these are the fallback.
  useEffect(() => {
    fetch(`${JOURNEY_FUNCTIONS_URL}/public-tiers?orgId=${AIR_CARE_CONNECT_ORG_ID}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !d.tiers) return;
        const next = {};
        for (const t of d.tiers) next[t.name.toLowerCase()] = Number(t.annual_price);
        setTiers((old) => ({ ...old, ...next }));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!film) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setFilm(false); };
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [film]);

  const shape = tall ? '9x16' : '16x9';
  const fmt = (n) => '$' + (Number.isInteger(n) ? n : Number(n).toFixed(2));
  const minTier = Math.min(...Object.values(tiers).filter((x) => x > 0));

  return (
    <div className="hv" style={{ '--acc': c.accent, '--accp': c.accentPale }}>
      <style>{CSS}</style>

      {/* ── HERO ── */}
      <section className="hv-hero">
        <img className="hv-poster" src={`/media/hero-poster-${shape}.jpg`} alt="" />
        <video key={shape} src={`/media/hero-loop-${shape}.mp4`} poster={`/media/hero-poster-${shape}.jpg`} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        <div className="container hv-hero-in">
          <div className="hv-eyebrow">{c.eyebrow}</div>
          <h1>{c.h1a}<span>{c.h1b}</span></h1>
          <p>{c.lede}</p>
          <div className="hv-hero-btns">
            <button type="button" className="hv-btn hv-btn-white" onClick={() => setFilm(true)}>
              <span className="hv-play"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 1.5v9l7.5-4.5z" fill="#fff" /></svg></span>
              {c.watch}
            </button>
            <a className="hv-btn hv-btn-acc" href={c.phoneHref}>📞 {c.call} {c.phone}</a>
            <a className="hv-link-white" href={ESTIMATE_URL}>{c.prices} →</a>
          </div>
        </div>
      </section>

      {/* ── TRUST ── */}
      <div className="hv-trust"><div className="container">
        {c.trust.map((t) => <span key={t}><b>✓</b>{t}</span>)}
      </div></div>

      {/* ── HOW A VISIT GOES ── */}
      <section className="hv-sec" style={{ background: '#F7FBFD' }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="hv-eyebrow">{c.stepsEyebrow}</div>
            <h2 className="hv-title">{c.stepsTitle}</h2>
          </div>
          <div className="hv-steps">
            {c.steps.map((s, i) => (
              <div className="hv-step" key={s.t}>
                <div className="hv-step-img">
                  <img src={`/media/${s.img}.jpg`} alt="" loading="lazy" />
                  <div className="hv-num">{i + 1}</div>
                  {s.bubble && <div className="hv-bubble"><small>{lang === 'es' ? 'AIRE AZUL · AHORA' : 'AIR-CARE CONNECT · NOW'}</small>{s.bubble}</div>}
                </div>
                <div className="hv-step-body"><h3>{s.t}</h3><p>{s.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAINTENANCE FIRST ── */}
      <section className="hv-sec" style={{ background: '#fff' }}>
        <div className="container hv-split">
          <div className="hv-photo-wrap"><div className="hv-photo"><img src="/media/shot12.jpg" alt="" loading="lazy" /></div></div>
          <div>
            <div className="hv-eyebrow">{c.mEyebrow}</div>
            <h2 className="hv-title">{c.mTitle1}<br /><span style={{ color: c.accent }}>{c.mTitle2}</span></h2>
            <p className="hv-text">{c.mText}</p>
            <ul className="hv-list">{c.mList.map((x) => <li key={x}>{x}</li>)}</ul>
            <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, color: NAVY, marginBottom: 10 }}>
              {c.clubTitle} · {c.clubFrom} {fmt(minTier)}{c.perYear}
            </div>
            <div className="hv-club">
              {['silver', 'gold', 'platinum'].map((k) => (
                <div className="hv-tier" key={k}><span>{c.tiers[k]}</span><b>{fmt(tiers[k])}<span>{c.perYear}</span></b></div>
              ))}
            </div>
            <Link className="hv-btn hv-btn-navy" to={c.clubLink}>{c.clubBtn} →</Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="hv-sec" style={{ background: '#F7FBFD' }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="hv-eyebrow">{c.sEyebrow}</div>
            <h2 className="hv-title">{c.sTitle}</h2>
          </div>
          <div className="hv-svcs">
            {c.services.map(([icon, t, d]) => (
              <div className="hv-svc" key={t}><i>{icon}</i><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Link className="hv-btn hv-btn-outline" to={c.servicesLink}>{c.allServices} →</Link>
          </div>
        </div>
      </section>

      {/* ── REAL PRICES ── */}
      <section className="hv-sec hv-prices">
        <div className="container hv-split rev">
          <div>
            <div className="hv-eyebrow">{c.pEyebrow}</div>
            <h2 className="hv-title">{c.pTitle}</h2>
            <p className="hv-text">{c.pText}</p>
            <ul className="hv-list">{c.pList.map((x) => <li key={x}>{x}</li>)}</ul>
            <a className="hv-btn hv-btn-acc" href={ESTIMATE_URL}>{c.pBtn} →</a>
          </div>
          <div className="hv-photo-wrap"><div className="hv-phone"><div><img src="/media/estimate-screen.png" alt="" loading="lazy" /></div></div></div>
        </div>
      </section>

      {/* ── APP ── */}
      <section className="hv-sec" style={{ background: '#fff' }}>
        <div className="container hv-split">
          <div className="hv-photo-wrap"><div className="hv-photo"><img src="/media/shot13.jpg" alt="" loading="lazy" /></div></div>
          <div>
            <div className="hv-eyebrow">{c.aEyebrow}</div>
            <h2 className="hv-title">{c.aTitle}</h2>
            <p className="hv-text">{c.aText}</p>
            <ul className="hv-list">{c.aList.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="hv-stores">
              <a className="hv-store" href={APP_STORE}><span style={{ fontSize: 22 }}></span><span><small>{lang === 'es' ? 'Descárguela en el' : 'Download on the'}</small>App Store</span></a>
              <a className="hv-store" href={GOOGLE_PLAY}><span style={{ fontSize: 20 }}>▶</span><span><small>{lang === 'es' ? 'Disponible en' : 'Get it on'}</small>Google Play</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section className="hv-sec" style={{ background: '#F7FBFD', paddingTop: 72, paddingBottom: 72, textAlign: 'center' }}>
        <div className="container">
          <h2 className="hv-title" style={{ fontSize: 'clamp(26px,3vw,36px)' }}>{c.areaTitle}</h2>
          <div className="hv-area">{c.area.map((a) => <span key={a}>📍 {a}</span>)}</div>
        </div>
      </section>

      {/* ── CALL TO ACTION ── */}
      <section className="hv-cta">
        <div className="container">
          <h2>{c.ctaTitle}</h2>
          <p>{c.ctaText}</p>
          <div className="hv-hero-btns" style={{ justifyContent: 'center' }}>
            <a className="hv-btn hv-btn-acc" href={c.phoneHref}>📞 {c.phone}</a>
            <a className="hv-btn hv-btn-ghost" href={c.smsHref}>💬 {lang === 'es' ? 'Envíe un texto' : 'Send a text'}</a>
            <Link className="hv-btn hv-btn-ghost" to={c.ctaOtherHref}>{c.ctaOther}</Link>
          </div>
        </div>
      </section>

      {film && (
        <div className={'hv-film' + (tall ? ' tall' : '')} onClick={(e) => { if (e.target === e.currentTarget) setFilm(false); }}>
          <video ref={filmRef} src={`/media/${c.film}-${shape}.mp4`} controls autoPlay playsInline />
          <button type="button" onClick={() => setFilm(false)}>✕ {c.close}</button>
        </div>
      )}
    </div>
  );
}

export function HomeEn() { return <HomePage lang="en" />; }
export function HomeEs() { return <HomePage lang="es" />; }
