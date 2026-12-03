"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DownloadSimple, List, X } from "@phosphor-icons/react";

const navLinks = [
  { label: "Tentang", href: "#about" },
  { label: "Proyek", href: "#projects" },
  { label: "Pengalaman", href: "#experience" },
  { label: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 md:px-12 lg:px-24 pointer-events-none">
      <div className="max-w-[1400px] mx-auto pointer-events-auto">
        <nav
          aria-label="Navigasi utama"
          className="flex items-center justify-between rounded-full border border-white/10 bg-[#0A0A0A]/80 backdrop-blur-xl px-4 md:px-6 py-2.5 shadow-2xl shadow-black/50"
        >
          {/* Brand */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-sm md:text-base font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>
              Mikail <span className="text-zinc-400 font-normal italic">Yuddha.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-1.5 rounded-full text-sm text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href="/CV-Mikail-Yuddha-Wibowo.pdf"
              download="CV-Mikail-Yuddha-Wibowo.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 text-xs md:text-sm font-semibold text-emerald-400 hover:bg-emerald-500 hover:text-zinc-950 transition-all duration-300"
            >
              <DownloadSimple size={16} weight="bold" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:text-white"
            >
              {mobileOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2 rounded-3xl border border-white/10 bg-[#0A0A0A]/95 backdrop-blur-xl p-4 shadow-2xl flex flex-col gap-1"
            >
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 rounded-2xl text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
