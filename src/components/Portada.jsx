import { Gallito, Palmera } from "./Decoracion.jsx";

const RAYOS = Array.from({ length: 12 }, (_, i) => i);

export default function Portada() {
  return (
    <header className="hero decorado">
      <Palmera style={{ left: "-2%" }} />
      <Palmera chica style={{ left: "9%", animationDelay: "-1s" }} />
      <Palmera espejo style={{ right: "-2%" }} />
      <Palmera chica espejo soloPc style={{ right: "10%" }} />
      <Gallito soloPc style={{ top: "12%", right: "6%" }} />

      <svg className="nube deriva" width="200" height="124" viewBox="0 0 186 116" aria-hidden="true" style={{ top: 60, left: "4%" }}><use href="#nube1" /></svg>
      <svg className="nube deriva" width="160" height="104" viewBox="0 0 186 120" aria-hidden="true" style={{ top: 250, right: "5%", animationDuration: "13s" }}><use href="#nube2" /></svg>
      <svg className="nube deriva" width="130" height="81" viewBox="0 0 186 116" aria-hidden="true" style={{ bottom: 120, left: "12%", animationDuration: "15s", opacity: 0.8 }}><use href="#nube1" /></svg>

      <div className="sol-hero">
        <div className="flotar">
          <svg width="260" height="260" viewBox="-150 -150 300 300" role="img" aria-label="Sol sonriente">
            <g className="rayos">
              {RAYOS.map((i) =>
                i % 2 === 0 ? (
                  <path key={i} d="M0,-146 L14,-98 L-14,-98Z" fill="#F7B32B" transform={`rotate(${i * 30})`} />
                ) : (
                  <path key={i} d="M0,-124 L9,-96 L-9,-96Z" fill="#F28C28" transform={`rotate(${i * 30})`} />
                )
              )}
            </g>
            <circle r="86" fill="#F7B32B" />
            <circle r="74" fill="#FFCB4D" />
            <path d="M-38,-10 q12,-14 24,0 M14,-10 q12,-14 24,0" fill="none" stroke="#6B3205" strokeWidth="6" strokeLinecap="round" />
            <circle cx="-44" cy="16" r="11" fill="#F28C6B" opacity=".7" />
            <circle cx="44" cy="16" r="11" fill="#F28C6B" opacity=".7" />
            <path d="M-26,22 q26,28 52,0" fill="none" stroke="#6B3205" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <p className="eyebrow" style={{ marginTop: 20, color: "var(--olivo-900)", letterSpacing: ".22em" }}>Promoción 2026 · Nivel Inicial</p>
      <h1>INTICHA</h1>
      <p className="sub">Rayo de luz · pequeño sol</p>
      <a href="#invitacion" className="bajar flotar" aria-label="Bajar para ver más">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </a>
    </header>
  );
}
