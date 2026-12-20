import "./globals.css";

export const metadata = {
  title: "Outlet Belgrano | Indumentaria Outlet",
  description:
    "Catálogo de indumentaria de Outlet Belgrano. Consultá productos, precios y disponibilidad por WhatsApp. Sin necesidad de crear cuenta.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
