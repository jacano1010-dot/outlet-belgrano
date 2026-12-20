# Outlet Belgrano

Catálogo web responsive de indumentaria, sin cuentas ni registro. Las consultas van directo por WhatsApp al número configurado.

## Cambiar productos y precios

Editá `data/products.js`:

- `name`: nombre del producto
- `price`: precio actual
- `oldPrice`: precio anterior (opcional, muestra el % de descuento)
- `category`: una de las categorías de `categories`
- `colors`, `sizes`: opciones disponibles
- `badge`: etiqueta (ej. "Nuevo", "SALE", "40% OFF")
- `image`: URL de la imagen (podés subir la tuya a `public/` y usar `/tu-imagen.jpg`)
- `description`: texto corto

Después:

```bash
git add .
git commit -m "Actualizar precios"
git push
```

Vercel va a redesplegar automáticamente.

## Cambiar datos del local / teléfono

Editá `data/store.js`: nombre, teléfono (`phone`), número de WhatsApp (`whatsapp`, sin `+` ni espacios), dirección, link de Google Maps y forma de pago.

## Mensajes de WhatsApp

Los mensajes se arman en `app/page.js` con la función `waLink(message)`. Ahí podés cambiar el texto de:

- Consulta de producto (stock, talles, colores)
- Disponibilidad en el local
- Formas de pago

## Desarrollo local

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.

## Deploy

El proyecto está conectado a Vercel. Cada push a `main` genera un deploy automático.
