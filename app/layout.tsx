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
      // lang="en" suppressHydrationWarning
      // className={`${font.className} h-full antialiased`}
      lang="en" suppressHydrationWarning
  className={`${font.className} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#eef0ff] dark:bg-[#1f1530]">
        {/* animated background */}
        {/* <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
          <div className="blob blob-1 bg-blue-400 w-[420px] h-[420px] top-[-100px] left-[-100px]" />
          <div className="blob blob-2 bg-purple-400 w-[480px] h-[480px] top-[30%] right-[-150px]" />
          <div className="blob blob-3 bg-pink-300 w-[400px] h-[400px] bottom-[-120px] left-[30%]" />
        </div> */}
        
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
