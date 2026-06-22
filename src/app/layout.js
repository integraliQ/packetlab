import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PacketLab | CCNA, CCNP & Cisco Networking Academy Kerala",
  description: "Become a Network Engineer with hands-on practical lab training in Thrissur, Kerala. Certification preparation for CCNA, CCNP, Network Security, and routing & switching with real equipment.",
  keywords: "CCNA Training Kerala, Networking Training Kerala, Cisco Certification Training, Network Engineer Training, Networking Courses, Thrissur IT Academy, PacketLab",
  authors: [{ name: "PacketLab Academy" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-900 antialiased selection:bg-brand-blue/20">
        {children}
      </body>
    </html>
  );
}
