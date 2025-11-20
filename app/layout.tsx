import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ImageGenerationProvider } from "@/contexts/ImageGenerationContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Fitness Coach - Your Personal Training Companion",
  description: "Get personalized workout and diet plans powered by AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ImageGenerationProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
        </ImageGenerationProvider>
      </body>
    </html>
  );
}

