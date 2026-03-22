import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

import Link from "next/link";
import { ThemeProvider } from "./ThemeContext";

export const metadata: Metadata = {
  title: "Subasis | Portfolio",
  description: "Web Developer / Designer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <div className="site-wrapper">
            {children}
          </div>
        
        <footer className="fixed-footer">
          <div className="footer-content">
            <div className="footer-top">
              <div className="footer-left">
                <h2 className="footer-title">Let&apos;s build<br />something great.</h2>
              </div>
              
              <div className="footer-right">
                <div className="footer-col">
                  <span className="footer-col-title">SITEMAP</span>
                  <ul className="footer-links">
                    <li><Link href="/#projects">Work</Link></li>
                    <li><Link href="/passions">Index</Link></li>
                    <li><Link href="/about">About</Link></li>
                    <li><Link href="/contact">Contact</Link></li>
                  </ul>
                </div>
                
                <div className="footer-col">
                  <span className="footer-col-title">SOCIALS</span>
                  <ul className="footer-links">
                    <li><a href="https://github.com/subasis16" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                    <li><a href="https://www.linkedin.com/in/subasis-panigrahi-66a6b1352/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                    <li><a href="https://www.instagram.com/subasisox/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                    <li><a href="mailto:subasis16007@gmail.com">Gmail</a></li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="footer-bottom">
              <p>&copy; 2026 Subasis. All rights reserved.</p>
            </div>
          </div>
        </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
