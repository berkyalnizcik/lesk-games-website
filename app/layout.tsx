import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Lesk Games",
    template: "%s · Lesk Games",
  },
  description:
    "Lesk Games creates playful, thoughtful mobile games for curious minds.",
  icons: {
    icon: "/lesk-games.jpg",
    shortcut: "/lesk-games.jpg",
  },
  openGraph: {
    title: "Lesk Games",
    description:
      "Playful, thoughtful mobile games for curious minds.",
    images: [
      {
        url: "/lesk-games-header.jpg",
        width: 4096,
        height: 2304,
        alt: "Lesk Games",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lesk Games",
    description:
      "Playful, thoughtful mobile games for curious minds.",
    images: ["/lesk-games-header.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
