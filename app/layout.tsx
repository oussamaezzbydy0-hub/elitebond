import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Cairo } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
});

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: {
    default: "EliteBond | Alucobond Maroc",
    template: "%s | EliteBond"
  },
  description:
    "Spécialiste Alucobond au Maroc. Design 3D gratuit en 24h + pose garantie 6 mois.",
  keywords:
    "Alucobond Maroc, façade ACP, habillage façade, EliteBond, Agadir, Casablanca",
  robots: "index, follow",
  openGraph: {
    title: "EliteBond | Façade Alucobond Maroc",
    description: "Design 3D gratuit en 24h. Alucobond original certifié 20 ans.",
    type: "website"
  },
  viewport: "width=device-width, initial-scale=1"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${montserrat.variable} ${cairo.variable}`}
    >
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#04040A",
          color: "#fff"
        }}
      >
        {children}
      </body>
    </html>
  );
}