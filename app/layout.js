import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VantaBackground from "@/components/VantaBackground";
import SessionWrapper from "@/components/SessionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "SpoilMe - Support Your Favourite Creators",
  description: "Fund your projects , its a crowdfunding platform for creators",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SessionWrapper>

          <Navbar />

          <VantaBackground>
          <div id="main" className="text-white min-h-[87vh]">
            {children}
          </div>
          </VantaBackground>
          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}
