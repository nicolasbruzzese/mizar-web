# Mizar — Plan de implementación

## 1. Stack

- Next.js con App Router.
- TypeScript.
- Tailwind CSS.
- Lucide React.
- React Context.
- Datos estáticos.
- Sin backend.
- Sin base de datos.

## 2. Rutas

- /
- /registro
- /onboarding
- /preparando
- /hoy
- /plan
- /diagnostico/finanzas
- /leccion/[slug]
- /mentor
- /perfil
- /demo

## 3. Estructura

src/
├── app/
│   ├── (marketing)/
│   ├── registro/
│   ├── onboarding/
│   ├── preparando/
│   ├── (product)/
│   ├── demo/
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── marketing/
│   ├── registration/
│   ├── onboarding/
│   ├── layout/
│   ├── dashboard/
│   ├── roadmap/
│   ├── diagnostic/
│   ├── lesson/
│   ├── mentor/
│   └── ui/
├── context/
├── data/
├── services/
├── types/
└── lib/

## 4. Componentes UI base

- Button.
- Card.
- Badge.
- ProgressBar.
- RadioCard.
- PageHeader.
- Avatar.
- IconBox.
- LockedCard.
- FormField.
- SectionHeading.

## 5. Componentes de marketing

- LandingHeader.
- MobileMenu.
- HeroSection.
- ProblemSection.
- HowItWorksSection.
- DailyActionsSection.
- RoadmapPreview.
- MentorPreview.
- AudienceSection.
- FinalCTA.
- LandingFooter.

## 6. Componentes de producto

- AppShell.
- DesktopSidebar.
- MobileHeader.
- MobileBottomNavigation.
- TodayDashboard.
- CashFlowSummary.
- DailyTaskCard.
- JourneyProgress.
- MizarSuggestion.
- RoadmapModule.
- LessonRow.
- DiagnosticQuestion.
- LessonContent.
- MentorChat.

## 7. Estado de demostración

El estado global debe contener:

- datos del registro;
- perfil del negocio;
- paso actual del onboarding;
- onboarding completado;
- diagnóstico completado;
- nivel asignado;
- lecciones completadas;
- tarjetas diarias completadas;
- mensajes del mentor.

## 8. Responsive

### Móvil

- Menos de 768 px.
- Una columna.
- Sin sidebar.
- Navegación inferior.
- Botones de ancho completo.
- Formularios de una pregunta por pantalla.
- Mentor a pantalla completa.

### Tablet

- Entre 768 y 1023 px.
- Composición adaptada.
- Posible navegación lateral compacta.

### Escritorio

- Desde 1024 px.
- Sidebar fija.
- Contenido en una o dos columnas.
- Paneles secundarios visibles.

## 9. Fases

1. Sistema visual.
2. Componentes UI.
3. Landing.
4. Registro.
5. Onboarding.
6. Preparación.
7. Shell del producto.
8. Para hoy.
9. Hoja de ruta.
10. Diagnóstico.
11. Lección.
12. Mentor.
13. Perfil.
14. Integración.
15. Responsive.
16. Preparación del pitch.

## 10. Reglas de implementación

- No copiar el HTML de referencia directamente.
- Convertir el diseño en componentes reutilizables.
- No agregar dependencias sin justificación.
- No implementar backend.
- No incluir estadísticas no validadas.
- No inventar testimonios.
- No crear funcionalidades fuera del alcance.
- Mantener el lenguaje rioplatense.
- Ejecutar lint y build después de cada fase.

## 11. Validaciones obligatorias

Después de cada tarea:

- npm run lint
- npm run build

Resoluciones a revisar:

- 375 x 812
- 390 x 844
- 768 x 1024
- 1366 x 768
- 1440 x 900
- 1920 x 1080