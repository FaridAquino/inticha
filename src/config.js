// =========================================================
// CONFIGURACIÓN — cambia aquí los datos de la ceremonia
// =========================================================
export const CONFIG = {
  fecha: "Miércoles 16 de diciembre de 2026",
  hora: "5:00 p. m.",
  lugar: "Local de recepciones El Golazo",
  maestra: "Laura Corrilloclla Ninahuanca",
  institucion: "Santa Ana 248 Perené",

  // Fotos: van en la carpeta public/fotos
  fotoGeneral: "promocion.jpeg",
  fotoMaestra: "fotoProfesora-retrato.webp", // recorte de fotoProfesora.jpeg
  alumnos: [
    { nombre: "Adham", foto: "fotoAdham.jpeg" },
    { nombre: "Bayron", foto: "fotoBayron.jpeg" },
    { nombre: "Brandom", foto: "fotoBrandom.jpeg" },
    { nombre: "Christopher", foto: "fotoChristopher.jpeg" },
    { nombre: "Enzo", foto: "fotoEnzo.jpeg" },
    { nombre: "Erling", foto: "fotoErling.jpeg" },
    { nombre: "Gael", foto: "fotoGael.jpeg" },
    { nombre: "Ithan", foto: "fotoIthan.jpeg" },
    { nombre: "Julia", foto: "fotoJulia.jpeg" },
    { nombre: "Kenzie", foto: "fotoKenzie.jpeg" },
    { nombre: "Lian", foto: "fotoLian.jpeg" },
    { nombre: "Maykel", foto: "fotoMaykel.jpeg" },
    { nombre: "Nicolás", foto: "fotoNicolás.jpeg" },
    { nombre: "Tahiel", foto: "fotoTahiel.jpeg" },
    { nombre: "Uziel", foto: "fotoUziel.jpeg" },
    { nombre: "Valeria", foto: "fotoValeria.jpeg" },
    { nombre: "Victoria", foto: "fotoVictoria.jpeg" },
    { nombre: "Zaid", foto: "fotoZaid.jpeg" }
  ],
};

// Ruta de una foto dentro de public/fotos (funciona también en GitHub Pages)
export const rutaFoto = (archivo) => (archivo ? `${import.meta.env.BASE_URL}fotos/${archivo}` : "");
