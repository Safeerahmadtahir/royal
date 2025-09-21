import React from "react";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen flex flex-col font-sans">
        {/* Navbar */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-purple-700">AdvanceSite</h1>
            <div className="space-x-6">
              <Link href="/" className="hover:text-purple-500 transition">Home</Link>
              <Link href="/about" className="hover:text-purple-500 transition">About</Link>
              <Link href="/contact" className="hover:text-purple-500 transition">Contact</Link>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-purple-700 text-white text-center py-6 mt-10">
          <p>© 2025 AdvanceSite. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
