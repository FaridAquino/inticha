import { SIMBOLOS } from "./graficos.js";

// Define una sola vez los dibujos que se reutilizan con <use href="#...">
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs dangerouslySetInnerHTML={{ __html: SIMBOLOS }} />
    </svg>
  );
}
