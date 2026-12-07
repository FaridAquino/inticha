import { PATRON_SHIPIBO } from "./graficos.js";

// Franja decorativa inspirada en el kené shipibo-konibo
export default function FranjaShipiba() {
  return (
    <svg className="chakana" aria-hidden="true">
      <defs dangerouslySetInnerHTML={{ __html: PATRON_SHIPIBO }} />
      <rect width="100%" height="62" fill="url(#shipibo)" />
    </svg>
  );
}
