import { useEffect, useMemo, useState } from "react";

const FRASE = "Bienvenido a mi promoción";

// Pantalla de entrada: nubes redondas + "Bienvenido a mi promoción"
export default function Intro({ onAbrir }) {
  const [mostrar, setMostrar] = useState(false);
  const [abrir, setAbrir] = useState(false);
  const [visible, setVisible] = useState(true);

  // Nubes que cubren toda la pantalla (posición y tamaño un poco al azar)
  const nubes = useMemo(() => {
    const lista = [];
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    const cols = Math.min(6, Math.max(3, Math.ceil(ancho / 300)));
    const colW = 110 / cols;                                  // ancho de cada columna, en vw
    const base = Math.max(190, (ancho * colW) / 100 * 1.25);  // ancho típico de una nube, en px
    const filaH = base * 0.42;                                // separación entre filas, en px
    const filas = Math.ceil(alto / filaH) + 2;
    for (let f = 0; f < filas; f++) {
      for (let c = 0; c < cols; c++) {
        const w = base * (0.92 + Math.random() * 0.2);
        const x = -12 + c * colW + (f % 2 ? colW / 2 : 0) + (Math.random() * 4 - 2);
        const y = ((-filaH * 0.9 + f * filaH + (Math.random() * 10 - 5)) / alto) * 100; // en vh
        const centro = x + (w / ancho) * 50;
        lista.push({
          id: `${f}-${c}`,
          x, y, w,
          dx: (centro < 50 ? -1 : 1) * (80 + Math.random() * 40),
          delay: (Math.random() * 0.45).toFixed(2),
          flotar: -Math.random() * 4,
          tipo: Math.random() < 0.5 ? "#nube1" : "#nube2",
        });
      }
    }
    return lista;
  }, []);

  // Letras con su retraso de aparición, agrupadas por palabra
  let n = 0;
  const palabras = FRASE.split(" ").map((p) => [...p].map((ch) => ({ ch, delay: 300 + n++ * 55 })));
  const finLetras = 300 + FRASE.length * 55 + 300;

  const despejar = () => setAbrir(true);

  useEffect(() => {
    const t1 = setTimeout(() => setMostrar(true), finLetras);
    const t2 = setTimeout(despejar, finLetras + 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [finLetras]);

  useEffect(() => {
    if (!abrir) return;
    setMostrar(true);
    const t1 = setTimeout(onAbrir, 700);
    const t2 = setTimeout(() => setVisible(false), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [abrir, onAbrir]);

  if (!visible) return null;

  return (
    <div
      id="intro"
      className={[mostrar && "mostrar", abrir && "abrir"].filter(Boolean).join(" ")}
      role="dialog"
      aria-label="Bienvenido a mi promoción INTICHA"
      onClick={despejar}
    >
      <div className="capa" aria-hidden="true">
        {nubes.map((nb) => (
          <div key={nb.id} className="nw" style={{ left: `${nb.x}vw`, top: `${nb.y}vh`, animationDelay: `${nb.flotar}s` }}>
            <svg
              className="nb"
              viewBox="0 0 186 118"
              style={{ "--w": `${nb.w}px`, "--dx": `${nb.dx}vw`, transitionDelay: `${nb.delay}s` }}
            >
              <use href={nb.tipo} />
            </svg>
          </div>
        ))}
      </div>

      <div className="bienvenida">
        <svg className="solb" width="90" height="90" viewBox="-60 -60 120 120" aria-hidden="true">
          <g className="rayos"><circle r="47" fill="none" stroke="#F7B32B" strokeWidth="12" strokeDasharray="6 8" /></g>
          <circle r="33" fill="#FFCB4D" />
          <path d="M-15,-4 q5,-6 10,0 M5,-4 q5,-6 10,0" fill="none" stroke="#5A2A04" strokeWidth="3" strokeLinecap="round" />
          <path d="M-12,9 q12,12 24,0" fill="none" stroke="#5A2A04" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <p className="b1" aria-label={FRASE}>
          {palabras.map((letras, i) => (
            <span key={i}>
              <span style={{ whiteSpace: "nowrap" }} aria-hidden="true">
                {letras.map((l, j) => (
                  <span key={j} className="l" style={{ animationDelay: `${l.delay}ms` }}>{l.ch}</span>
                ))}
              </span>
              {i < palabras.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
        <p className="b2">INTICHA</p>
        <p className="b3">Rayo de luz · pequeño sol</p>
      </div>
      <p className="saltar">Toca para entrar</p>
    </div>
  );
}
