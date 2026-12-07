// =========================================================
// CONFIGURACIÓN — cambia aquí los datos de la ceremonia
// =========================================================
export const CONFIG = {
  fecha: "Miércoles 16 de diciembre de 2026",
  hora: "[Hora]",
  lugar: "Local de recepciones El Golazo",
  fechaLimite: "[fecha límite]",
  maestra: "[Nombre de la maestra]",
  institucion: "[Nombre de la Institución Educativa]",

  // Número de WhatsApp con código de país, sin + ni espacios. Ej.: "51987654321"
  // Si se deja vacío, WhatsApp pedirá elegir el contacto.
  whatsapp: "",

  // Enlace de Google Maps (opcional). Si se deja vacío, se busca el texto de "lugar".
  mapa: "",

  // Fotos: van en la carpeta public/fotos
  fotoGeneral: "promocion.jpg",
  alumnos: [
    { nombre: "[Nombre 1]", foto: "1.jpg" },
    { nombre: "[Nombre 2]", foto: "2.jpg" },
    { nombre: "[Nombre 3]", foto: "3.jpg" },
    { nombre: "[Nombre 4]", foto: "4.jpg" },
    { nombre: "[Nombre 5]", foto: "5.jpg" },
    { nombre: "[Nombre 6]", foto: "6.jpg" },
    { nombre: "[Nombre 7]", foto: "7.jpg" },
    { nombre: "[Nombre 8]", foto: "8.jpg" },
    { nombre: "[Nombre 9]", foto: "9.jpg" },
    { nombre: "[Nombre 10]", foto: "10.jpg" },
    { nombre: "[Nombre 11]", foto: "11.jpg" },
    { nombre: "[Nombre 12]", foto: "12.jpg" },
    { nombre: "[Nombre 13]", foto: "13.jpg" },
    { nombre: "[Nombre 14]", foto: "14.jpg" },
    { nombre: "[Nombre 15]", foto: "15.jpg" },
    { nombre: "[Nombre 16]", foto: "16.jpg" },
    { nombre: "[Nombre 17]", foto: "17.jpg" },
    { nombre: "[Nombre 18]", foto: "18.jpg" }
  ],
};

// Ruta de una foto dentro de public/fotos (funciona también en GitHub Pages)
export const rutaFoto = (archivo) => (archivo ? `${import.meta.env.BASE_URL}fotos/${archivo}` : "");
