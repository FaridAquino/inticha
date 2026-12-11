import { CONFIG } from "../config.js";

export default function PiePagina() {
  return (
    <footer id="cierre">
      <svg width="56" height="56" viewBox="-60 -60 120 120" aria-hidden="true">
        <g className="rayos"><circle r="47" fill="none" stroke="#F7B32B" strokeWidth="12" strokeDasharray="6 8" /></g>
        <circle r="33" fill="#FFCB4D" />
      </svg>
      <span className="marca">INTICHA 2026</span>
      <span className="ie">Nivel Inicial · {CONFIG.institucion}</span>
    </footer>
  );
}
