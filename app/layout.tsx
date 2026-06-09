import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quintessence",
  description: "Személyes fejlődés és tanulás moduláris rendszere",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
