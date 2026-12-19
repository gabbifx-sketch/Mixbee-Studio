import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MixBee Recording Studio | Recording, Mixing & Music Production in Ghana",
  description: "Bring your sound to life at MixBee Recording Studio in Ghana. Explore recording, mixing, mastering and music production, then request a studio session.",
  openGraph: {
    title: "MixBee Recording Studio — Make Sound Matter",
    description: "A creative recording space for artists, voices and ideas in Ghana.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
