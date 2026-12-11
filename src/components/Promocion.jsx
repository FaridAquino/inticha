import { useState } from "react";
import { CONFIG, rutaFoto } from "../config.js";
import { Gallito, Palmera } from "./Decoracion.jsx";

const AROS = ["#F7B32B", "#F28C28", "#A9B84F", "#FFB347", "#F28C6B"];

function Alumno({ alumno, i }) {
  const [fotoOk, setFotoOk] = useState(Boolean(alumno.foto));
  const inicial = (alumno.nombre.replace(/[[\]]/g, "").trim()[0] || "★").toUpperCase();
  return (
    <figure className="alumno rv" style={{ margin: 0, transitionDelay: `${(i % 5) * 80}ms` }}>
      <div className="marco">
        <svg viewBox="-60 -60 120 120" aria-hidden="true">
          <g className="rayos" style={{ animationDuration: `${24 + (i % 4) * 6}s` }}>
            <circle r="54" fill="none" stroke={AROS[i % AROS.length]} strokeWidth="9" strokeDasharray={i % 2 ? "5 7" : "10 6"} />
          </g>
        </svg>
        <div className="foto">
          <b>{inicial}</b>
          {fotoOk && <img src={rutaFoto(alumno.foto)} alt={"Foto de " + alumno.nombre} onError={() => setFotoOk(false)} />}
        </div>
      </div>
      <figcaption><span>{alumno.nombre}</span></figcaption>
    </figure>
  );
}

export default function Promocion() {
  return (
    <section className="promo decorado" id="promocion">
      <Gallito soloPc style={{ top: 6, right: "3%" }} />
      <Palmera soloPc style={{ left: 0 }} />
      <Palmera chica soloPc style={{ left: "9%" }} />

      <div className="rv" style={{ textAlign: "center", maxWidth: 720 }}>
        <p className="eyebrow">{CONFIG.alumnos.length} pequeños soles</p>
        <h2 className="h2">Conoce a nuestra promoción</h2>
      </div>

      <div className="galeria">
        {CONFIG.alumnos.map((a, i) => <Alumno key={i} alumno={a} i={i} />)}
      </div>

      <figure className="dedicatoria rv" id="dedicatoria">
        <div className="maestra-foto">
          <svg viewBox="-60 -60 120 120" aria-hidden="true">
            <g className="rayos"><circle r="55" fill="none" stroke="#F7B32B" strokeWidth="8" strokeDasharray="10 6" /></g>
          </svg>
          <img src={rutaFoto(CONFIG.fotoMaestra)} alt={"Foto de la maestra " + CONFIG.maestra} />
        </div>
        <blockquote>«Gracias, mis pequeños soles, por haber sido luz en mi vida.»</blockquote>
        <figcaption>— {CONFIG.maestra}</figcaption>
      </figure>
    </section>
  );
}
