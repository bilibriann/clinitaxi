# CLINITAXI

Sitio informativo de CLINITAXI, empresa que vende, instala y certifica taxímetros no adulterables en Chile.

## Stack

- React 19 + Vite + Tailwind CSS v4 (cliente en `src/site/client`)
- NestJS 11 (sirve el sitio compilado en local)
- Publicación estática en GitHub Pages (`.github/workflows/deploy-pages.yml`)

## Desarrollo

```bash
npm install
npm run dev          # NestJS en modo watch + build del cliente en watch
npm run build:client # compila el cliente a src/public
```

## Formulario de contacto

El sitio es estático, así que el formulario envía a [Web3Forms](https://web3forms.com), que reenvía el mensaje por correo.

1. Crea la access key en web3forms.com con el correo de CLINITAXI que debe recibir los mensajes.
2. En local, cópiala a `.env` como `VITE_WEB3FORMS_ACCESS_KEY` (ver `.env.example`).
3. Para el despliegue, guárdala como secret del repositorio con el nombre `WEB3FORMS_ACCESS_KEY`.

Sin la key, el formulario abre el cliente de correo del visitante con el mensaje armado hacia el correo de contacto.

El formulario valida los campos en el navegador y tiene filtros antibot (campo trampa `botcheck`, envío demasiado rápido, límite de un envío por minuto, máximo de enlaces y palabras de spam). Ningún filtro finge el envío: si algo lo detiene, el visitante lo ve.

## Contenido

Los datos de contacto, regiones y textos están en `src/site/client/siteData.ts`. La guía de producto está en `PRODUCT.md` y la de diseño en `DESIGN.md`.
