# ChromaLab 4to — Versión Directa (Doble Clic o IP Local)

## ¿Por qué antes salía en blanco?
Los navegadores bloquean por seguridad (`CORS`) la carga de archivos externos `.ts` mediante `<script type="text/babel" src="./app.ts">` cuando se abre el archivo directamente con doble clic (`file://`).

## Solución aplicada
- `app.ts`: Se conserva el código fuente original en TypeScript para referencia académica.
- `app.js`: Código compilado en JavaScript estándar listo para ejecutarse al instante sin servidores ni consola.
- `index.html`: Enlaza directamente `./app.js`.

## Cómo abrirlo
1. **En tu computadora (sin servidor):** Haz doble clic directamente sobre `index.html` y cargará al instante.
2. **En red local (IP Local para alumnos):** Abre la carpeta con *Live Server* (VS Code) o XAMPP/Laragon y comparte `http://[TU-IP-LOCAL]:5500/index.html`.
