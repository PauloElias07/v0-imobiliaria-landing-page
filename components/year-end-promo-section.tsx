"use client"

import {
  ArrowRight,
  BadgePercent,
  Calculator,
  CheckCircle2,
  Flame,
  KeyRound,
  MapPin,
  Sparkles,
  Wallet,
} from "lucide-react"
import {
  STORE_ADDRESS,
  STORE_NAME,
  YEAR_END_PROMO_OFFERS,
  YearEndPromoOffer,
} from "@/lib/vivaz-data"
import { trackMetaCustomEvent, trackMetaEvent } from "@/lib/meta-pixel"

export function YearEndPromoSection() {
  const sendToSimulator = (params: {
    ctaOrigem: string
    propertyName?: string
    regionLabel?: string
    valorEntrada?: string
  }) => {
    trackMetaEvent("InitiateCheckout", {
      content_name: params.propertyName || params.ctaOrigem,
      cta_origem: params.ctaOrigem,
    })
    trackMetaCustomEvent("PromoFunnelClick", {
      cta_origem: params.ctaOrigem,
      offer_title: params.propertyName || "Banner Feirão",
    })
    window.dispatchEvent(
      new CustomEvent("vivaz:start-funnel", {
        detail: {
          propertyName: params.propertyName,
          regionLabel: params.regionLabel,
          ctaOrigem: params.ctaOrigem,
          valorEntrada: params.valorEntrada || "entrada-500",
        },
      })
    )
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" })
  }

  const getOfferCtaLabel = (offer: YearEndPromoOffer) => {
    if (offer.id === "origens-da-mooca-2") return "Fazer Pré-Cadastro na 2ª Fase"
    if (offer.id === "voluntarios-da-patria") return "Simular Pronto para Morar"
    return "Simular com Entrada de R$ 500"
  }

  return (
    <section
      id="promocoes"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#131f3a] via-[#182748] to-primary text-white relative overflow-hidden scroll-mt-18"
    >
      {/* Subtle celebratory warm glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-400/15 border border-amber-400/35 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Feirão Vivaz • Promoções de Fim de Ano</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-serif font-bold leading-tight text-white mb-3">
            Ano Novo, Casa Nova:{" "}
            <span className="text-amber-400">Comece 2027 com a chave do seu apê na mão</span>
          </h2>

          <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-relaxed">
            Escolha abaixo a condição ou empreendimento que faz sentido para você e preencha o
            simulador em menos de 1 minuto para receber o cálculo oficial da Vivaz e da Caixa.
          </p>
        </div>

        {/* 3 Clickable Promo Hook Banners -> All funnel straight into #simulador */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          <button
            type="button"
            onClick={() =>
              sendToSimulator({
                ctaOrigem: "Banner Entrada a partir de R$ 500",
                valorEntrada: "entrada-500",
              })
            }
            className="group rounded-2xl bg-amber-400 hover:bg-amber-300 text-primary p-5 shadow-lg flex items-center justify-between gap-3 text-left transition-all hover:scale-[1.01] cursor-pointer"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-primary/12 flex items-center justify-center shrink-0">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
              <div className="min-w-0">
                <span className="block text-[11px] uppercase tracking-wider font-bold text-primary/75">
                  Entrada Facilitada
                </span>
                <strong className="block text-2xl sm:text-3xl font-extrabold leading-tight">
                  A partir de R$ 500*
                </strong>
                <span className="text-xs font-semibold text-primary/85 inline-flex items-center gap-1 mt-0.5">
                  Toque para verificar aprovação
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() =>
              sendToSimulator({
                ctaOrigem: "Banner Descontos até R$ 80 mil",
                valorEntrada: "entrada-500",
              })
            }
            className="group rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-amber-400/50 backdrop-blur-sm p-5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-accent/25 flex items-center justify-center shrink-0">
                <BadgePercent className="w-6 h-6 text-amber-300" />
              </div>
              <div className="min-w-0">
                <span className="block text-[11px] uppercase tracking-wider font-bold text-amber-300">
                  Feirão de Fim de Ano
                </span>
                <strong className="block text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                  Até R$ 80 mil OFF*
                </strong>
                <span className="text-xs text-white/80 inline-flex items-center gap-1 mt-0.5">
                  Simular unidades em oferta
                  <ArrowRight className="w-3.5 h-3.5 text-amber-300 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() =>
              sendToSimulator({
                ctaOrigem: "Banner MCMV a partir de R$ 199.900",
                valorEntrada: "entrada-500",
              })
            }
            className="group rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-emerald-400/50 backdrop-blur-sm p-5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
                <KeyRound className="w-6 h-6 text-emerald-300" />
              </div>
              <div className="min-w-0">
                <span className="block text-[11px] uppercase tracking-wider font-bold text-emerald-300">
                  Minha Casa Minha Vida
                </span>
                <strong className="block text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                  A partir de R$ 199.900*
                </strong>
                <span className="text-xs text-white/80 inline-flex items-center gap-1 mt-0.5">
                  Renda a partir de R$ 2.550
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-300 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Featured Year-End Offer Cards — Single clear CTA funneling to #simulador */}
        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {YEAR_END_PROMO_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="rounded-2xl bg-white text-foreground p-5 sm:p-6 shadow-xl border border-white/20 flex flex-col justify-between"
            >
              <div>
                {/* Top Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-primary text-primary-foreground px-3 py-1 rounded-full">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    {offer.badge}
                  </span>
                  <span className="text-[11px] font-bold bg-accent/12 text-accent px-2.5 py-1 rounded-full">
                    {offer.tag}
                  </span>
                </div>

                {/* Title & Price Row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-primary leading-snug">
                      {offer.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      {offer.location}
                    </p>
                    <p className="text-xs font-medium text-foreground/80 mt-1">{offer.specs}</p>
                  </div>

                  <div className="sm:text-right shrink-0 bg-secondary/70 border border-border rounded-xl px-3.5 py-2.5">
                    {offer.originalPrice ? (
                      <span className="block text-xs text-muted-foreground line-through">
                        {offer.originalPrice}
                      </span>
                    ) : (
                      <span className="block text-[10px] uppercase tracking-wider font-bold text-muted-foreground">
                        A partir de
                      </span>
                    )}
                    <span className="text-xl font-extrabold text-primary leading-none">
                      {offer.promoPrice}
                    </span>
                  </div>
                </div>

                {/* Offer Highlight */}
                <div className="flex items-start gap-2 bg-amber-50 border border-amber-200/80 text-amber-950 rounded-xl px-3.5 py-2.5 mb-5 text-xs sm:text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{offer.highlight}</span>
                </div>
              </div>

              {/* Single Focused Conversion Action -> Simulator */}
              <div className="pt-2 border-t border-border/60">
                <button
                  type="button"
                  onClick={() =>
                    sendToSimulator({
                      propertyName: offer.title,
                      regionLabel: offer.location,
                      ctaOrigem: `Feirão — ${offer.title}`,
                      valorEntrada: "entrada-500",
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-5 py-3.5 rounded-xl font-bold text-sm shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <Calculator className="w-4 h-4 shrink-0" />
                  {getOfferCtaLabel(offer)}
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Store Info + Direct Funnel CTA */}
        <div className="rounded-2xl bg-white/8 border border-white/15 p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/25 flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-white">
                Prefere conhecer de perto? Visite a {STORE_NAME}
              </p>
              <p className="text-xs sm:text-sm text-white/75 mt-0.5">
                {STORE_ADDRESS} • Atendimento direto com Roberto Elias (CRECI 289501-F)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              sendToSimulator({
                ctaOrigem: "Banner Loja Vivaz Origens da Mooca",
                propertyName: "Vivaz Origens da Mooca",
                regionLabel: "Mooca • Visita Presencial",
                valorEntrada: "entrada-500",
              })
            }
            className="inline-flex items-center justify-center gap-2 bg-white text-primary hover:bg-amber-50 px-5 py-3 rounded-xl font-bold text-sm transition-colors shrink-0 w-full lg:w-auto cursor-pointer"
          >
            Simular e Agendar Visita na Loja
            <ArrowRight className="w-4 h-4 text-accent shrink-0" />
          </button>
        </div>

        <p className="text-[11px] sm:text-xs text-white/60 text-center mt-5 max-w-3xl mx-auto">
          *Valores &ldquo;a partir de&rdquo;, condição de entrada facilitada a partir de R$ 500 e
          descontos de até R$ 80 mil válidos para unidades selecionadas, sujeitos à análise de
          crédito Caixa e disponibilidade de tabela vigente da Vivaz Residencial.
        </p>
      </div>
    </section>
  )
}
