import { useState } from "react";
import { CONFIG, rutaFoto } from "../config.js";
import { Palmera } from "./Decoracion.jsx";

const Pin = ({ color = "#52611A", size = 40, grosor = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export default function Invitacion() {
  const [fotoOk, setFotoOk] = useState(Boolean(CONFIG.fotoGeneral));
  const mapa = CONFIG.mapa || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONFIG.lugar);

  return (
    <section className="evento decorado" id="invitacion">
      <Palmera soloPc style={{ left: "1%" }} />
      <Palmera chica espejo soloPc style={{ right: "2%" }} />

      <div className="rv" style={{ textAlign: "center" }}>
        <h2 className="h2" style={{ margin: 0 }}>Te invitamos a nuestra promoción</h2>
      </div>

      <figure className="foto-grupo rv">
        {fotoOk && (
          <img src={rutaFoto(CONFIG.fotoGeneral)} alt="Foto general de la Promoción INTICHA" onError={() => setFotoOk(false)} />
        )}
        {!fotoOk && (
          <div className="foto-vacia">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#52611A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>
            <span>Aquí va la foto general de la promoción</span>
          </div>
        )}
      </figure>

      <div className="tarjetas">
        <div className="tarjeta rv">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#52611A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
          <span className="etq">Fecha</span>
          <span className="dato">{CONFIG.fecha}</span>
        </div>
        <div className="tarjeta rv">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#52611A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
          <span className="etq">Hora</span>
          <span className="dato">{CONFIG.hora}</span>
        </div>
        <div className="tarjeta tarjeta-lugar rv">
          <Pin />
          <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: "1 1 220px" }}>
            <span className="etq">Lugar</span>
            <span className="dato">{CONFIG.lugar}</span>
          </div>
          <a className="btn btn-oscuro" href={mapa} target="_blank" rel="noopener noreferrer">
            <Pin color="#FFCB4D" size={22} grosor={2.2} />
            Ver ubicación
          </a>
        </div>
      </div>
    </section>
  );
}
