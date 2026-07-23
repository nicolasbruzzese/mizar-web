This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Configuración opcional del Mentor con IA

La integración con OpenRouter es opcional. Para preparar el entorno local:

1. Copiá `.env.example` como `.env.local`.
2. Completá `OPENROUTER_API_KEY` en `.env.local`.
3. Reiniciá el servidor con `npm run dev`.
4. No subas `.env.local` al repositorio.
5. Si no configurás una clave, Mizar utiliza el fallback determinista del mentor.

Para desactivar la IA de forma explícita, definí lo siguiente en
`.env.local` y reiniciá el servidor:

```dotenv
MENTOR_AI_ENABLED=false
```

La ausencia de `OPENROUTER_API_KEY`, la IA desactivada, un timeout, un
error de red, los estados `429` o `503` y una respuesta vacía del proveedor
activan una respuesta de fallback. Podés comprobar el caso local sin
consumir créditos dejando `OPENROUTER_API_KEY` vacío y ejecutando el smoke
test: las respuestas válidas deben indicar `source: fallback`.

No existen parámetros ni rutas públicas para forzar errores del proveedor.
El motivo de la última contingencia sólo se muestra dentro de `/demo`.

## Lineamientos del Mentor Mizar

`docs/ia-lineamientos.md` es la fuente funcional para el comportamiento del
Mentor. El código traduce ese documento a una versión compacta y tipada para
el prompt, la selección de contenido y el fallback; el Markdown no se carga
dinámicamente ni se envía completo a OpenRouter.

El contenido curado del MVP es estático y se selecciona de forma determinista
según la consulta, el perfil y el progreso. Argentina es el único país
contemplado específicamente y la moneda de referencia es ARS. La IA y el
fallback respetan las mismas reglas de tono, privacidad, límites profesionales
y prevención de datos inventados.

Toda modificación del system prompt, el contexto, los fragmentos curados, los
check-ins, la personalización o el fallback debe comenzar revisando
`docs/ia-lineamientos.md`.

## Pruebas del Mentor

Primero iniciá Mizar en otra terminal:

```bash
npm run dev
```

### Smoke test

Ejecuta el health check, mensajes válidos con los cuatro tonos y las
validaciones de mensajes vacíos o demasiado largos:

```bash
npm run test:mentor:smoke
```

Para probar otra instancia:

```bash
TARGET_URL=https://mizar.example npm run test:mentor:smoke
```

En PowerShell:

```powershell
$env:TARGET_URL="http://localhost:3000"
npm run test:mentor:smoke
```

El reporte no imprime mensajes ni datos del contexto.

### Prueba determinista de lineamientos

Iniciá el servidor con `MENTOR_AI_ENABLED=false` y ejecutá:

```bash
npm run test:mentor:guidelines
```

Esta prueba verifica selección de contenido, niveles, tonos, tiempo disponible,
privacidad y límites del fallback sin imprimir conversaciones ni datos del
perfil.

### Prueba de carga

La ejecución predeterminada realiza 10 solicitudes con concurrencia 5:

```bash
npm run test:mentor:load
```

Podés ajustar los valores:

```bash
TOTAL_REQUESTS=25 CONCURRENCY=5 npm run test:mentor:load
```

Una carga mayor a 50 solicitudes o con concurrencia superior a 20 requiere
confirmación explícita:

```bash
TOTAL_REQUESTS=60 CONCURRENCY=10 CONFIRM_LOAD_TEST=YES npm run test:mentor:load
```

> **Advertencia de costo:** si OpenRouter está configurado y habilitado,
> tanto el smoke test como la prueba de carga pueden consumir créditos. Para
> probar sólo el fallback, vaciá la clave o configurá
> `MENTOR_AI_ENABLED=false`, reiniciá el servidor y luego ejecutá las pruebas.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
