// src/app/layout.jsx

import Header from "./Header";
import Footer from "./Footer";
import "@/app/globals.scss";
import "@styles/variables.scss";

export const metadata = {
  title: {
    default: "GenAI Research Labs | Computational Genomics & Molecular AI",
    template: "%s | GenAI Research Labs"
  },
  description: "Advancing interdisciplinary research at the intersection of deep learning and multi-omics.",
  keywords: ["Computational Genomics", "GenAI Labs", "Deep Learning Biology", "Multi-Omics"],
  icons: {
    icon: "/favicon.ico", // Points to public/favicon.ico
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Favicon fallback link */}
        <link rel="icon" href="/favicon.ico" sizes="any" />

        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" 
          rel="stylesheet" 
        />

        {/* Font Awesome v6 */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>
        <Header />

        <main style={{ minHeight: '80vh', position: 'relative' }}>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}