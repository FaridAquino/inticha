// Palmeras y gallito de las rocas que se mueven suavemente en el fondo
export function Palmera({ chica = false, espejo = false, soloPc = false, style }) {
  const clases = ["deco", "palma", chica && "chica", soloPc && "solo-pc"].filter(Boolean).join(" ");
  return (
    <svg className={clases} viewBox="0 0 230 370" aria-hidden="true" style={style}>
      <use href="#palmera" transform={espejo ? "translate(230 0) scale(-1 1)" : undefined} />
    </svg>
  );
}

export function Gallito({ soloPc = false, className = "", style }) {
  return (
    <img
      className={["deco gallito", soloPc && "solo-pc", className].filter(Boolean).join(" ")}
      src={`${import.meta.env.BASE_URL}gallitoRocas-web.webp`}
      alt=""
      aria-hidden="true"
      style={style}
    />
  );
}
