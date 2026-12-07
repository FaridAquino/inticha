import { useCallback, useEffect } from "react";
import SvgDefs from "./components/SvgDefs.jsx";
import Intro from "./components/Intro.jsx";
import Portada from "./components/Portada.jsx";
import FranjaShipiba from "./components/FranjaShipiba.jsx";
import Invitacion from "./components/Invitacion.jsx";
import Promocion from "./components/Promocion.jsx";
import Confirmar from "./components/Confirmar.jsx";
import PiePagina from "./components/PiePagina.jsx";

export default function App() {
  // Cuando las nubes se abren: se habilita el scroll y aparece el sol
  const abrirPagina = useCallback(() => {
    document.body.classList.remove("cargando");
    document.body.classList.add("listo");
  }, []);

  // Animación al hacer scroll: cada elemento .rv aparece al entrar en pantalla
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observador.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".rv").forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  return (
    <>
      <SvgDefs />
      <Intro onAbrir={abrirPagina} />
      <Portada />
      <FranjaShipiba />
      <main>
        <Invitacion />
        <Promocion />
        <FranjaShipiba />
        <Confirmar />
      </main>
      <PiePagina />
    </>
  );
}
