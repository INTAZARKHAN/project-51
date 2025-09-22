import type { Metadata } from "next";
import "../globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "IK Vision Pro",
  description: "Innovative digital excellence with Next.js 15",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-10">
          {children}
        </main>
        <footer className="bg-gray-900 text-white text-center py-4 text-sm">
          © {new Date().getFullYear()} IK Vision Pro. Crafted with precision.
        </footer>
      </body>
    </html>
  );
}
