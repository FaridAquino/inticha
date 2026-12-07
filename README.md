# Promoción INTICHA — invitación web (React + Vite)

## Ejecutar en tu laptop
La primera vez: doble clic en **INSTALAR-Y-ABRIR.bat** (instala Node.js y Git si faltan, las dependencias, abre VS Code y la página).

Luego, desde la terminal de VS Code:
```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:5173
```

## Cambiar los datos
- Fecha, hora, lugar, WhatsApp, nombres: `src/config.js`
- Fotos: carpeta `public/fotos` (`promocion.jpg` y `1.jpg` … `18.jpg`)

## Estructura
| Archivo | Sección de la página |
|---|---|
| `src/components/Intro.jsx` | Nubes + "Bienvenido a mi promoción" |
| `src/components/Portada.jsx` | Sol, INTICHA, palmeras y gallito |
| `src/components/FranjaShipiba.jsx` | Franja inspirada en el kené shipibo |
| `src/components/Invitacion.jsx` | Foto general, fecha, hora y lugar |
| `src/components/Promocion.jsx` | Galería de los 18 estudiantes + dedicatoria |
| `src/components/Confirmar.jsx` | Confirmar asistencia por WhatsApp |
| `src/components/PiePagina.jsx` | Pie de página |
| `src/components/Decoracion.jsx` | Palmeras y gallito de las rocas |
| `src/index.css` | Todos los estilos y animaciones |

## Publicar en GitHub Pages
1. Crea una cuenta en github.com y un repositorio vacío llamado `inticha`.
2. En la terminal de VS Code (Ver → Terminal), dentro de esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Invitación INTICHA"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/inticha.git
   git push -u origin main
   npm run deploy
   ```
   `npm run deploy` compila la página y la sube a la rama `gh-pages`.
3. En GitHub: **Settings → Pages → Branch: `gh-pages` / root → Save**.
4. En 1–2 minutos la página estará en `https://TU_USUARIO.github.io/inticha/`.

Cada vez que cambies algo, vuelve a ejecutar `npm run deploy`.
