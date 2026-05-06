import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sgi.co.id"),
  icons: {
    icon: "/fav_sg.png",
    apple: "/fav_sg.png",
  },
  title: {
    default: "Sapphire Graha Investama — Delivering More Virtue",
    template: "%s · Sapphire Graha Investama",
  },
  description:
    "PT Sapphire Graha Investama adalah holding company multi-sektor: properti (Sapphire Grup), hospitality (Taman Langit), klinik kecantikan (Yuskin), dan manufaktur (Berdikari).",
  openGraph: {
    title: "Sapphire Graha Investama",
    description:
      "Holding company multi-sektor — properti, hospitality, beauty care, dan manufaktur.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
