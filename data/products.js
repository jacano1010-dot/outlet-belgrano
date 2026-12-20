// CATÁLOGO DE EJEMPLO
// Para cambiar precios o productos, editá este archivo y hacé commit/push.
// `price` es el precio actual y `oldPrice` el precio anterior (opcional, para mostrar el descuento).
// `colors` son opciones de color; `sizes` son talles disponibles.
// `badge` puede ser: "Nuevo", "SALE", "Envío gratis" o cualquier texto.
// Las imágenes son de ejemplo (placeholders); podés reemplazarlas por las tuyas en /public.

export const categories = [
  "Todos",
  "Remeras",
  "Pantalones",
  "Vestidos",
  "Blazers",
  "SALE",
];

export const products = [
  {
    id: "top-amie",
    name: "TOP AMIE COMBINADO",
    category: "Remeras",
    price: 20700,
    oldPrice: 23000,
    colors: ["Pink", "Choco", "Navy", "Sky blue"],
    sizes: ["S", "M", "L", "XL"],
    badge: "Nuevo",
    image:
      "https://acdn-us.mitiendanube.com/stores/001/051/286/products/camiseta-azul-marino-con-ribete-blanco-1-68118de4befb672b4817962330228775-480-0.webp",
    description:
      "Musculosa de interlock de viscosa premium, suave y con caída natural. Ideal para looks casuales.",
  },
  {
    id: "top-vers",
    name: "TOP VERS COMBINADO",
    category: "Remeras",
    price: 19800,
    oldPrice: 22000,
    colors: ["Pink", "Sky blue"],
    sizes: ["S", "M", "L", "XL"],
    badge: "Nuevo",
    image:
      "https://acdn-us.mitiendanube.com/stores/001/051/286/products/camiseta-azul-marino-con-ribete-blanco-1-68118de4befb672b4817962330228775-480-0.webp",
    description: "Top combinado de algodón, cómodo y versátil para todos los días.",
  },
  {
    id: "vestido-margot",
    name: "VESTIDO MARGOT",
    category: "Vestidos",
    price: 48150,
    oldPrice: 53500,
    colors: ["Beige floral", "Black floral", "Sky blue floral"],
    sizes: ["S", "M", "L", "XL"],
    badge: "Nuevo",
    image:
      "https://acdn-us.mitiendanube.com/stores/001/051/286/products/vestido-floral-1-68118de4befb672b4817962330228775-480-0.webp",
    description: "Vestido floral de caída liviana, perfecto para la temporada.",
  },
  {
    id: "top-siren",
    name: "TOP SIREN",
    category: "Remeras",
    price: 24300,
    oldPrice: 27000,
    colors: ["Black", "Wine", "White", "Blue"],
    sizes: ["S", "M", "L", "XL", "XXL", "XXXL"],
    badge: "Nuevo",
    image:
      "https://acdn-us.mitiendanube.com/stores/001/051/286/products/camiseta-azul-marino-con-ribete-blanco-1-68118de4befb672b4817962330228775-480-0.webp",
    description: "Top basicos de algodón, disponible en varios colores y talles.",
  },
  {
    id: "short-sway",
    name: "SHORT SWAY",
    category: "Pantalones",
    price: 20700,
    oldPrice: 23000,
    colors: ["Dots"],
    sizes: ["36", "38", "40", "42", "44", "46"],
    badge: "Nuevo",
    image:
      "https://acdn-us.mitiendanube.com/stores/001/051/286/products/short-negro-1-68118de4befb672b4817962330228775-480-0.webp",
    description: "Short de verano con estampado de puntos. Disponible en el local.",
  },
  {
    id: "blazer-clasico",
    name: "BLAZER CLÁSICO",
    category: "Blazers",
    price: 62000,
    oldPrice: 78000,
    colors: ["Black", "Choco"],
    sizes: ["S", "M", "L", "XL"],
    badge: "SALE",
    image:
      "https://acdn-us.mitiendanube.com/stores/001/051/286/products/blazer-negro-1-68118de4befb672b4817962330228775-480-0.webp",
    description: "Blazer de corte clásico para vestir o usar casual. Gran disponibilidad.",
  },
  {
    id: "top-edly-flower",
    name: "TOP EDLY FLOWER",
    category: "SALE",
    price: 10740,
    oldPrice: 17900,
    colors: ["Salmon", "Pink", "Lila", "White"],
    sizes: ["S", "M", "L", "XL", "XXL", "XXXL"],
    badge: "40% OFF",
    image:
      "https://acdn-us.mitiendanube.com/stores/001/051/286/products/top-floral-1-68118de4befb672b4817962330228775-480-0.webp",
    description: "Top con estampado floral. Uno de los favoritos del outlet.",
  },
  {
    id: "pollera-delia",
    name: "POLLERA DELIA PRINT",
    category: "SALE",
    price: 27920,
    oldPrice: 34900,
    colors: ["Animal print"],
    sizes: ["36", "38", "40", "42", "44", "46"],
    badge: "20% OFF",
    image:
      "https://acdn-us.mitiendanube.com/stores/001/051/286/products/pollera-print-1-68118de4befb672b4817962330228775-480-0.webp",
    description: "Pollera con estampado animal print. Consultá disponibilidad por WhatsApp.",
  },
];
