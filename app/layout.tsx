import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import NextAuthProvider from "@/components/NextAuthProvider";

export const metadata: Metadata = {
  title: "RCM Car Parts — Sri Lanka",
  description: "Buy and sell car parts in Sri Lanka",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NextAuthProvider>
          <Nav />
          <main>{children}</main>
        </NextAuthProvider>
      </body>
    </html>
  );
}
