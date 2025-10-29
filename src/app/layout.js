import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "تطبيقي",
  description: "وصف مشروعي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <nav
          style={{
            width: "100%",
            height: "50px",
            backgroundColor: "teal",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "40px",
          }}
        >
          <Link style={{ margin: "10px" }} href="/">
            Home
          </Link>
          <Link style={{ margin: "10px" }} href="/posts">
            Posts
          </Link>
          <Link style={{ margin: "10px" }} href="/articles">
            Articles
          </Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
