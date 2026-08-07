"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const EVENT_DATE = new Date("2026-08-16T17:00:00-05:00");
const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Lugar+conocido+mami+Didia";
const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Ian%20Jafet%20cumple%209&dates=20260816T220000Z%2F20260817T010000Z&details=Prepara%20tu%20motor.%20La%20familia%20se%20re%C3%BAne%20para%20celebrar%20los%209%20a%C3%B1os%20de%20Ian%20Jafet.&location=Lugar%20conocido%20mami%20Didia";

const photos = [
  {
    src: "/media/ian3.jpeg",
    alt: "Ian frente a autos con luces de neón",
    label: "NITRO NIGHT",
    meta: "01 / EL PILOTO",
  },
  {
    src: "/media/ian0.jpeg",
    alt: "Ian con lentes oscuros y pulgar arriba",
    label: "TODO LISTO",
    meta: "02 / ACTITUD",
  },
  {
    src: "/media/ian.jpeg",
    alt: "Ian con su camiseta de cumpleaños",
    label: "BIRTHDAY MODE",
    meta: "03 / CUMPLEAÑERO",
  },
  {
    src: "/media/ian4.jpeg",
    alt: "Ian tomándose una foto frente al espejo",
    label: "RUTA 09",
    meta: "04 / ESTILO",
  },
];

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
};

function getCountdown(): Countdown {
  const distance = Math.max(0, EVENT_DATE.getTime() - Date.now());
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    minutes: Math.floor((distance / 60_000) % 60),
    seconds: Math.floor((distance / 1_000) % 60),
    finished: distance === 0,
  };
}

function pad(value: number) {
  return value.toString().padStart(2, "0");
}

function FlagMark() {
  return (
    <span className="flag-mark" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export default function Home() {
  const [countdown, setCountdown] = useState<Countdown>(() => getCountdown());
  const [intro, setIntro] = useState(true);
  const [activePhoto, setActivePhoto] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    const introTimer = window.setTimeout(() => setIntro(false), 1700);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(introTimer);
    };
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );
    elements.forEach((element) => observer.observe(element));

    const updateScroll = () => {
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maximum > 0 ? (window.scrollY / maximum) * 100 : 0);
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  const scrollGallery = () => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const cards = Array.from(gallery.querySelectorAll<HTMLElement>(".photo-card"));
    if (!cards.length) return;
    const galleryCenter = gallery.scrollLeft + gallery.clientWidth / 2;
    const closest = cards.reduce((best, card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const difference = Math.abs(galleryCenter - cardCenter);
      return difference < best.difference ? { index, difference } : best;
    }, { index: 0, difference: Number.POSITIVE_INFINITY });
    setActivePhoto(closest.index);
  };

  const goToPhoto = (index: number) => {
    const card = galleryRef.current?.querySelectorAll<HTMLElement>(".photo-card")[index];
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  const toggleHeroSound = async () => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setVideoMuted(video.muted);
    if (video.paused) await video.play().catch(() => undefined);
  };

  const sendRSVP = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "Invitado/a").trim();
    const guests = String(data.get("guests") || "1");
    const attendance = String(data.get("attendance") || "Sí, ahí estaré");
    const note = String(data.get("note") || "").trim();
    const message = [
      "🏁 *RSVP · Cumple de Ian Jafet*",
      "",
      `Piloto: ${name}`,
      `Respuesta: ${attendance}`,
      `Personas: ${guests}`,
      note ? `Mensaje: ${note}` : "",
      "",
      "¡Nos vemos en la línea de salida! 🏎️💨",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setModalOpen(false);
  };

  return (
    <main className="site is-loaded">
      <div className="scroll-meter" aria-hidden="true">
        <span style={{ width: `${scrollProgress}%` }} />
      </div>

      <div className={intro ? "ignition" : "ignition ignition--done"} aria-hidden="true">
        <div className="ignition__ring">
          <span>09</span>
        </div>
        <p>PREPARANDO MOTORES</p>
        <div className="ignition__dots"><i /><i /><i /></div>
      </div>

      <header className="topbar">
        <a className="mini-logo" href="#inicio" aria-label="Ir al inicio">
          IJ<span>09</span>
        </a>
        <p><span className="status-dot" /> MISIÓN: CUMPLEAÑOS</p>
        <button className="topbar__rsvp" type="button" onClick={() => setModalOpen(true)}>
          CONFIRMAR
        </button>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <video
          ref={heroVideoRef}
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/race-poster.jpg"
          aria-label="Autos deportivos corriendo en carretera"
        >
          <source src="/media/race.mp4" type="video/mp4" />
        </video>
        <div className="hero__shade" />
        <div className="hero__grid" aria-hidden="true" />
        <div className="speed-lines" aria-hidden="true"><i /><i /><i /><i /></div>

        <div className="hero__content">
          <div className="hero__eyebrow reveal-up">
            <FlagMark />
            <span>LA FAMILIA SE REÚNE</span>
            <b>16.08.26</b>
          </div>

          <div className="hero__title-wrap">
            <p className="chapter">IAN JAFET PRESENTA</p>
            <h1 id="hero-title">
              <span className="hero__name">IAN</span>
              <span className="hero__surname">JAFET</span>
            </h1>
            <div className="hero__age" aria-label="Cumple nueve años">
              <span>LEVEL</span>
              <strong>09</strong>
              <em>UNLOCKED</em>
            </div>
          </div>

          <p className="hero__lead">
            Una carrera más. Una vuelta más al sol.<br />
            <strong>Prepara tu motor y únete a la familia.</strong>
          </p>

          <div className="hero__actions">
            <a className="button button--primary" href="#cuenta-regresiva">
              <span>ARRANCAR EXPERIENCIA</span><b>→</b>
            </a>
            <button className="sound-toggle" type="button" onClick={toggleHeroSound} aria-label={videoMuted ? "Activar sonido" : "Silenciar video"}>
              <span className={videoMuted ? "sound-bars is-muted" : "sound-bars"}><i /><i /><i /></span>
              {videoMuted ? "SONIDO OFF" : "SONIDO ON"}
            </button>
          </div>
        </div>

        <div className="hero__specs" aria-hidden="true">
          <span>FAMILY</span><i />
          <span>LOYALTY</span><i />
          <span>SPEED</span>
        </div>

        <a className="scroll-cue" href="#cuenta-regresiva" aria-label="Desplazarse al contador">
          <span>SCROLL</span><i />
        </a>
      </section>

      <section className="countdown section" id="cuenta-regresiva">
        <div className="section-kicker" data-reveal>
          <span>01</span><i /> CUENTA REGRESIVA
        </div>
        <div className="section-heading" data-reveal>
          <div>
            <p>LÍNEA DE SALIDA</p>
            <h2>{countdown.finished ? "¡ES HOY!" : "EL RELOJ CORRE"}</h2>
          </div>
          <p className="section-heading__copy">
            Cada segundo nos acerca a la celebración. No llegues tarde: los motores encienden a las <strong>17:00 hrs.</strong>
          </p>
        </div>

        <div className="timer-panel" data-reveal aria-live="polite" aria-label="Tiempo restante para el cumpleaños">
          <div className="timer-panel__chrome"><span>COUNTDOWN SYSTEM</span><b>ONLINE</b></div>
          <div className="timer-grid">
            {[
              [countdown.days, "DÍAS"],
              [countdown.hours, "HORAS"],
              [countdown.minutes, "MINUTOS"],
              [countdown.seconds, "SEGUNDOS"],
            ].map(([value, label], index) => (
              <div className="timer-unit" key={label as string}>
                <span className="timer-unit__index">0{index + 1}</span>
                <strong>{pad(value as number)}</strong>
                <em>{label}</em>
                <i className="timer-unit__line" />
              </div>
            ))}
          </div>
          <div className="tachometer" aria-hidden="true">
            <div className="tachometer__track"><i /></div>
            <span>0</span><span>RPM × 1000</span><span>9</span>
          </div>
        </div>
      </section>

      <section className="details section" id="detalles">
        <div className="section-kicker" data-reveal><span>02</span><i /> COORDENADAS</div>
        <div className="race-pass" data-reveal>
          <div className="race-pass__top">
            <div>
              <p>ACCESO OFICIAL · CREW IAN</p>
              <h2>RACE <em>PASS</em></h2>
            </div>
            <div className="race-pass__code">IJ<br /><b>009</b></div>
          </div>

          <div className="race-pass__body">
            <div className="date-block">
              <span>AGOSTO</span>
              <strong>16</strong>
              <em>2026 · DOMINGO</em>
            </div>
            <div className="detail-list">
              <article>
                <span>HORA DE ARRANQUE</span>
                <strong>05:00 <small>PM</small></strong>
                <p>Puntualidad de piloto</p>
              </article>
              <article>
                <span>PUNTO DE ENCUENTRO</span>
                <strong>LUGAR CONOCIDO</strong>
                <p>mami Didia</p>
              </article>
            </div>
            <div className="pass-actions">
              <a href={MAP_URL} target="_blank" rel="noreferrer">ABRIR RUTA <b>↗</b></a>
              <a href={CALENDAR_URL} target="_blank" rel="noreferrer">AGENDAR <b>＋</b></a>
            </div>
          </div>

          <div className="race-pass__footer">
            <span>INVITACIÓN PERSONAL · NO FALTES</span>
            <div className="barcode" aria-hidden="true" />
            <strong>FAMILIA PRIMERO</strong>
          </div>
        </div>
      </section>

      <section className="gallery-section section" id="galeria">
        <div className="gallery-heading" data-reveal>
          <div>
            <div className="section-kicker"><span>03</span><i /> ARCHIVO DEL PILOTO</div>
            <h2>MOMENTOS<br /><em>A TODA VELOCIDAD</em></h2>
          </div>
          <p>Desliza para conocer al piloto de esta historia.</p>
        </div>

        <div className="gallery" ref={galleryRef} onScroll={scrollGallery} data-reveal>
          {photos.map((photo, index) => (
            <figure className="photo-card" key={photo.src}>
              <div className="photo-card__hud"><span>REC ●</span><b>{photo.meta}</b></div>
              <img src={photo.src} alt={photo.alt} loading={index === 0 ? "eager" : "lazy"} />
              <figcaption><span>{photo.label}</span><strong>IAN JAFET</strong></figcaption>
            </figure>
          ))}
        </div>
        <div className="gallery-controls" data-reveal>
          <span>0{activePhoto + 1}</span>
          <div>
            {photos.map((photo, index) => (
              <button key={photo.src} className={index === activePhoto ? "is-active" : ""} onClick={() => goToPhoto(index)} aria-label={`Ver foto ${index + 1}`} />
            ))}
          </div>
          <span>0{photos.length}</span>
        </div>
      </section>

      <section className="legacy section" id="legado">
        <div className="legacy__video-wrap" data-reveal>
          <video controls playsInline preload="metadata" poster="/media/tribute-poster.jpg" aria-label="Homenaje en video a Brian O'Conner y Paul Walker">
            <source src="/media/tribute.mp4" type="video/mp4" />
          </video>
          <div className="legacy__frame" aria-hidden="true"><span>PLAY THE LEGACY</span><b>16:9 / TRIBUTE</b></div>
        </div>
        <div className="legacy__copy" data-reveal>
          <div className="section-kicker"><span>04</span><i /> EL LEGADO SIGUE</div>
          <p className="legacy__overline">INSPIRADO EN BRIAN O&apos;CONNER</p>
          <h2>UNA CARRERA<br /><em>MÁS.</em></h2>
          <blockquote>
            “Puede cambiar el camino, pero la familia siempre encuentra la forma de volver a reunirse.”
          </blockquote>
          <div className="legacy__values"><span>LEALTAD</span><i /><span>FAMILIA</span><i /><span>CORAJE</span></div>
        </div>
      </section>

      <section className="rsvp section" id="rsvp">
        <div className="rsvp__track" aria-hidden="true"><i /><i /><i /></div>
        <div className="rsvp__content" data-reveal>
          <div className="section-kicker section-kicker--light"><span>05</span><i /> ÚNETE A LA CREW</div>
          <p>LA PARRILLA ESTÁ CASI COMPLETA</p>
          <h2>¿CORREMOS<br /><em>JUNTOS?</em></h2>
          <p className="rsvp__lead">Tu lugar está reservado. Solo necesitamos saber si estarás en la línea de salida.</p>
          <button className="button button--dark" type="button" onClick={() => setModalOpen(true)}>
            <span>ACELERAR / CONFIRMAR</span><b>→</b>
          </button>
          <small>CONFIRMACIÓN VÍA WHATSAPP · TOMA MENOS DE 1 MINUTO</small>
        </div>
        <div className="rsvp__number" aria-hidden="true">09</div>
      </section>

      <footer>
        <div className="footer-logo">IAN JAFET <span>09</span></div>
        <p>16 · 08 · 2026&nbsp;&nbsp; / &nbsp;&nbsp;17:00 HRS</p>
        <p className="footer-quote">LA FAMILIA ES PRIMERO.</p>
        <a href="#inicio">VOLVER ARRIBA ↑</a>
      </footer>

      {modalOpen && (
        <div className="modal" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setModalOpen(false)}>
          <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="rsvp-title">
            <button className="modal__close" type="button" onClick={() => setModalOpen(false)} aria-label="Cerrar formulario">×</button>
            <div className="modal__stripe" aria-hidden="true" />
            <p className="modal__eyebrow"><span className="status-dot" /> TRANSMISIÓN SEGURA</p>
            <h2 id="rsvp-title">CONFIRMA<br /><em>TU LUGAR</em></h2>
            <p>Completa tu pase y enviaremos la respuesta por WhatsApp.</p>
            <form onSubmit={sendRSVP}>
              <label>
                NOMBRE DEL PILOTO
                <input name="name" type="text" placeholder="Tu nombre" autoFocus required />
              </label>
              <div className="form-row">
                <label>
                  RESPUESTA
                  <select name="attendance" defaultValue="Sí, ahí estaré">
                    <option>Sí, ahí estaré</option>
                    <option>No podré acompañarlos</option>
                  </select>
                </label>
                <label>
                  PERSONAS
                  <select name="guests" defaultValue="1">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5+</option>
                  </select>
                </label>
              </div>
              <label>
                MENSAJE <span>(OPCIONAL)</span>
                <textarea name="note" placeholder="Un mensaje para Ian..." rows={3} />
              </label>
              <button className="button button--primary button--full" type="submit"><span>ENVIAR POR WHATSAPP</span><b>↗</b></button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
