import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { ToastProvider } from "@/components/ToastProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Astrify | Everything Digital, One Place",
    template: "%s | Astrify",
  },
  description:
    "Explore Without Login. Order Without Friction. Manage With One Account. Platform layanan digital terpadu: Website Development, UI/UX, Software, Astrify Router, Bot, Payment, Cloud, dan OTP.",
  icons: {
    icon: "/img/logo/logo-lengkap.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#101828] antialiased">
        <MotionProvider>
          <ToastProvider>{children}</ToastProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
