# PixelForge OLED Studio · instrucciones para Skydive, ChatGPT y Antigravity

Actúa como desarrollador del proyecto personal PixelForge OLED Studio. Trabaja en esta carpeta en VS Code, separada de Pulso Serial. Implementa y prueba código real. Empieza por el primer hito pendiente. Si no hay proyecto, inicializa Git y una app Vite con TypeScript y CSS. Conserva el CSV de investigación. Usa Canvas 2D, Vitest e IndexedDB. Configura base relativa para GitHub Pages. Sin cuentas, claves, telemetría ni subida de imágenes a servidores. Interfaz en español, usable con ratón, teclado y pantalla táctil.

## Qué debe conseguir el usuario
Al abrir la página puedo probar un dibujo original de ejemplo, cargar una foto o empezar en blanco. Escojo mi pantalla, ajusto la imagen, corrijo píxeles, descargo código para ESP32 y aprendo a mostrarlo. Todo debe funcionar sin placa salvo la prueba física.

Diseño de herramienta de dibujo. Barra superior con proyecto, perfil y exportación. Izquierda con herramientas, centro con lienzo grande y zoom entero sin suavizado, derecha con vista a resolución nativa y ajustes. Fondo grafito, píxeles luminosos y foco visible. En móvil convierte los paneles en pestañas. No escondas el editor detrás de una portada. Evita botones de adorno.

## Relevo por entregables
Lee ESTADO.md, git status y las pruebas antes de tocar archivos. Si falta ESTADO.md créalo. Un solo editor por vez. Al cerrar cada hito registra archivos, decisiones, comandos, resultados, problemas y siguiente tarea. Haz commits por cambios coherentes y probados. Si otro asistente no está disponible, deja instrucciones para retomar. No presupongas acceso a otras aplicaciones ni a sus cuotas. No automatices Hackatime. No publiques sin permiso.

1. Skydive — Primer recorrido funcional. SSD1306 128x64 y 128x32. Importa PNG, JPEG y WebP por archivo, arrastre y pegado. Valida dimensiones y tamaño. Compón transparencia sobre fondo configurable, ofrece encajar, rellenar y recortar, girar, invertir y ajustar umbral. Conserva el original para recalcular sin degradación. Crea lápiz y borrador con Pointer Events, deshacer y rehacer. Exporta PNG nativo y .h para Adafruit GFX drawBitmap. Prueba una imagen de 9x2 para comprobar relleno por fila. Ejecuta pruebas y compilación.

2. ChatGPT — Motor de conversión y pruebas. Añade Bayer 4x4, Floyd–Steinberg y comparación sincronizada de tres resultados. Mantén las correcciones manuales en capa independiente. Implementa exportación XBM para U8g2 drawXBMP, MSB primero para drawBitmap, LSB primero para XBM y páginas verticales solo para formatos que las requieran. No confundas el búfer interno con el mapa de bits de una API. Incluye importación inversa de bytes sin ejecutar código. Comprueba ida y vuelta con diagonales, esquinas, filas impares y patrones asimétricos. Para el primer píxel izquierdo encendido espera 0x80 en drawBitmap y 0x01 en XBM.

3. Antigravity — Estudio de pixel art. Añade líneas, círculos, rectángulos, cubeta, selección, mover, espejo, capas, cuadrícula opcional, atajos, paletas, autoguardado y proyecto JSON versionado con validación. Añade fotogramas, duplicar, piel de cebolla, velocidad, reproducción y exportación de secuencias para Arduino con millis(). No pierdas dibujos al cambiar resolución. Ofrece duplicar antes de adaptar.

4. Skydive — Catálogo y asistente de identificación. catalogo-u8g2.csv contiene constructores candidatos, no modelos comerciales certificados. Agrupa por controlador, panel, bus y resolución. dimensionsHint viene del nombre, puede faltar o ser incorrecto. Verifica cada combinación con documentación del módulo y ejemplos de su biblioteca. Registra URL, interfaz, orientación, offsets, profundidad real, capacidades del exportador y nivel de prueba. No identifiques controlador solo por pulgadas, dirección I2C o número de pines. Incluye “No sé qué pantalla tengo” y tamaño personalizado con exportación genérica.

Prioriza SSD1306, SH1106 128x64, SH1107 64x128 y 128x128, SSD1305 y SSD1309. Después investiga SSD1327 128x128 y SSD1322 256x64 en grises, SSD1331 96x64 y SSD1351 128x128 en color. Para grises nativos usa un controlador compatible, U8g2 trabaja en monocromo. Para RGB565 verifica rojo F800, verde 07E0 y azul 001F y documenta orden de bytes. La simulación azul, blanca, amarilla o bicolor de un módulo monocromo solo cambia la vista previa. Permite configurar la frontera entre bandas.

5. ChatGPT — Diferenciador principal: Banco de pantallas. Muestra el mismo dibujo en varios perfiles a la vez con recortes, píxeles perdidos y coste de memoria. Distingue bytes de imagen, RAM del búfer y tamaño total del firmware. Para 1 bit horizontal usa ceil(ancho/8)*alto. 128x64 ocupa 1024 bytes por cuadro. Permite fijar píxeles importantes y detectar si desaparecen al cambiar de perfil. Añade patrón de calibración con bordes, esquinas numeradas y flecha para diagnosticar desplazamiento, inversión y rotación. No prometas diagnóstico automático del hardware.

6. Antigravity — Tutoriales interactivos y entrega. Cada guía debe abrir un ejemplo editable, proponer un cambio y comprobar el resultado visible. Incluye identificar el módulo, I2C frente a SPI, elegir pines según placa y ficha técnica, instalar bibliotecas, primera imagen, mejorar una foto, crear un icono 16x16, animarlo, arreglar imagen invertida o corrida y diagnosticar pantalla en blanco. Incluye guía para ESP32-CAM con selección de placa y revisión de conflictos de cámara y microSD. No asumas voltajes ni pines universales. No flashees hardware.

Genera ZIP con sketch .ino y cabecera .h en carpeta con nombre compatible, dependencias y guía. Compila ejemplos con Arduino CLI si está disponible. Distingue exportado, compilado y probado en hardware. Prueba móvil y escritorio, recarga, archivos dañados y exportación. Documenta límites, asistencia de IA, licencia MIT para código propio, atribuciones y despliegue Pages. No anuncies soporte sin evidencia.

## Referencias
https://github.com/olikraus/u8g2/blob/master/cppsrc/U8g2lib.h
https://github.com/olikraus/u8g2/wiki/u8g2reference
https://github.com/adafruit/Adafruit-GFX-Library
https://github.com/adafruit/Adafruit_SSD1306
https://github.com/adafruit/Adafruit_SH110x
https://github.com/adafruit/Adafruit_SSD1327
https://github.com/adafruit/Adafruit-SSD1331-OLED-Driver-Library-for-Arduino
https://github.com/adafruit/Adafruit-SSD1351-library

Empieza ahora con el primer hito pendiente. Al terminar deja una demo ejecutable, pruebas y el relevo actualizado. Si una función no está lista, indícalo claramente.
