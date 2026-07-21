import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Katalin & Zsombor | Save the date",
  description:
    "Katalin és Zsombor esküvői save the date oldala visszaszámlálóval, programmal és szállásigény-visszajelzéssel.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
