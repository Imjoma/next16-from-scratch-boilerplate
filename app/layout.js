import { Geist } from "next/font/google";
import Footer from "../components/Footer";
import Header from "../components/Header";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata = {
  title: "Nexcratch",
  description: "The simpliest Next.js boilerplate built from scratch.",
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${geist.className} site-root`}>
      <body>
        <Header metadata={metadata} />
        <main className="container main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
