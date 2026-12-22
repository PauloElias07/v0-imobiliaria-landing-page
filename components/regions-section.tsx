"use client"

import Image from "next/image"
import { ArrowRight, MapPin } from "lucide-react"
import { SP_REGIONS, RegionId } from "@/lib/vivaz-data"
import { trackMetaCustomEvent } from "@/lib/meta-pixel"

export function RegionsSection() {
  const handleSelectRegion = (regionId: RegionId, propertyName: string) => {
    trackMetaCustomEvent("RegionCardClick", { region: regionId, property: propertyName })
    window.dispatchEvent(
      new CustomEvent("vivaz:filter-region", { detail: { regionId } })
    )
    document.getElementById("imoveis")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="regioes" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-accent font-bold mb-3 tracking-widest uppercase text-xs">
            São Paulo de Ponta a Ponta
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
            Empreendimentos Vivaz nas 4 Regiões de SP
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Clique na região que faz mais sentido para sua rotina e veja plantas, valores e
            condições pelo Minha Casa Minha Vida.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SP_REGIONS.map((region) => (
            <button
              key={region.id}
              onClick={() => handleSelectRegion(region.id, region.propertyName)}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-border/70 transition-all duration-300 text-left flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] relative overflow-hidden w-full">
                <Image
                  src={region.image}
                  alt={`${region.propertyName} - ${region.label}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    <MapPin className="w-3 h-3" />
                    {region.label}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-xs text-white/80 font-medium">{region.neighborhood}</p>
                  <h3 className="text-lg font-serif font-bold leading-snug">
                    {region.propertyName}
                  </h3>
                </div>
              </div>

              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 leading-relaxed">
                    {region.tagline}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {region.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-medium bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-border/70 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                      A partir de
                    </span>
                    <span className="text-base font-extrabold text-primary">
                      {region.startingPriceFormatted}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-accent group-hover:translate-x-0.5 transition-transform">
                    Ver detalhes
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
