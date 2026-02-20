import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "OClario — AI Interview Cracker",
  description: "Real-time cognitive augmentation for technical interviews. Screenshot analysis, speech transcription, and AI-powered responses in a stealth overlay.",
  keywords: ["interview preparation", "AI interview", "DSA", "technical interview", "interview cracker"],
  openGraph: {
    title: "OClario — AI Interview Cracker",
    description: "Real-time intelligence for high-stakes interviews.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#111317",
              color: "#F7F8FA",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "10px",
              fontSize: "14px",
            },
          }}
        />
      </body>
    </html>
  );
}
