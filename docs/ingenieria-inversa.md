# Ingeniería inversa · <Sitio de referencia>

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>1. Ruta clara arriba de la página: Se muestra un recorrido tipo migas de pan (`Home > Imagen > Efectos fotográficos`) para que el usuario sepa dónde está y pueda volver atrás fácilmente.
2. Página en español desde el inicio: La web ya viene configurada en español (`lang="es"`) y de izquierda a derecha, lo que facilita la lectura sin cambiar ajustes.
3. Mucha publicidad y ofertas visibles: Arriba aparece un banner promocional con cuenta regresiva y botones de oferta que llaman mucho la atención antes de explorar los efectos.
4. Barra flotante abajo y botones fijos: Hay una barra pegada en la parte inferior y un botón flotante a un lado que acompañan al bajar, pero ocupan espacio sobre la pantalla.
5. Títulos grandes y textos fáciles de leer: Los encabezados se ven grandes y llamativos, y el tamaño de las letras cambia según el tamaño de la pantalla.
6. Cambio claro entre celular y computador: En `375 px` (celular) el menú se esconde en un ícono de tres líneas y todo se acomoda en una columna; en `1280 px` (computador) se ve el menú completo y los bloques se reparten a los lados.
7. Carga pesada con muchas peticiones: Al abrir la página se descargan cientos de archivos y varios megabytes de datos, lo que hace que cargue con más peso del necesario.
8. Avisos y errores ocultos en la consola: Aunque a simple vista la página se ve, por dentro aparecen mensajes de error y avisos de herramientas externas que no cargaron bien o tardaron en responder.
9. La prueba de velocidad se trabó en vivo: Al intentar medir la página con Lighthouse, el sitio dejó de responder y no mostró los puntajes de forma limpia.
10. Cosas por mejorar en accesibilidad y claridad: Se notan detalles mejorables como textos alternativos en imágenes, etiquetas claras en botones/campos, buen contraste de colores y menos elementos distractores.
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- ¿Qué etiquetas semánticas usa (`header`, `nav`, `main`, `article`…)? ¿Cuáles faltan?
- ¿Cómo está organizado el layout (Flexbox, Grid)?

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| --- | --- |
| Color principal | |
| Color de fondo | |
| Tipografía de títulos | |
| Tipografía de texto | |
| Tamaño base del texto | |
| Espaciado típico | |
| Radio de bordes | |

## 3. Red (pestaña Network → Fetch/XHR)

- ¿Qué peticiones hace al cargar? ¿A qué URL?
- ¿Qué formato tienen los datos (JSON)? Pega un ejemplo resumido.
- ¿Qué pasa en la red cuando filtras o buscas?

## 4. Estado (pestaña Application)

- ¿Qué guarda en la URL (parámetros)?
- ¿Qué guarda en cookies y localStorage?

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original | Mi versión |
| --- | --- | --- |
| Rendimiento | | |
| Accesibilidad | | |
| Buenas prácticas | | |

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | | |

## 7. Tres mejoras que hice en mi versión (H1.3)

1.
2.
3.
