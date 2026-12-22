"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import {
  BedDouble,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  MapPin,
  Maximize2,
  Sparkles,
  TrainFront,
  X,
} from "lucide-react"
import {
  VIVAZ_PROPERTIES,
  VivazProperty,
  RegionId,
} from "@/lib/vivaz-data"
import { trackMetaEvent } from "@/lib/meta-pixel"

const REGION_TABS: { id: "todas" | RegionId; label: string }[] = [
  { id: "todas", label: "Todas as Regiões (4)" },
  { id: "sul", label: "Zona Sul" },
  { id: "leste", label: "Zona Leste" },
  { id: "norte", label: "Zona Norte" },
  { id: "oeste", label: "Zona Oeste" },
]

export function PropertiesSection() {
  const [selectedRegion, setSelectedRegion] = useState<"todas" | RegionId>("todas")
  const [selectedPropertyPlans, setSelectedPropertyPlans] = useState<VivazProperty | null>(null)
  const [activePlanIndex, setActivePlanIndex] = useState(0)

  // Suporte a ?regiao=sul|leste|norte|oeste na URL (ótimo para anúncios segmentados do Meta Ads)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const regiaoParam = params.get("regiao")?.toLowerCase()
    if (
      regiaoParam === "sul" ||
      regiaoParam === "leste" ||
      regiaoParam === "norte" ||
      regiaoParam === "oeste"
    ) {
      setSelectedRegion(regiaoParam)
    }

    const handleFilterEvent = (e: Event) => {
      const custom = e as CustomEvent<{ regionId: RegionId }>
      if (custom.detail?.regionId) {
        setSelectedRegion(custom.detail.regionId)
      }
    }

    window.addEventListener("vivaz:filter-region", handleFilterEvent)
    return () => window.removeEventListener("vivaz:filter-region", handleFilterEvent)
  }, [])

  const filteredProperties =
    selectedRegion === "todas"
      ? VIVAZ_PROPERTIES
      : VIVAZ_PROPERTIES.filter((p) => p.regionId === selectedRegion)

  const handleOpenPlans = (property: VivazProperty) => {
    setSelectedPropertyPlans(property)
    setActivePlanIndex(0)
    trackMetaEvent("ViewContent", {
      content_name: property.name,
      content_category: property.regionLabel,
      value: property.startingPrice,
      currency: "BRL",
    })
  }

  const handleSimulateProperty = (property: VivazProperty, fromModal = false) => {
    setSelectedPropertyPlans(null)
    const ctaOrigem = fromModal
      ? `Planta — ${property.name}`
      : `Empreendimento — ${property.name}`
    trackMetaEvent("ViewContent", {
      content_name: property.name,
      content_category: property.regionLabel,
      value: property.startingPrice,
      currency: "BRL",
    })
    window.dispatchEvent(
      new CustomEvent("vivaz:start-funnel", {
        detail: {
          propertyName: property.name,
          regionLabel: property.regionLabel,
          ctaOrigem,
          valorEntrada: "entrada-500",
        },
      })
    )
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" })
  }

  const nextPlan = () => {
    if (!selectedPropertyPlans) return
    setActivePlanIndex((prev) =>
      prev === selectedPropertyPlans.plans.length - 1 ? 0 : prev + 1
    )
  }

  const prevPlan = () => {
    if (!selectedPropertyPlans) return
    setActivePlanIndex((prev) =>
      prev === 0 ? selectedPropertyPlans.plans.length - 1 : prev - 1
    )
  }

  return (
    <section id="imoveis" className="py-20 bg-card border-y border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block text-accent font-bold mb-3 tracking-widest uppercase text-xs">
            Portfólio Vivaz • Minha Casa Minha Vida
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
            Empreendimentos em Destaque
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Explore as plantas reais, itens de lazer e opções com{" "}
            <strong className="text-foreground">entrada facilitada a partir de R$ 500 + FGTS</strong>.
            Clique em <strong className="text-foreground">Simular este Vivaz</strong> para descobrir
            sua parcela e descontos do Feirão em menos de 1 minuto.
          </p>
        </div>

        {/* Region Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {REGION_TABS.map((tab) => {
            const active = selectedRegion === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedRegion(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                    : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Properties Grid (2 columns symmetric on desktop) */}
        <div className="grid md:grid-cols-2 gap-7">
          {filteredProperties.map((property) => (
            <article
              key={property.id}
              className="group bg-background rounded-2xl overflow-hidden border border-border/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {property.regionLabel}
                    </span>
                    <span className="bg-primary/90 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                      {property.badge}
                    </span>
                  </div>
                </div>

                {/* Bottom Price Overlay */}
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <p className="text-xs text-white/80 font-medium">{property.neighborhood}</p>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold leading-tight">
                      {property.name}
                    </h3>
                  </div>
                  <div className="bg-white/95 text-primary px-3.5 py-2 rounded-xl shadow-lg text-right shrink-0">
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
                      A partir de
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-primary leading-none">
                      {property.startingPriceFormatted}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                {/* Address & Mobility */}
                <div className="space-y-1.5 mb-4">
                  <p className="flex items-start gap-2 text-xs sm:text-sm text-foreground font-medium">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{property.address}</span>
                  </p>
                  <p className="flex items-start gap-2 text-xs text-muted-foreground">
                    <TrainFront className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{property.proximityHighlight}</span>
                  </p>
                </div>

                {/* Key Specs Bar */}
                <div className="grid grid-cols-3 gap-2 bg-card border border-border/70 rounded-xl p-3 mb-4 text-center">
                  <div>
                    <span className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground">
                      <BedDouble className="w-3.5 h-3.5 text-accent" />
                      Quartos
                    </span>
                    <strong className="text-xs sm:text-sm text-foreground">
                      {property.bedrooms}
                    </strong>
                  </div>
                  <div className="border-x border-border/70">
                    <span className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground">
                      <Maximize2 className="w-3.5 h-3.5 text-accent" />
                      Metragem
                    </span>
                    <strong className="text-xs sm:text-sm text-foreground">
                      {property.areaRange}
                    </strong>
                  </div>
                  <div>
                    <span className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground">
                      <Sparkles className="w-3.5 h-3.5 text-accent" />
                      MCMV
                    </span>
                    <strong className="text-xs sm:text-sm text-foreground">
                      {property.enquadramentos.slice(0, 2).join(" / ")}
                    </strong>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-4">
                  {property.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs sm:text-sm text-foreground/85"
                    >
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Leisure Chips */}
                <div className="mb-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Lazer de Condomínio Clube
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {property.amenitiesList.slice(0, 8).map((item) => (
                      <span
                        key={item}
                        className="text-[11px] bg-secondary text-secondary-foreground px-2.5 py-1 rounded-md font-medium"
                      >
                        {item}
                      </span>
                    ))}
                    {property.amenitiesList.length > 8 && (
                      <span className="text-[11px] bg-accent/10 text-accent px-2.5 py-1 rounded-md font-semibold">
                        +{property.amenitiesList.length - 8} itens
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-auto pt-4 border-t border-border/70 grid sm:grid-cols-2 gap-2.5">
                  <button
                    onClick={() => handleOpenPlans(property)}
                    className="inline-flex items-center justify-center gap-2 border border-primary/30 bg-card hover:bg-primary/5 text-primary px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <Layers className="w-4 h-4 text-accent" />
                    Ver Plantas ({property.plans.length})
                  </button>

                  <button
                    onClick={() => handleSimulateProperty(property)}
                    className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-4 py-3 rounded-xl font-bold text-sm shadow-sm transition-all cursor-pointer"
                  >
                    <Calculator className="w-4 h-4" />
                    Simular este Vivaz
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center mt-8 max-w-2xl mx-auto">
          * Valores de referência sujeitos à disponibilidade de unidade, enquadramento de renda
          (HIS-1, HIS-2, HMP ou R2V) e tabela vigente da construtora Vivaz. Imagens de fachada
          ilustrativas; plantas oficiais disponíveis no botão &ldquo;Ver Plantas&rdquo;.
        </p>
      </div>

      {/* MODAL DE PLANTAS REAIS */}
      <AnimatePresence>
        {selectedPropertyPlans && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPropertyPlans(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-card text-foreground w-full max-w-2xl max-h-[92vh] rounded-2xl p-4 sm:p-6 shadow-2xl flex flex-col overflow-hidden"
            >
              <button
                onClick={() => setSelectedPropertyPlans(null)}
                aria-label="Fechar plantas"
                className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-muted text-foreground flex items-center justify-center hover:bg-muted/80 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-10 mb-3 shrink-0">
                <span className="text-[11px] uppercase tracking-widest font-bold text-accent">
                  Plantas Oficiais • {selectedPropertyPlans.regionLabel}
                </span>
                <h3 className="text-xl font-serif font-bold text-primary leading-tight">
                  {selectedPropertyPlans.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {selectedPropertyPlans.address}
                </p>
              </div>

              {/* Plan selector pills */}
              <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 shrink-0">
                {selectedPropertyPlans.plans.map((plan, idx) => (
                  <button
                    key={plan.title}
                    onClick={() => setActivePlanIndex(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                      activePlanIndex === idx
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-muted-foreground border-border hover:text-foreground"
                    }`}
                  >
                    {plan.area} • {plan.bedrooms}
                  </button>
                ))}
              </div>

              {/* Floor plan viewer */}
              <div className="relative h-[38vh] sm:h-[44vh] max-h-[360px] min-h-[220px] bg-white rounded-xl overflow-hidden border border-border mb-3 shrink-0">
                <Image
                  src={selectedPropertyPlans.plans[activePlanIndex]?.image}
                  alt={selectedPropertyPlans.plans[activePlanIndex]?.title}
                  fill
                  className="object-contain p-3"
                />

                {selectedPropertyPlans.plans.length > 1 && (
                  <>
                    <button
                      onClick={prevPlan}
                      aria-label="Planta anterior"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-primary/80 text-white flex items-center justify-center hover:bg-primary transition-colors cursor-pointer shadow-md"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextPlan}
                      aria-label="Próxima planta"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-primary/80 text-white flex items-center justify-center hover:bg-primary transition-colors cursor-pointer shadow-md"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 bg-primary/85 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                  {activePlanIndex + 1} de {selectedPropertyPlans.plans.length}
                </div>
              </div>

              {/* Active Plan Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 shrink-0">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-foreground">
                    {selectedPropertyPlans.plans[activePlanIndex]?.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {selectedPropertyPlans.plans[activePlanIndex]?.subtitle}
                  </p>
                </div>
                <span className="self-start sm:self-auto text-xs font-bold bg-accent/15 text-accent px-3 py-1 rounded-full whitespace-nowrap">
                  {selectedPropertyPlans.plans[activePlanIndex]?.enquadramento}
                </span>
              </div>

              {/* CTA -> Pre-selects this Vivaz in the MCMV Qualifier */}
              <button
                onClick={() => handleSimulateProperty(selectedPropertyPlans, true)}
                className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all cursor-pointer shrink-0"
              >
                <Calculator className="w-4 h-4" />
                Simular financiamento para esta planta
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
