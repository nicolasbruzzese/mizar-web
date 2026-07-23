# Mizar — Guías de UX y movimiento

## 1. Objetivo

Las animaciones y transiciones de Mizar deben ayudar a comprender la interfaz. Cada movimiento tiene que comunicar con claridad:

- qué elemento apareció;
- qué acción se realizó;
- qué opción está seleccionada;
- dónde está el usuario;
- cuál es el siguiente paso.

El movimiento no debe ser decorativo por defecto. Si una animación no mejora la orientación, la respuesta o la continuidad de una tarea, debe omitirse.

## 2. Principios

- **Movimiento funcional:** cada animación debe explicar un cambio, reforzar una acción o guiar la atención.
- **Animaciones breves:** la interfaz debe responder con rapidez y nunca sentirse demorada por una transición.
- **Opacity y transform:** priorizar cambios de `opacity` y `transform` porque ofrecen buen rendimiento y reducen los saltos de layout.
- **Sin movimiento constante:** evitar elementos que pulsen, floten o se desplacen de manera permanente.
- **Sin rebotes exagerados:** no utilizar efectos elásticos o movimientos que resten seriedad y claridad.
- **Una animación importante por momento:** evitar que varios elementos compitan simultáneamente por la atención.
- **Accesibilidad:** ningún significado puede depender únicamente del movimiento. Los cambios deben seguir siendo comprensibles mediante texto, color, iconos y estructura.
- **Movimiento reducido:** respetar `prefers-reduced-motion` y ofrecer una experiencia equivalente con transiciones mínimas o instantáneas.

## 3. Duraciones

Usar estos rangos como referencia:

- Microinteracciones: **140–200 ms**.
- Botones: **160–220 ms**.
- Tarjetas: **220–320 ms**.
- Preguntas estilo Typeform: **300–420 ms**.
- Aparición de secciones: **400–600 ms**.

Elegir la duración más corta que permita comprender el cambio. Las interacciones frecuentes deben sentirse más rápidas que las transiciones de contexto.

## 4. Curvas

- Usar `ease-out` para entradas: el elemento llega con rapidez y se acomoda suavemente.
- Usar `ease-in` para salidas: el elemento comienza de forma gradual y abandona la vista con rapidez.
- Usar `ease-in-out` para cambios entre estados relacionados.

Evitar curvas elásticas o personalizadas que produzcan rebotes pronunciados.

## 5. Landing page

- Las secciones pueden aparecer cuando ingresan al viewport.
- La entrada debe combinar `opacity` de `0` a `1` y `translateY` de `20–28px` a `0`.
- Cada animación se ejecutará una sola vez por visita a la página.
- En grupos de elementos se admite un stagger de **60–100 ms**.
- No animar textos palabra por palabra.
- Evitar animar todas las secciones: usar el efecto únicamente cuando ayude a ordenar la lectura.
- Con movimiento reducido, mostrar el contenido directamente, sin desplazamiento.

## 6. Botones

- Aplicar una elevación mínima en hover, con un desplazamiento vertical máximo de `2px`.
- Los iconos direccionales pueden desplazarse hasta `3px` en el sentido de la acción.
- Aplicar `scale(0.98)` durante el estado active para reforzar la respuesta táctil.
- Mantener visibles y claros los estados hover, focus-visible y active aunque se reduzca el movimiento.
- Los botones deshabilitados no deben elevarse, escalar, desplazar iconos ni aumentar su sombra.
- El CTA principal debe conservar mayor jerarquía que los botones secundarios.

## 7. Tarjetas

- Elevar únicamente las tarjetas interactivas, con un desplazamiento vertical máximo de `3px`.
- Acompañar la elevación con cambios suaves de borde y sombra.
- Las tarjetas puramente informativas deben permanecer estáticas al pasar el cursor.
- La interactividad no puede depender solo del hover: debe existir una acción identificable y soporte de foco cuando corresponda.
- Evitar cambios de tamaño que muevan el contenido circundante.

## 8. Formularios estilo Typeform

- Mostrar una pregunta principal por pantalla.
- Mantener el contenido centrado y con una longitud de lectura cómoda.
- Conservar el progreso siempre visible y actualizado.
- Presentar opciones grandes, claras y fáciles de seleccionar en pantallas táctiles.
- Permitir recorrer y seleccionar opciones con teclado, con focus-visible evidente.
- Al avanzar, la pregunta actual debe salir en la dirección opuesta a la entrada de la siguiente.
- Al retroceder, invertir la dirección del movimiento para conservar la lógica espacial.
- Mantener una altura estable durante las transiciones para evitar saltos de layout.
- El avance automático debe usarse solamente cuando la selección sea inequívoca y no requiera revisión inmediata.
- No bloquear la navegación mientras termina una animación.
- Con movimiento reducido, reemplazar la transición direccional por un cambio inmediato o un fundido muy breve.

## 9. Selección de opciones

- Marcar la opción seleccionada con borde turquesa.
- Utilizar fondo `teal-50` como refuerzo visual.
- Mostrar un check visible que no dependa de la animación para comunicar la selección.
- Limitar la escala a un máximo de `1.01`.
- Cuando corresponda avanzar automáticamente, esperar entre **250 y 400 ms** para que la persona pueda reconocer su elección.
- No avanzar automáticamente en preguntas con selección múltiple, texto libre o consecuencias difíciles de revertir.

## 10. Progreso

- Animar únicamente el ancho de la barra.
- Utilizar una duración de **300–500 ms**.
- Mostrar porcentajes reales, coherentes con el estado del recorrido y limitados entre `0` y `100`.
- Mantener estable el contenedor de la barra para evitar saltos visuales.
- Incluir `aria-valuemin`, `aria-valuemax` y `aria-valuenow`.

## 11. Pantalla de preparación

- Mostrar el símbolo de Mizar como ancla visual.
- Se admite un pulso suave y lento, sin cambios bruscos de escala o luminosidad.
- Presentar mensajes progresivos que expliquen qué está preparando Mizar.
- Mantener la secuencia completa entre **1,8 y 2,8 segundos**.
- Continuar automáticamente al finalizar, sin exigir una acción adicional.
- Ofrecer una alternativa inmediata y estática cuando esté activo `prefers-reduced-motion`.
- La preparación simulada nunca debe ocultar una demora real indefinida.

## 12. Mensajes de éxito

- Se puede animar la aparición o el trazado de un check.
- Acompañar el icono con un mensaje breve y concreto.
- Mostrar el progreso actualizado junto con el resultado cuando sea relevante.
- Limitar la celebración a un cambio sutil de escala, color u opacidad.
- No utilizar confeti excesivo ni efectos que cubran la interfaz.
- El mensaje debe ser comprensible aunque la animación esté desactivada.

## 13. Restricciones

- No bloquear la navegación para completar una animación.
- No usar parallax excesivo.
- No usar video de fondo.
- No usar carruseles automáticos.
- No usar scroll horizontal.
- No instalar inicialmente librerías de animación.
- Implementar las animaciones con CSS, React e `IntersectionObserver`.
- No animar propiedades que provoquen cambios de layout cuando exista una alternativa mediante `transform` u `opacity`.
- No ocultar información esencial hasta que JavaScript ejecute una animación.
