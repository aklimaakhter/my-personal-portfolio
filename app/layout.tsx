import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Provider from "@/components/Hoc/Provider";
import ResponsiveNav from "@/components/Home/Navbar/ResponsiveNav";
import Footer from "@/components/Home/Footer/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";

const font = Inter({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin']

})

export const metadata: Metadata = {
  title: "Aklima Akhter devPortfolio",
  description: "Portfolio website using next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" suppressHydrationWarning
  className={`${font.className} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-black dark:bg-[#1f1530]">
        <Provider>
          <ResponsiveNav />
          {children}
          <Footer></Footer>
          <ScrollToTop />
        </Provider>
      </body>
    </html>
  );
}
