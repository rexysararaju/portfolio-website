import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rexy Sara Raju — Software Engineering Technician Student",
  description:
    "Portfolio of Rexy Sara Raju — Software Engineering student specializing in full-stack development. Creator of Fitory and FreshTrace.",
  keywords: [
    "Rexy Sara Raju",
    "Software Engineering",
    "Full Stack Developer",
    "React",
    "Node.js",
    "MERN Stack",
    "Portfolio",
  ],
  authors: [{ name: "Rexy Sara Raju" }],
  openGraph: {
    type: "website",
    title: "Rexy Sara Raju — Software Engineering Technician Student",
    description:
      "Full-stack developer building efficient and impactful digital solutions.",
    siteName: "Rexy Sara Raju Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rexy Sara Raju — Software Engineering Technician Student",
    description:
      "Full-stack developer building efficient and impactful digital solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-background text-text-primary font-sans antialiased">
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#111118",
              color: "#e2e8f0",
              border: "1px solid #1e1e2e",
              fontSize: "0.875rem",
            },
            success: {
              iconTheme: { primary: "#6366f1", secondary: "#111118" },
            },
            error: {
              iconTheme: { primary: "#f87171", secondary: "#111118" },
            },
          }}
        />
      </body>
    </html>
  );
}
