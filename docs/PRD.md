# PRD — Mizar

*Documento de requisitos del producto (v1 / prototipo). Escrito para ser ejecutado por una herramienta de IA de diseño o código (Stitch, Claude design→code, Lovable, v0 u otra). Es tool-agnóstico: no asume una plataforma única. Eslogan: "Emprender acompañado".*

## 1. Nombre del producto
**Mizar.**

## 2. Resumen en una frase
Mizar es la IA que conoce tu negocio y te marca el rumbo para que no se hunda y crezca. Tu estrella para emprender.

## 3. Problema
El emprendedor vive apagando incendios: en Argentina trabaja casi 50 horas semanales (UNLP), sin saber si podrá pagar el mes. No le sobra tiempo ni formación en gestión, y los números lo confirman: solo 3 de cada 10 empresas nuevas llegan al 8º año (Senado de la Nación, 2024), y en el Cono Sur muere alrededor del 14% por año (los primeros años son los más letales). No cierran por mala idea, cierran por fallas de gestión —flujo de caja, tributario, administración—. Y ni el capital alcanza: en Uruguay, aun con apoyo estatal, el 78% no llega a los 10 años (ANII, 2025). Lo que falta no es plata, es acompañamiento continuo en el día a día.

## 4. Usuarios objetivo
Emprendedor de habla hispana de LATAM (mercado potencial: 5 países relevados). **Mercado inicial de prueba: Argentina** —arrancamos delimitado para validar antes de expandir a la región—. Negocio pequeño ya abierto o por abrir, solo o con pocos empleados. Persona guía: Marta, cafetería, 1 año, 2 empleados, Argentina.

## 5. Caso de uso central
Marta entra cada día, ve en "Para hoy" qué aprender (10 min), qué hacer en su negocio, y qué riesgo se le viene; aplica esa acción, le pregunta al mentor una duda concreta de su caja, y avanza en su hoja de ruta sin abrumarse.

## 6. Alcance del MVP
Incluye: registro/login simple · onboarding de 7 campos · perfil guardado · diagnóstico y hoja de ruta de **un módulo a fondo: "Finanzas y flujo de caja"** (niveles 0→avanzado) · tablero **"Para hoy"** con 3 tarjetas · lecciones adaptadas al negocio · **mentor** (chat) · pregunta diaria. Otros módulos (tributario, administración, etc.) **visibles pero bloqueados** ("próximamente").
IA en el prototipo = **híbrido**: contenido y respuestas mayormente pre-escritos; **el chat del mentor conectado a un modelo real** que recibe perfil + contenido curado + progreso.

## 7. Roles de usuario
- **Emprendedor** (único rol en v1): ve y edita solo sus propios datos.
- *(Admin/curador de contenido: fuera de alcance v1; el contenido se carga por semilla.)*

## 8. Pantallas principales
1. **Registro / Login** — alta y acceso.
2. **Onboarding** — formulario inicial de 7 campos (una pregunta o grupo por paso).
3. **Para hoy (home)** — las 3 tarjetas del día + acceso al mentor y a la hoja de ruta.
4. **Hoja de ruta** — módulos (Finanzas activo; resto bloqueados) y niveles con estado.
5. **Diagnóstico del módulo** — mini-cuestionario que ubica el nivel de arranque.
6. **Lección** — contenido adaptado al negocio + ejercicio de aplicación.
7. **Mizar (tu mentor)** — chat lateral o pantalla, disponible en todo el recorrido.
8. **Perfil** — datos del negocio, editables; progreso.

## 9. Requisitos funcionales
- Registro/login con email (magic link o email+contraseña).
- Onboarding que guarda 7 campos: nombre, rubro, etapa, tamaño (empleados), país/región, ¿formalizada?, autopercepción de gestión.
- Generar una hoja de ruta inicial a partir del perfil.
- Diagnóstico del módulo Finanzas (mezcla: opción múltiple + 1 pregunta abierta) que asigna un nivel (1–5) y saltea lo dominado.
- "Para hoy" arma 3 tarjetas diarias: **Aprendé** (próxima micro-lección), **Hacé** (acción para el negocio), **Atención** (aviso proactivo o tip).
- Lección: muestra contenido base "vestido" con el rubro/datos del usuario; incluye un ejercicio y marca la lección como completada.
- Mentor: responde en el contexto del negocio del usuario; puede llevar de vuelta al punto de la lección. (Conectado a un modelo real.)
- Pregunta diaria: alterna entre enseñar un concepto y hacer un check-in del negocio; la respuesta actualiza el perfil.
- Marcar progreso y desbloquear el nivel siguiente.

## 10. Modelo de datos
- **User**: id, email, nombre, creado.
- **BusinessProfile**: user_id, rubro, etapa, empleados, region, formalizada (bool), autopercepcion_gestion, objetivo.
- **Module**: id, nombre, descripcion, orden, estado (activo | bloqueado).
- **Level**: id, module_id, orden, nombre.
- **Lesson**: id, level_id, orden, titulo, contenido_base, ejercicio.
- **DiagnosticQuestion**: id, module_id, tipo (opcion | abierta), texto, opciones, peso.
- **DiagnosticResult**: user_id, module_id, nivel_asignado, fecha.
- **RoadmapItem**: user_id, module_id, level_id, estado (dominado | actual | pendiente), orden.
- **Progress**: user_id, lesson_id, estado (no_iniciada | en_progreso | completada), fecha.
- **DailyCard**: id, user_id, fecha, tipo (aprende | hace | atencion), referencia, estado.
- **DailyQuestion**: id, user_id, fecha, tipo (ensena | checkin), texto, respuesta.
- **MentorMessage**: id, user_id, rol (user | assistant), texto, timestamp.
- **ContentSource** (RAG): id, module_id, categoria (vital | tecnico | aprendizaje), texto, fuente.
Relaciones: User 1—1 BusinessProfile; Module 1—N Level 1—N Lesson; User 1—N RoadmapItem/Progress/DailyCard/DailyQuestion/MentorMessage.

## 11. Permisos
Cada usuario accede únicamente a sus propios datos (perfil, progreso, mensajes, tarjetas). El contenido de módulos/lecciones/RAG es de solo lectura para el emprendedor. El mentor solo usa el perfil y el contenido curado; nunca datos de otros usuarios.

## 12. Flujo de usuario
Registro → Onboarding (7 campos) → se genera la hoja de ruta → **Para hoy** (home). Desde ahí: hacer las 3 tarjetas del día · abrir una lección · responder la pregunta diaria · chatear con el mentor · o entrar a la Hoja de ruta y, en Finanzas, pasar por el Diagnóstico que fija el nivel. Completar una lección desbloquea la siguiente; la actividad diaria actualiza el perfil (loop).

## 13. Guías de UX
- Foco en una sola pantalla por vez; "Para hoy" es el centro de gravedad, no un menú.
- Máximo 3 tarjetas por día para no abrumar; cada tarjeta abre a una acción clara.
- Tono cercano y motivador, **rioplatense (voseo)**: "Aprendé", "Hacé", "Dale, seguí".
- Mobile-friendly; lecturas cortas (10–15 min); progreso siempre visible.
- Módulos bloqueados se ven, con candado y "próximamente", para mostrar el camino.

## 14. Requisitos de contenido
- Módulo **Finanzas y flujo de caja** con 5 niveles y al menos 1 lección por nivel, con contenido de ejemplo real (ej. proyectar caja de una cafetería).
- Contenido curado etiquetado por categoría: **vital / técnico / aprendizaje**.
- Ejemplos y normativa contextualizados por rubro y país del usuario.
- Textos de las 3 tarjetas y de la pregunta diaria (banco de ejemplos para la demo).

## 15. Lógica y reglas
- El diagnóstico suma puntaje y asigna nivel 1–5; los niveles por debajo quedan "dominado".
- "Para hoy" prioriza según etapa del negocio (B) y check-ins (A): elige la próxima lección de la hoja de ruta (Aprendé), una acción ligada a esa lección (Hacé), y el aviso de mayor riesgo/urgencia (Atención).
- El mentor siempre recibe: perfil del negocio + contenido curado del tema + progreso.
- Una lección completada desbloquea la siguiente; no se puede saltar niveles no dominados salvo por diagnóstico.

## 16. Dashboard / reportes
Vista de progreso simple para el usuario: nivel por módulo, lecciones completadas, "salud" cualitativa del negocio según check-ins, y próximo riesgo. Sin analítica administrativa en v1.

## 17. Estados de error y vacío
- Onboarding incompleto → no genera hoja de ruta; pide completar.
- Sin diagnóstico hecho → módulo muestra CTA "Empezá por el diagnóstico".
- "Para hoy" sin datos suficientes → muestra tarjeta de bienvenida + primer paso.
- Mentor sin conexión al modelo → mensaje claro y respuesta de respaldo pre-escrita (coherente con el modo híbrido).
- Módulo bloqueado → estado "próximamente", sin error.

## 18. Criterios de éxito
El v1 está listo cuando un usuario puede: (1) registrarse y completar el onboarding; (2) recibir una hoja de ruta personalizada; (3) hacer el diagnóstico de Finanzas y quedar ubicado en un nivel; (4) ver "Para hoy" con 3 tarjetas relevantes a su negocio; (5) abrir una lección con ejemplos de su rubro y completarla; (6) preguntarle al mentor y recibir una respuesta contextual; (7) responder la pregunta diaria y ver que actualiza su perfil.

## 19. Mejoras futuras
Más módulos con contenido completo (tributario, administración, marketing) · conectar datos reales (banco/facturación) · comunidad entre emprendedores · rol admin/curador de contenido · app móvil · panel para mentores/aceleradoras · monetización (suscripción).

## 20. Notas de build (tool-agnóstico)
Priorizar primero las pantallas de **Para hoy**, **Onboarding** y **Lección** (son las que venden el concepto en el pitch). Usar la base de datos y la autenticación propias de la herramienta elegida; no incorporar integraciones externas salvo el modelo de IA del mentor. Mantener el prototipo navegable extremo a extremo con datos de ejemplo (Marta/cafetería) aunque parte de la IA esté simulada. Diseño limpio, mobile-friendly, con la voz rioplatense en toda la copy.
