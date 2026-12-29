# PixelForge · relevo de fase 1

Proyecto local con Git. Sin publicación ni pruebas con hardware. Un editor a la vez. Leer PROMPT.md antes de seguir.

## Arranque
Ejecutar npm ci al clonar y npm run dev -- --port 5179. Abrir http://localhost:5179/. Guardar conserva una única copia en IndexedDB por origen. Abrir recupera esa copia. Cambiar de puerto cambia el almacenamiento visible.

## Arquitectura
index.html y style.css definen paneles y pestañas móviles. main.ts maneja Canvas, Pointer Events, historial de 30 estados, importación y persistencia. La fuente se conserva y los trazos se guardan en una máscara independiente (-1 sin cambio, 0 apagado, 1 encendido). Los ajustes y giros afectan a la fuente. Recortar toma el centro sin escalar. Cambiar de altura remuestrea trazos y puede perder detalle. Deshacer recupera el estado anterior.

engine.ts usa luminancia ponderada y empaquetado por filas MSB. El .h requiere Arduino y una pantalla inicializada. Incluir pixelforge.h, llamar a display.clearDisplay(), display.drawBitmap(0,0,imagen,128,64,1) y display.display(). Usar 32 para el perfil bajo. No es un sketch completo.

## Verificación
npm test pasó dos casos en engine.test.ts. npm run build pasó con base relativa. Con Vite activo, node smoke.mjs pasó en Chrome a 1366 y 390 px con toque emulado, deshacer, rehacer, cambio de perfil, descarga PNG y 512 bytes en .h, reimportación PNG, rechazo de archivo corrupto y recuperación tras recarga. Pendiente probar JPEG, WebP, arrastre y pegado manualmente. El límite de dimensiones se comprueba después de decodificar. No se compiló el .h en Arduino.

## Siguiente hito
Fase 2 del PROMPT.md. Empezar por Bayer y Floyd–Steinberg en engine.ts con pruebas antes de integrar comparación y XBM. Conservar el CSV como investigación. Solo están implementados los dos tamaños SSD1306. No hay sincronización automática entre asistentes.
