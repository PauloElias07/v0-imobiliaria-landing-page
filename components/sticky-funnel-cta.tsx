"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Calculator } from "lucide-react"
import { trackMetaCustomEvent } from "@/lib/meta-pixel"

export function StickyFunnelCta() {
  const [pastHero, setPastHero] = useState(false)
  const [simulatorVisible, setSimulatorVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > 360)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })

    const simEl = document.getElementById("simulador")
    let observer: IntersectionObserver | null = null
    if (simEl && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          setSimulatorVisible(entries.some((entry) => entry.isIntersecting))
        },
        { threshold: 0.15 }
      )
      observer.observe(simEl)
    }

    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer?.disconnect()
    }
  }, [])

  if (!pastHero || simulatorVisible) {
    return null
  }

  const handleClick = () => {
    trackMetaCustomEvent("StickyFunnelCtaClick")
    window.dispatchEvent(
      new CustomEvent("vivaz:start-funnel", {
        detail: {
          ctaOrigem: "Barra Flutuante — Simular Entrada R$ 500",
          valorEntrada: "entrada-500",
        },
      })
    )
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 z-40 pointer-events-none">
      <button
        type="button"
        onClick={handleClick}
        className="group relative overflow-hidden pointer-events-auto w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:via-orange-500 hover:to-orange-500 text-white px-6 py-4 rounded-2xl sm:rounded-full font-extrabold text-sm sm:text-base shadow-[0_14px_34px_-6px_rgba(234,88,12,0.7)] ring-2 ring-amber-300/75 transition-all hover:scale-[1.02] cursor-pointer"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        <Calculator className="w-4 h-4 shrink-0" />
        <span>Obter Melhores Ofertas • Entrada R$ 500</span>
        <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  )
}
