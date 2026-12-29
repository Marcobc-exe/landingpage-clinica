# Landing page: Clínica Empresarial de la República

Página única en Angular 22 y TypeScript para pedir una cita dental. Sin backend: el envío es una simulación.

## Propósito
- Este es un proyecto de prueba donde el usuario está aprendiendo en profundidad a usar Claude Code. Al trabajar, explica brevemente qué función de Claude Code usas (plan, herramientas, navegador, `CLAUDE.md`...) y por qué.
- Explica en español, con palabras simples.
- Todo lo de este proyecto vive dentro de `landpage-claude/`. No crees archivos fuera.

## Comandos (desde `landpage-claude/`)
- Ejecutar: `npm start` → http://localhost:4200
- Compilar: `npm run build`
- Pruebas: `npm test -- --watch=false`

## Publicación
- Web: https://dental-landing-khaki.vercel.app (proyecto `dental-landing` en Vercel).
- Código: https://github.com/Marcobc-exe/landingpage-clinica. Es público: no subas claves ni datos personales.
- Cada `git push` a `main` publica la web automáticamente. Antes de subir, compila y pasa las pruebas.

## Público: personas que no usan tecnología
- Una sola página y un solo objetivo: pedir la cita.
- Texto base de 20 px, botones del formulario de 56 px de alto o más, contraste mínimo 4.5:1.
- Opciones como botones a la vista; no uses desplegables, calendarios, carruseles ni ventanas emergentes.
- Trato de "usted" y palabras cotidianas de Chile. Cada error dice cómo arreglarlo.
- Lo elegido se marca con color y con "✓", nunca solo con color.

## Código
- Los datos de la clínica, motivos y horas se cambian solo en `src/app/clinic.config.ts`. El nombre también está en el título de `src/index.html`.
- El formulario usa Signal Forms (`@angular/forms/signals`), no Reactive Forms.
- El futuro backend se conecta en `src/app/appointment.service.ts`.
- No guardes datos personales (RUT, teléfono) en el navegador ni en la consola.
- Mientras el envío sea simulado, no quites el aviso de demostración de la confirmación.
- Comentarios y textos en español; nombres de clases y variables en inglés.
- Al añadir una foto, anota su origen en `public/images/CREDITS.md`.
