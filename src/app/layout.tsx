import { PropsWithChildren } from "react";
import "./globals.css";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Next Workshop by NakornCode",
  description: "A comprehensive guide to building applications with Next.js",
};


export default function RootLayout({children ,}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
