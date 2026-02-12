import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ignite Logistics AI",
  description: "Internal AI Logistics Platform for Ignite Serious Play",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="ca">
      <body className={inter.className}>
        <Providers session={session} theme={session?.user?.themeColor}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
