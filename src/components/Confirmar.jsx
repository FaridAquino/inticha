import { useState } from "react";
import { CONFIG } from "../config.js";
import { Gallito, Palmera } from "./Decoracion.jsx";

export default function Confirmar() {
  const [nombre, setNombre] = useState("");
  const [aviso, setAviso] = useState("");

  const mensaje = `¡Hola! Confirmo mi asistencia a la ceremonia de la Promoción INTICHA.\nNombre: ${nombre.trim()}`;
  const enlace = `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;

  const alConfirmar = (ev) => {
    if (!nombre.trim()) {
      ev.preventDefault();
      setAviso("Escribe tu nombre para confirmar, por favor.");
      document.getElementById("nombre")?.focus();
    }
  };

  return (
    <section id="confirmar" className="confirmar decorado">
      <Palmera espejo soloPc style={{ right: "1%" }} />
      <Palmera chica soloPc style={{ left: "3%" }} />
      <Gallito soloPc style={{ bottom: 40, left: "8%" }} />

      <form className="form rv" noValidate onSubmit={(e) => e.preventDefault()}>
        <div>
          <h2 className="h2">Confirma tu asistencia</h2>
          <p className="nota">Nos encantará que nos acompañes. Confirma antes del {CONFIG.fechaLimite}.</p>
        </div>
        <div className="campo">
          <label htmlFor="nombre">Tu nombre</label>
          <input
            id="nombre"
            type="text"
            autoComplete="name"
            placeholder="Ej.: Familia Quispe Rojas"
            value={nombre}
            onChange={(e) => { setNombre(e.target.value); setAviso(""); }}
          />
        </div>
        <p className="aviso" role="alert">{aviso}</p>
        <a className="btn btn-wa" href={enlace} target="_blank" rel="noopener noreferrer" onClick={alConfirmar}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 1-13.3 7.9L3 21l1.2-4.5A9 9 0 1 1 21 12z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
          Confirmar por WhatsApp
        </a>
      </form>
    </section>
  );
}
