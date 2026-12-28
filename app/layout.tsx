import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sysgrano | Gestão Inteligente para o Cafeicultor",
  description:
    "Sysgrano: o app que ajuda o cafeicultor a gerenciar lavoura, safra e produtividade na palma da mão.",
  icons: {
    icon: "/assets/logos/sysgrano-simbolo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={roboto.variable}
      data-scroll-behavior="smooth"
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
