import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LeskStudios",
    template: "%s · LeskStudios",
  },
  description:
    "LeskStudios creates playful, thoughtful mobile games for curious minds.",
  icons: {
    icon: "/lesk-studios.png",
    shortcut: "/lesk-studios.png",
  },
  openGraph: {
    title: "LeskStudios",
    description:
      "Playful, thoughtful mobile games for curious minds.",
    images: [
      {
        url: "/lesk-studios-header.jpg",
        width: 4096,
        height: 2304,
        alt: "LeskStudios",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LeskStudios",
    description:
      "Playful, thoughtful mobile games for curious minds.",
    images: ["/lesk-studios-header.jpg"],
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
