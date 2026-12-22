"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Calculator } from "lucide-react"

const navLinks = [
  { href: "#promocoes", label: "Feirão R$ 500" },
  { href: "#simulador", label: "Simulador" },
  { href: "#imoveis", label: "Empreendimentos" },
  { href: "#sobre", label: "Corretor" },
  { href: "#duvidas", label: "Dúvidas" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    setIsMobileMenuOpen(false)
    document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" })
  }

  const goToSimulator = (ctaOrigem: string) => {
    setIsMobileMenuOpen(false)
    window.dispatchEvent(
      new CustomEvent("vivaz:start-funnel", {
        detail: { ctaOrigem, valorEntrada: "entrada-500" },
      })
    )
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-md border-b border-border/60"
          : "bg-card/90 backdrop-blur-md border-b border-border/40"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4">
        {/* LOGO */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink cursor-pointer text-left"
        >
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 shrink-0">
            <Image
              src="/images/logo.png"
              alt="Logo Porta Certa Consultoria"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="leading-none min-w-0">
            <span className="block text-base sm:text-xl font-serif font-bold whitespace-nowrap">
              <span className="text-primary">Porta </span>
              <span className="text-accent">Certa</span>
            </span>
            <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-muted-foreground font-semibold mt-0.5 whitespace-nowrap">
              Consultoria • Vivaz SP
            </span>
          </div>
        </button>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                link.href === "#promocoes"
                  ? "text-accent font-semibold hover:text-accent/80"
                  : "text-foreground/80 hover:text-accent"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={() => goToSimulator("Topo Desktop — Simular Entrada R$ 500")}
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-accent/90 transition-all shadow-sm hover:shadow-md whitespace-nowrap cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            Simular Entrada R$ 500
          </button>
        </div>

        {/* MOBILE CTA + MENU BUTTON */}
        <div className="flex lg:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => goToSimulator("Topo Mobile — Simular R$ 500")}
            className="inline-flex items-center gap-1 bg-accent text-accent-foreground px-3 py-2 rounded-lg text-xs font-bold shadow-sm whitespace-nowrap cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5" />
            Simular R$ 500
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Abrir menu"
          >
            <div className="w-6 h-4 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-foreground transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-foreground transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-foreground transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border-t border-border overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-foreground/85 hover:text-accent font-medium py-2.5 border-b border-border/50 last:border-none"
                >
                  {link.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => goToSimulator("Menu Mobile — Simulação Gratuita")}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-5 py-3 rounded-xl font-semibold text-center cursor-pointer"
              >
                <Calculator className="w-4 h-4" />
                Simular Entrada de R$ 500
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
