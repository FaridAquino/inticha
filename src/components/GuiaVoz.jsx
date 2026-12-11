import { useEffect, useRef, useState } from "react";

// Recorrido guiado: cada paso lleva a una parte de la página y reproduce la voz del locutor.
// Los audios están en public/audios.
const PASOS = [
  { id: "portada", audio: "audio1.mp3", titulo: "Bienvenida" },
  { id: "invitacion", audio: "audio2.mp3", titulo: "Invitación" },
  { id: "promocion", audio: "audio3.mp3", titulo: "Nuestra promoción", recorrer: true },
  { id: "dedicatoria", audio: "audio4.mp3", titulo: "Dedicatoria", bloque: "center" },
  { id: "cierre", audio: "audio5.mp3", titulo: "Despedida", bloque: "end" },
];

const ruta = (archivo) => `${import.meta.env.BASE_URL}audios/${archivo}`;

const Icono = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const Play = () => <Icono><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></Icono>;
const Pausa = () => <Icono><path d="M8 5v14M16 5v14" strokeWidth="3.2" /></Icono>;
const Anterior = () => <Icono><path d="M19 5v14L9 12z" fill="currentColor" /><path d="M5 5v14" /></Icono>;
const Siguiente = () => <Icono><path d="M5 5v14l10-7z" fill="currentColor" /><path d="M19 5v14" /></Icono>;
const Cerrar = () => <Icono><path d="M6 6l12 12M18 6L6 18" /></Icono>;

export default function GuiaVoz() {
  const audio = useRef(null);
  const pasoRef = useRef(-1);
  const recorrido = useRef(null); // desplazamiento automático por la galería
  const [paso, setPaso] = useState(-1);
  const [sonando, setSonando] = useState(false);

  const pararRecorrido = () => {
    const r = recorrido.current;
    if (!r) return;
    cancelAnimationFrame(r.raf);
    window.removeEventListener("touchstart", r.cancelar);
    window.removeEventListener("wheel", r.cancelar);
    recorrido.current = null;
  };

  const terminar = () => {
    pararRecorrido();
    audio.current?.pause();
    pasoRef.current = -1;
    setPaso(-1);
    setSonando(false);
  };

  const reproducir = () => {
    audio.current.play().then(() => setSonando(true)).catch(() => setSonando(false));
  };

  const irA = (i) => {
    pararRecorrido();
    if (i >= PASOS.length) return terminar();
    const p = PASOS[i];
    pasoRef.current = i;
    setPaso(i);

    const el = document.getElementById(p.id);
    if (i === 0) window.scrollTo({ top: 0, behavior: "smooth" });
    else el?.scrollIntoView({ behavior: "smooth", block: p.bloque || "start" });

    audio.current.src = ruta(p.audio);
    reproducir();
    if (p.recorrer && el) iniciarRecorrido(el);
  };

  // Mientras se nombran los estudiantes, la página baja despacio por la galería
  const iniciarRecorrido = (seccion) => {
    const galeria = seccion.querySelector(".galeria");
    if (!galeria) return;
    // si la persona toca o mueve la página, deja de bajar sola
    const estado = { raf: 0, cancelar: () => pararRecorrido() };
    recorrido.current = estado;
    window.addEventListener("touchstart", estado.cancelar, { passive: true });
    window.addEventListener("wheel", estado.cancelar, { passive: true });

    const inicio = performance.now() + 1500; // espera a que termine el primer desplazamiento
    const paso = (t) => {
      if (recorrido.current !== estado) return;
      const a = audio.current;
      if (t > inicio && a.duration && !a.paused) {
        const absoluto = (el) => el.getBoundingClientRect().top + window.scrollY;
        const desde = absoluto(seccion);
        const hasta = absoluto(galeria) + galeria.offsetHeight - window.innerHeight * 0.85;
        if (hasta > desde) {
          const avance = Math.min(1, a.currentTime / (a.duration * 0.9));
          window.scrollTo({ top: desde + (hasta - desde) * avance, behavior: "instant" });
        }
      }
      estado.raf = requestAnimationFrame(paso);
    };
    estado.raf = requestAnimationFrame(paso);
  };

  useEffect(() => {
    const a = new Audio();
    a.preload = "auto";
    a.addEventListener("ended", () => irA(pasoRef.current + 1));
    a.addEventListener("pause", () => setSonando(false));
    a.addEventListener("play", () => setSonando(true));
    audio.current = a;
    // el botón de audio de la portada inicia el recorrido
    const iniciar = () => irA(0);
    window.addEventListener("iniciar-guia", iniciar);
    return () => { a.pause(); pararRecorrido(); window.removeEventListener("iniciar-guia", iniciar); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const alPulsar = () => {
    if (sonando) audio.current.pause();
    else reproducir();
  };

  // Los controles solo aparecen mientras el recorrido está en marcha
  if (paso < 0) return null;
  return (
    <div className="guia activa" role="region" aria-label="Recorrido guiado con voz">
      <button type="button" className="guia-principal" onClick={alPulsar} aria-label={sonando ? "Pausar" : "Continuar"}>
        {sonando ? <Pausa /> : <Play />}
        <span className="guia-texto">
          <small>{paso + 1} de {PASOS.length}</small>
          <span className="guia-titulo">{PASOS[paso].titulo}</span>
        </span>
      </button>
      <button type="button" className="guia-chico" onClick={() => irA(Math.max(0, paso - 1))} aria-label="Parte anterior"><Anterior /></button>
      <button type="button" className="guia-chico" onClick={() => irA(paso + 1)} aria-label="Siguiente parte"><Siguiente /></button>
      <button type="button" className="guia-chico" onClick={terminar} aria-label="Terminar recorrido"><Cerrar /></button>
    </div>
  );
}
