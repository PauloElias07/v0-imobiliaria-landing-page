"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Building2, Calculator, MapPin, Star } from "lucide-react"
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, STORE_ADDRESS, STORE_NAME } from "@/lib/vivaz-data"

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-card border-t border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* IMAGE */}
          <div className="lg:col-span-5 relative max-w-md mx-auto lg:max-w-none w-full">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border border-border">
              <Image
                src="/images/Perfil.png"
                alt="Roberto Elias - Corretor Especialista Vivaz Residencial"
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-4 bg-primary text-primary-foreground rounded-xl p-4 shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">
                  Corretor Credenciado • CRECI 289501-F
                </p>
                <p className="text-xs text-white/75 mt-0.5">
                  Atendimento direto com a Vivaz Residencial (Grupo Cyrela) e Caixa
                </p>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="lg:col-span-7">
            <span className="inline-block text-accent font-bold mb-3 tracking-widest uppercase text-xs">
              Quem vai te atender
            </span>

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-5">
              Roberto Elias (Beto) — Porta Certa Consultoria
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-4">
              Especialista em apartamentos acessíveis em São Paulo em parceria direta com a{" "}
              <strong className="text-foreground">Vivaz Residencial (grupo Cyrela)</strong>,
              ajudando famílias e compradores de primeiro imóvel a conquistarem a chave do apê pelo{" "}
              <strong className="text-foreground">Minha Casa Minha Vida</strong> — inclusive com{" "}
              <strong className="text-foreground">entrada facilitada a partir de R$ 500</strong> e
              as condições especiais do Feirão de Fim de Ano.
            </p>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-4">
              Como corretor credenciado (<strong className="text-foreground">CRECI 289501-F</strong>),
              acompanho você em cada etapa junto à{" "}
              <strong className="text-foreground">construtora Vivaz e à Caixa</strong>: simulação
              gratuita, enquadramento de renda, uso do FGTS, envio de documentos e aprovação do
              financiamento.
            </p>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-4">
              Todo o processo de compra e documentação é conduzido diretamente com a Vivaz, com
              transparência e sem letras miúdas nas zonas Sul, Leste, Norte e Oeste de São Paulo.
            </p>

            <div className="flex items-start gap-2.5 bg-background border border-border rounded-xl p-3.5 mb-8 text-xs sm:text-sm text-foreground/85">
              <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span>
                <strong className="text-foreground">Atendimento presencial:</strong> {STORE_NAME} —{" "}
                {STORE_ADDRESS}
              </span>
            </div>

            {/* PROOF CARDS */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <a
                href="#depoimentos"
                className="group rounded-2xl bg-primary p-5 text-white shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-full text-amber-300 font-bold">
                    Depoimentos Reais
                  </span>
                  <div className="flex text-amber-400 gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1">Avaliação 5/5</h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-3">
                  Clientes satisfeitos que realizaram o sonho do apartamento próprio com
                  atendimento transparente.
                </p>
                <span className="text-xs font-semibold text-amber-300 group-hover:underline">
                  Ler depoimentos →
                </span>
              </a>

              <div className="rounded-2xl bg-background p-5 border border-border shadow-xs flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-accent font-bold">
                    {INSTAGRAM_HANDLE}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mt-1 mb-1">Instagram Oficial</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4">
                    Ofertas do Feirão Ano Novo, Casa Nova, entrada a partir de R$ 500, lançamentos
                    Vivaz (como Origens da Mooca) e dicas de aprovação na Caixa.
                  </p>
                </div>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-accent transition-colors"
                >
                  Seguir {INSTAGRAM_HANDLE}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* CTA */}
            <Link
              href="#simulador"
              className="inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent/90 text-accent-foreground px-7 py-4 rounded-xl font-bold text-base shadow-md transition-all"
            >
              <Calculator className="w-5 h-5" />
              Fazer Minha Simulação com Roberto Elias
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
