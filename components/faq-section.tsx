"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Como funciona a entrada facilitada a partir de R$ 500?",
    answer:
      "Em unidades selecionadas da Vivaz pelo Minha Casa Minha Vida, você pode iniciar sua compra com ato/entrada facilitada a partir de R$ 500, somando o saldo do FGTS, subsídio do governo e o parcelamento do saldo restante direto com a construtora durante a obra (sujeito à análise de crédito Caixa).",
  },
  {
    question: "Quais são as promoções de fim de ano (Feirão Ano Novo, Casa Nova)?",
    answer:
      "No Feirão Vivaz — Ano Novo, Casa Nova, há descontos de até R$ 80 mil em unidades selecionadas, opções a partir de R$ 199.900* (como Ermelino Matarazzo 2 e Santo Amaro), 2 dormitórios em oferta no Alto do Pari e Barra Funda, pré-cadastro da 2ª fase do Vivaz Origens da Mooca e unidades prontas para morar na Zona Norte.",
  },
  {
    question: "Qual renda preciso ter para comprar um Vivaz pelo Minha Casa Minha Vida?",
    answer:
      "Os empreendimentos Vivaz atendem diversas faixas de renda (HIS-1, HIS-2, HMP e R2V), com opções a partir de renda familiar de R$ 2.550 até acima de R$ 8.600. Você também pode compor renda com cônjuge, namorado(a) ou familiar para facilitar a aprovação na Caixa.",
  },
  {
    question: "Sou autônomo ou MEI — consigo financiar pela Caixa?",
    answer:
      "Sim! Autônomos e MEIs podem financiar normalmente utilizando declaração de Imposto de Renda, extratos bancários e movimentação comprovada. Na consultoria, eu te oriento sobre a melhor forma de comprovar sua renda sem letras miúdas.",
  },
  {
    question: "Posso usar meu FGTS na compra de um apartamento Vivaz?",
    answer:
      "Sim. Quem tem pelo menos 3 anos de trabalho sob regime de FGTS (somando empresas diferentes), não possui outro imóvel residencial na região metropolitana e atende às regras da Caixa pode usar o saldo do FGTS diretamente na entrada.",
  },
  {
    question: "Posso visitar a loja presencialmente e fazer a simulação gratuita?",
    answer:
      "Com certeza! A simulação pelo site ou WhatsApp é 100% gratuita e sem compromisso. Se preferir atendimento presencial, podemos agendar sua visita na Loja Vivaz Origens da Mooca (Rua da Mooca, 1921 — com estacionamento grátis) para você conhecer os projetos de perto.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="duvidas" className="py-20 bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Header */}
          <div className="lg:col-span-5">
            <span className="inline-block text-accent font-bold mb-3 tracking-widest uppercase text-xs">
              Dúvidas Frequentes • MCMV
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Tire suas dúvidas sobre o Minha Casa Minha Vida e a Vivaz
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg mb-6 leading-relaxed">
              Reunimos as perguntas mais comuns de quem está comprando o primeiro apartamento em São
              Paulo. Quer saber exatamente como fica para o seu caso?
            </p>
            <Link
              href="#simulador"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              Fazer minha simulação agora
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </Link>
          </div>

          {/* Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div
                  key={faq.question}
                  className="border border-border rounded-2xl overflow-hidden bg-card shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-muted/40 transition-colors cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-foreground">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-accent shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-3.5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
