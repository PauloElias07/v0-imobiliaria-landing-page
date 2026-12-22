"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Flame,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { trackMetaCustomEvent, trackMetaEvent } from "@/lib/meta-pixel"

const HERO_RENDA_OPTIONS = [
  {
    value: "ate-2850",
    label: "Até R$ 2.850",
    tag: "Faixa 1 • Maior subsídio",
  },
  {
    value: "2851-4700",
    label: "R$ 2.851 a R$ 4.700",
    tag: "Faixa 2 • Subsídio + FGTS",
  },
  {
    value: "4701-8600",
    label: "R$ 4.701 a R$ 8.600",
    tag: "Faixa 3 • Juros MCMV",
  },
  {
    value: "acima-8600",
    label: "Acima de R$ 8.600",
    tag: "HMP / Plantas com varanda",
  },
]

export function HeroSection() {
  const handleStartFromCta = (ctaOrigem: string) => {
    trackMetaCustomEvent("HeroSimulatorClick", { cta_origem: ctaOrigem })
    window.dispatchEvent(
      new CustomEvent("vivaz:start-funnel", {
        detail: {
          ctaOrigem,
          valorEntrada: "entrada-500",
        },
      })
    )
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleQuickIncomeSelect = (rendaValue: string, rendaLabel: string) => {
    trackMetaEvent("InitiateCheckout", {
      content_name: "Hero Quick Start",
      cta_origem: "Hero — Teste Rápido de Renda",
      renda: rendaValue,
    })
    trackMetaCustomEvent("HeroQuickIncomeClick", {
      renda: rendaValue,
      renda_label: rendaLabel,
    })
    window.dispatchEvent(
      new CustomEvent("vivaz:start-funnel", {
        detail: {
          rendaFamiliar: rendaValue,
          ctaOrigem: "Hero — Teste Rápido de Renda",
          valorEntrada: "entrada-500",
        },
      })
    )
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="inicio"
      className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-primary text-white"
    >
      {/* Background Photo + Gradient */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-apartment.png"
          alt="Empreendimentos Vivaz em São Paulo"
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#111c33]/95 via-[#172645]/90 to-[#1a2744]/85" />
      </div>

      {/* Subtle warm radial glow */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] bg-accent/20 rounded-full blur-3xl z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN: Value Prop & Primary Conversion CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 min-w-0 w-full"
          >
            <button
              type="button"
              onClick={() => handleStartFromCta("Hero — Faixa Entrada R$ 500")}
              className="inline-flex items-center gap-2 bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/40 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[11px] sm:text-sm font-semibold text-amber-300 mb-5 max-w-full transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
              <span className="truncate">
                Feirão Ano Novo, Casa Nova • Entrada a partir de R$ 500*
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0 hidden sm:inline" />
            </button>

            <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-[3.3rem] leading-[1.15] tracking-tight text-white mb-5 break-words">
              Saia do Aluguel em SP com Entrada a partir de{" "}
              <span className="text-amber-400">R$ 500</span>
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mb-7">
              Comece 2027 com a chave do seu{" "}
              <strong className="text-white font-semibold">apartamento Vivaz</strong> na mão!
              Unidades pelo Minha Casa Minha Vida a partir de{" "}
              <strong className="text-white font-semibold">R$ 199.900*</strong>,{" "}
              <strong className="text-white font-semibold">descontos de até R$ 80 mil*</strong> no
              Feirão de Fim de Ano, uso do{" "}
              <strong className="text-white font-semibold">FGTS</strong> e processo 100% direto com
              a Vivaz e a Caixa.
            </p>

            {/* Key MCMV Trust Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8 max-w-xl">
              {[
                "Entrada facilitada a partir de R$ 500 + FGTS",
                "Descontos de até R$ 80 mil no Feirão de Fim de Ano",
                "Renda familiar a partir de R$ 2.550 pelo MCMV",
                "Lazer completo: piscina, academia e coworking",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-white/90 bg-white/5 border border-white/10 rounded-lg px-3 py-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 mb-7">
              <button
                type="button"
                onClick={() => handleStartFromCta("Hero — Botão Obter Melhores Ofertas R$ 500")}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:via-orange-500 hover:to-orange-500 text-white px-7 py-4 rounded-2xl font-extrabold text-base shadow-[0_14px_34px_-6px_rgba(234,88,12,0.65)] ring-2 ring-amber-300/70 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                <Calculator className="w-5 h-5 shrink-0" />
                Obter Melhores Ofertas (Entrada R$ 500)
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <Link
                href="#promocoes"
                onClick={() => trackMetaCustomEvent("HeroPromosClick")}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-amber-400/40 text-white px-6 py-4 rounded-xl font-semibold text-base backdrop-blur-sm transition-all"
              >
                <Flame className="w-5 h-5 text-amber-400" />
                Ver Ofertas de Fim de Ano
              </Link>
            </div>

            {/* Micro Trust Footer */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Roberto Elias • Corretor Vivaz (CRECI 289501-F)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" />
                Pré-análise gratuita em menos de 1 minuto
              </span>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Above-the-Fold Quick-Start Funnel Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 min-w-0 w-full"
          >
            <div className="bg-white text-foreground rounded-2xl p-5 sm:p-6 shadow-2xl border border-white/20">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-accent">
                  <Sparkles className="w-3.5 h-3.5" />
                  Teste Rápido • 1º Passo de 4
                </span>
                <span className="text-[11px] font-extrabold bg-amber-400 text-primary px-2.5 py-1 rounded-full whitespace-nowrap">
                  Entrada R$ 500*
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-serif font-bold text-primary leading-snug mb-1.5">
                Descubra agora se você aprova no Feirão Vivaz
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mb-4">
                Toque na sua <strong className="text-foreground">renda familiar mensal</strong>{" "}
                (pode somar com cônjuge ou familiar) para iniciar sua simulação:
              </p>

              <div className="space-y-2.5 mb-4">
                {HERO_RENDA_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleQuickIncomeSelect(opt.value, opt.label)}
                    className="w-full group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-background hover:bg-accent/8 border-2 border-border hover:border-accent transition-all text-left cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="block text-sm sm:text-base font-extrabold text-primary group-hover:text-accent transition-colors">
                        {opt.label}
                      </span>
                      <span className="block text-xs text-muted-foreground mt-0.5">
                        {opt.tag}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-secondary group-hover:bg-accent group-hover:text-white text-primary flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground bg-secondary/70 rounded-xl px-3 py-2 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Simulação oficial gratuita • Processo direto com a Vivaz e Caixa</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
