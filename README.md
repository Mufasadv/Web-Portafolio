<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/readme/nextjs-white.svg">
  <img src="public/readme/nextjs-black.svg" alt="Next.js" width="56" height="56">
</picture>

# Matias Castro

**API-REST Developer · E-commerce Integrations**

I connect e-commerce platforms (Shopify, Vtex, Multivende, Jumpseller) with internal systems through REST APIs, Node.js and relational databases.

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-85CED1?style=flat-square)](LICENSE)

[**Live demo**](https://matias-castro.vercel.app) · [GitHub](https://github.com/Mufasadv) · [LinkedIn](https://www.linkedin.com/in/matias-alejandro-castro-hormazabal-b33085160/) · [Email](mailto:pumpfiesta15@gmail.com)

[English](#english) · [Español](#español)

</div>

![Portfolio screenshot](public/readme/screenshot-desktop.png)

## English

### About

Personal portfolio built with the current Next.js App Router stack. It is a fully static, trilingual site that presents my experience in backend development, REST API design and e-commerce integrations, with a sober dark interface and Aqua Splash (`#85CED1`) as the accent color.

### Live demo

**https://matias-castro.vercel.app** — the root detects the browser language and redirects to `/es`, `/en` or `/pt`.

### Features

- **Trilingual** — Spanish, English and Brazilian Portuguese with automatic language detection.
- **Fully static** — every route is prerendered at build time with Cache Components and Partial Prefetching.
- **SEO per language** — localized metadata, `hreflang`, `og:locale`, JSON-LD `Person` and a multi-language sitemap.
- **Security headers** — CSP, HSTS, `X-Frame-Options: DENY`, `nosniff` and a restrictive `Permissions-Policy`.
- **Live banner** — current time in Chile plus UF, USD and EUR rates from [mindicador.cl](https://mindicador.cl).
- **Responsive and accessible** — mobile-first layout, keyboard-friendly navigation and reduced visual noise.

### Tech stack

<table align="center">
  <tr>
    <td align="center" width="20%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="public/readme/nextjs-white.svg">
        <img src="public/readme/nextjs-black.svg" alt="Next.js" width="48" height="48"><br>
      </picture>
      <sub><b>Next.js 16</b></sub>
    </td>
    <td align="center" width="20%">
      <img src="public/readme/react.svg" alt="React" width="48" height="48"><br>
      <sub><b>React 19</b></sub>
    </td>
    <td align="center" width="20%">
      <img src="public/readme/tailwindcss.svg" alt="Tailwind CSS" width="48" height="48"><br>
      <sub><b>Tailwind CSS 4</b></sub>
    </td>
    <td align="center" width="20%">
      <img src="public/readme/typescript.svg" alt="TypeScript" width="48" height="48"><br>
      <sub><b>TypeScript 5</b></sub>
    </td>
    <td align="center" width="20%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="public/readme/vercel-white.svg">
        <img src="public/readme/vercel-black.svg" alt="Vercel" width="48" height="48"><br>
      </picture>
      <sub><b>Vercel</b></sub>
    </td>
  </tr>
</table>

### Project structure

```
app/
├─ [lang]/
│  ├─ layout.tsx        # Root layout, metadata, hreflang and JSON-LD
│  └─ page.tsx          # Home page for each language
├─ fonts/               # Raverist, used for the navbar name
├─ globals.css
├─ robots.ts
└─ sitemap.ts           # Three URLs with alternates
components/             # Sections, info banner and locale switcher
lib/
├─ i18n/
│  ├─ config.ts         # Locales, html lang, og locale, cookie name
│  ├─ types.ts          # Dictionary contract
│  ├─ get-dictionary.ts # Typed loader via next/root-params
│  └─ dictionaries/     # es.ts, en.ts, pt.ts
└─ site-config.ts
proxy.ts                # Language detection for "/"
```

### Internationalization

| Route | `<html lang>` | `hreflang` | `og:locale` |
|-------|---------------|------------|-------------|
| `/es` | `es-CL` | `es-CL` | `es_CL` |
| `/en` | `en` | `en` | `en_US` |
| `/pt` | `pt-BR` | `pt-BR` | `pt_BR` |

`proxy.ts` reads `Accept-Language` on `/`, honors a `NEXT_LOCALE` cookie set by the language switcher and falls back to Spanish. Dictionaries are typed: a missing key in any language fails the build.

### Security

- Content Security Policy with `object-src 'none'` and `frame-ancestors 'none'`.
- `Strict-Transport-Security` with `preload` and a two-year max age.
- `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.
- No contact data exposed in the markup; email and WhatsApp links open with a pre-filled message.

### Getting started

Requires **Node.js 20+**.

```bash
git clone https://github.com/Mufasadv/Web-Portafolio.git
cd Web-Portafolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | Description |
|--------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

### Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | No | Public site URL used for canonical links, Open Graph and the sitemap. Defaults to `https://matias-castro.vercel.app`. |

### Deployment

The project deploys on Vercel. Import the repository, keep the default build settings and set `NEXT_PUBLIC_SITE_URL` to the production domain. Every push to `main` triggers a production deployment; pull requests get a preview URL.

### Contact

- Email: [pumpfiesta15@gmail.com](mailto:pumpfiesta15@gmail.com)
- WhatsApp: [+56 9 6139 6907](https://wa.me/56961396907)
- LinkedIn: [matias-alejandro-castro-hormazabal](https://www.linkedin.com/in/matias-alejandro-castro-hormazabal-b33085160/)

### License

[MIT](LICENSE) © 2026 Matias Castro

---

<details id="español">
<summary><strong>🇪🇸 Leer en español</strong></summary>

## Español

### Sobre el proyecto

Portafolio personal construido con el stack actual de Next.js App Router. Es un sitio totalmente estático y trilingüe que presenta mi experiencia en desarrollo backend, diseño de APIs REST e integraciones de e-commerce, con una interfaz oscura y sobria y Aqua Splash (`#85CED1`) como color de acento.

### Demo en vivo

**https://matias-castro.vercel.app** — la raíz detecta el idioma del navegador y redirige a `/es`, `/en` o `/pt`.

### Características

- **Trilingüe** — español, inglés y portugués de Brasil con detección automática de idioma.
- **Totalmente estático** — todas las rutas se prerenderizan en el build con Cache Components y Partial Prefetching.
- **SEO por idioma** — metadatos localizados, `hreflang`, `og:locale`, JSON-LD `Person` y sitemap multi-idioma.
- **Cabeceras de seguridad** — CSP, HSTS, `X-Frame-Options: DENY`, `nosniff` y `Permissions-Policy` restrictiva.
- **Banner en vivo** — hora actual de Chile más valores de UF, dólar y euro desde [mindicador.cl](https://mindicador.cl).
- **Responsive y accesible** — diseño mobile-first, navegación con teclado y ruido visual mínimo.

### Stack

<table align="center">
  <tr>
    <td align="center" width="20%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="public/readme/nextjs-white.svg">
        <img src="public/readme/nextjs-black.svg" alt="Next.js" width="48" height="48"><br>
      </picture>
      <sub><b>Next.js 16</b></sub>
    </td>
    <td align="center" width="20%">
      <img src="public/readme/react.svg" alt="React" width="48" height="48"><br>
      <sub><b>React 19</b></sub>
    </td>
    <td align="center" width="20%">
      <img src="public/readme/tailwindcss.svg" alt="Tailwind CSS" width="48" height="48"><br>
      <sub><b>Tailwind CSS 4</b></sub>
    </td>
    <td align="center" width="20%">
      <img src="public/readme/typescript.svg" alt="TypeScript" width="48" height="48"><br>
      <sub><b>TypeScript 5</b></sub>
    </td>
    <td align="center" width="20%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="public/readme/vercel-white.svg">
        <img src="public/readme/vercel-black.svg" alt="Vercel" width="48" height="48"><br>
      </picture>
      <sub><b>Vercel</b></sub>
    </td>
  </tr>
</table>

### Estructura del proyecto

```
app/
├─ [lang]/
│  ├─ layout.tsx        # Layout raíz, metadatos, hreflang y JSON-LD
│  └─ page.tsx          # Página principal de cada idioma
├─ fonts/               # Raverist, usada en el nombre del navbar
├─ globals.css
├─ robots.ts
└─ sitemap.ts           # Tres URLs con alternates
components/             # Secciones, banner informativo y selector de idioma
lib/
├─ i18n/
│  ├─ config.ts         # Locales, html lang, og locale, nombre de la cookie
│  ├─ types.ts          # Contrato del diccionario
│  ├─ get-dictionary.ts # Carga tipada vía next/root-params
│  └─ dictionaries/     # es.ts, en.ts, pt.ts
└─ site-config.ts
proxy.ts                # Detección de idioma para "/"
```

### Internacionalización

| Ruta | `<html lang>` | `hreflang` | `og:locale` |
|------|---------------|------------|-------------|
| `/es` | `es-CL` | `es-CL` | `es_CL` |
| `/en` | `en` | `en` | `en_US` |
| `/pt` | `pt-BR` | `pt-BR` | `pt_BR` |

`proxy.ts` lee `Accept-Language` en `/`, respeta la cookie `NEXT_LOCALE` que escribe el selector de idioma y usa español como fallback. Los diccionarios están tipados: si falta una clave en cualquier idioma, el build falla.

### Seguridad

- Content Security Policy con `object-src 'none'` y `frame-ancestors 'none'`.
- `Strict-Transport-Security` con `preload` y dos años de vigencia.
- `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin`.
- Datos de contacto no expuestos en el HTML; los enlaces de correo y WhatsApp abren con mensaje prellenado.

### Empezar en local

Requiere **Node.js 20+**.

```bash
git clone https://github.com/Mufasadv/Web-Portafolio.git
cd Web-Portafolio
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | ESLint |

### Variables de entorno

| Variable | Obligatoria | Descripción |
|----------|-------------|-------------|
| `NEXT_PUBLIC_SITE_URL` | No | URL pública del sitio para canonical, Open Graph y sitemap. Por defecto `https://matias-castro.vercel.app`. |

### Despliegue

El proyecto se despliega en Vercel. Importa el repositorio, mantén la configuración de build por defecto y define `NEXT_PUBLIC_SITE_URL` con el dominio de producción. Cada push a `main` genera un despliegue de producción; los pull requests obtienen una URL de preview.

### Contacto

- Correo: [pumpfiesta15@gmail.com](mailto:pumpfiesta15@gmail.com)
- WhatsApp: [+56 9 6139 6907](https://wa.me/56961396907)
- LinkedIn: [matias-alejandro-castro-hormazabal](https://www.linkedin.com/in/matias-alejandro-castro-hormazabal-b33085160/)

### Licencia

[MIT](LICENSE) © 2026 Matias Castro

</details>
