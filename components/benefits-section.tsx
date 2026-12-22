"use client"

import {
  BadgePercent,
  Building2,
  Landmark,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react"

const benefits = [
  {
    icon: Wallet,
    title: "Entrada a partir de R$ 500*",
    description:
      "Condição facilitada de entrada na construtora Vivaz para você sair do aluguel sem precisar descapitalizar agora.",
  },
  {
    icon: BadgePercent,
    title: "Descontos de até R$ 80 mil + Subsídio",
    description:
      "Aproveite as promoções do Feirão Ano Novo, Casa Nova e o subsídio do Minha Casa Minha Vida conforme sua faixa de renda.",
  },
  {
    icon: Landmark,
    title: "Use seu FGTS na Entrada",
    description:
      "Utilize o saldo do FGTS para abater a entrada ou reduzir o valor das parcelas do financiamento pela Caixa.",
  },
  {
    icon: Users,
    title: "Renda a partir de R$ 2.550 + Composição",
    description:
      "Some sua renda com cônjuge, namorado(a) ou familiar (até 3 pessoas) para aumentar o valor aprovado no banco.",
  },
  {
    icon: Building2,
    title: "Qualidade Vivaz (Grupo Cyrela)",
    description:
      "Condomínios clube completos com piscina, academia, coworking e localizações estratégicas perto de metrô e CPTM.",
  },
  {
    icon: ShieldCheck,
    title: "Processo Direto com a Vivaz e Caixa",
    description:
      "Todo o financiamento e documentação direto com a construtora Vivaz e a Caixa, com acompanhamento do corretor Roberto Elias (CRECI 289501-F).",
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-amber-300 font-bold mb-3 tracking-widest uppercase text-xs">
            Vantagens do Programa
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3">
            Por que comprar seu Vivaz pelo Minha Casa Minha Vida?
          </h2>
          <p className="text-primary-foreground/80 text-base sm:text-lg">
            Condições pensadas para você sair do aluguel com parcelas que cabem no bolso e
            aprovação direta junto à Vivaz e à Caixa.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <div
                key={benefit.title}
                className="p-7 bg-white/6 rounded-2xl border border-white/12 hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-amber-300" />
                </div>
                <h3 className="text-lg font-serif font-bold mb-2 text-white">
                  {benefit.title}
                </h3>
                <p className="text-sm text-primary-foreground/75 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
        <div className="mt-12 text-center">
          <a
            href="#simulador"
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-7 py-4 rounded-xl font-bold text-base shadow-lg shadow-accent/25 transition-all hover:scale-[1.02]"
          >
            Verificar Minhas Condições no Simulador (Grátis)
          </a>
        </div>
      </div>
    </section>
  )
}
