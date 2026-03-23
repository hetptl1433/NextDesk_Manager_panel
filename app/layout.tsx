import type { Metadata } from "next";

import { AuthProvider } from "@/components/auth/auth-provider";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { TopBanner } from "@/components/layout/top-banner";

import "./globals.css";

export const metadata: Metadata = {
  title: "Next Desk",
  description: "AI-powered motel guest experience for availability, booking, and reservation management."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <TopBanner />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
