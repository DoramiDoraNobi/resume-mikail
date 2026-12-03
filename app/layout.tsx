import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://resume-mikail.vercel.app"),
  title: "Mikail Yuddha Wibowo — Full Stack Developer",
  description:
    "Portofolio Mikail Yuddha Wibowo, Full Stack Developer (Laravel, Livewire, Next.js, TypeScript) yang berpengalaman membangun LMS, web Training Center, sistem LSP, dan proyek eksperimental AI & 3D.",
  openGraph: {
    title: "Mikail Yuddha Wibowo — Full Stack Developer",
    description:
      "Portofolio & CV Mikail Yuddha Wibowo — Laravel, Livewire, Next.js, TypeScript, MySQL, dan proyek personal AI & 3D.",
    url: "https://resume-mikail.vercel.app",
    siteName: "Mikail Yuddha Wibowo Portfolio",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mikail Yuddha Wibowo — Full Stack Developer",
    description:
      "Portofolio & CV Mikail Yuddha Wibowo — Laravel, Livewire, Next.js, TypeScript, dan proyek personal.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} antialiased`} style={{ scrollBehavior: 'smooth' }}>
      <body className="min-h-screen relative bg-[#050505] text-zinc-100 overflow-x-hidden selection:bg-emerald-500/30">
        {/* Core Ethereal Background Mesh */}
        <div className="fixed inset-0 z-[-1] pointer-events-none bg-[#050505]">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-900/10 blur-[140px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-zinc-800/20 blur-[120px]" />
        </div>
        
        {children}
      </body>
    </html>
  );
}
