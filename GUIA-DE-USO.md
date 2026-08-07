# Invitación digital de Ian Jafet

Proyecto web responsive creado con React, Next.js/Vinext, CSS moderno y JavaScript/TypeScript.

## Ejecutar en local

1. Instala Node.js 22 o posterior.
2. Descomprime el archivo y abre una terminal en la carpeta.
3. Ejecuta `npm install`.
4. Ejecuta `npm run dev`.
5. Abre la dirección local que aparezca en la terminal.

## Contenido principal

- `app/page.tsx`: estructura, textos e interacciones.
- `app/globals.css`: diseño responsive y animaciones.
- `app/layout.tsx`: título, descripción e idioma.
- `public/media`: fotos y videos utilizados por la invitación.

## Personalización rápida

- La fecha del contador está en `app/page.tsx`, en `EVENT_DATE`. Está configurada como `2026-08-16T17:00:00-05:00`, correspondiente a Cancún.
- El botón de RSVP abre WhatsApp con un mensaje ya redactado y permite elegir el chat destinatario. Para enviarlo siempre a un número específico, cambia `https://wa.me/?text=` por `https://wa.me/52NUMERO?text=` dentro de `sendRSVP`.
- La ubicación y el enlace de mapa se controlan con `MAP_URL`.

## Compilar para publicación

Ejecuta `npm run build`. El proyecto ya fue validado con su compilación de producción.
