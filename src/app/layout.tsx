import type { Metadata } from "next";
import { Suspense } from "react";
import { Noto_Sans_Thai } from "next/font/google";
import { LenisProvider } from "@/components/LenisProvider";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  display: "swap",
  variable: "--font-noto-sans-thai",
});

export const metadata: Metadata = {
  title: "Our Third Story",
  description: "Anniversary scroll story",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" suppressHydrationWarning className={notoSansThai.variable}>
      <body className={notoSansThai.className} suppressHydrationWarning>
        <Suspense fallback={null}>
          <LenisProvider>{children}</LenisProvider>
        </Suspense>
      </body>
    </html>
  );
}
