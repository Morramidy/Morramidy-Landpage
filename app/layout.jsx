import "@fontsource-variable/inter";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://morramidy.com.br"),
  title: "Morramidy | Software sob medida para empresas",
  description:
    "Desenvolvemos sistemas web, portais, automações e integrações para conectar dados e reduzir o trabalho manual da sua equipe. Conheça os exemplos da Morramidy.",
  icons: {
    icon: "/assets/logo-icon-white.png",
  },
  openGraph: {
    title: "Morramidy | Software sob medida para empresas",
    description:
      "Conheça exemplos de sistemas de gestão, painéis de dados e automações para a sua operação.",
    images: ["/assets/brand-wallpaper.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#030407",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" style={{ "--font-main": '"Inter Variable", system-ui' }}>
      <body>{children}</body>
    </html>
  );
}
