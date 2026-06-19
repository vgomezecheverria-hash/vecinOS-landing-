# VecinOS — Landing

El sistema operativo para comunidades residenciales (edificios, condominios, conjuntos).
Los vecinos reportan, la IA clasifica y cotiza, y el administrador resuelve todo desde un panel.

## Stack
- Next.js 14 (App Router)
- TypeScript + Tailwind CSS
- lucide-react (íconos)
- Tipografía **Satoshi** vía `next/font/local`

## Desarrollo
```bash
npm install
npm run dev      # http://localhost:3000
```

## Producción
```bash
npm run build && npm start
```

## Estructura
- `app/page.tsx` — renderiza la landing
- `app/components/VecinosLanding.tsx` — la landing completa (un solo componente, con su sistema de diseño en CSS)
- `app/fonts/Satoshi-Variable.woff2` — fuente de marca
- `app/layout.tsx` — metadata + fuente

## Deploy
Conecta el repo en [vercel.com](https://vercel.com) o corre `npx vercel`.
