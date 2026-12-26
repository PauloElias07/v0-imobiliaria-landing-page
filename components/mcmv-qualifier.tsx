"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Flame,
  Loader2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import {
  VIVAZ_PROPERTIES,
  ENTRADA_LABELS,
  FGTS_LABELS,
  PRAZO_LABELS,
  RENDA_LABELS,
  TRABALHO_LABELS,
  buildWhatsAppUrl,
  qualificarLeadMcmv,
  QualificationResult,
} from "@/lib/vivaz-data"
import {
  getStoredUtmParams,
  trackMetaCustomEvent,
  trackMetaEvent,
} from "@/lib/meta-pixel"

const RENDA_OPTIONS = [
  {
    value: "ate-2850",
    label: "Até R$ 2.850",
    tag: "Faixa 1 MCMV",
    desc: "Maior subsídio do governo e menores juros",
  },
  {
    value: "2851-4700",
    label: "R$ 2.851 a R$ 4.700",
    tag: "Faixa 2 MCMV",
    desc: "Subsídio + taxas reduzidas + uso do FGTS",
  },
  {
    value: "4701-8600",
    label: "R$ 4.701 a R$ 8.600",
    tag: "Faixa 3 MCMV",
    desc: "Taxas especiais MCMV e aprovação facilitada",
  },
  {
    value: "acima-8600",
    label: "Acima de R$ 8.600",
    tag: "HMP / Mercado",
    desc: "Plantas maiores com varanda e fluxo facilitado",
  },
]

const ENTRADA_OPTIONS = [
  { value: "entrada-500", label: "A partir de R$ 500", sub: "Entrada facilitada Vivaz + FGTS" },
  { value: "ate-10k", label: "Até R$ 10 mil", sub: "Posso somar com FGTS" },
  { value: "10k-30k", label: "R$ 10 mil a R$ 30 mil", sub: "Entrada reduzida na obra" },
  { value: "acima-30k", label: "Acima de R$ 30 mil", sub: "Parcelas ainda menores" },
]

const URL_OFFER_PRESETS: Record<
  string,
  { ctaOrigem: string; propertyName?: string; regionLabel?: string }
> = {
  "entrada-500": {
    ctaOrigem: "Anúncio Meta Ads — Entrada R$ 500",
  },
  feirao: {
    ctaOrigem: "Anúncio Meta Ads — Feirão Ano Novo, Casa Nova",
  },
  "origens-mooca": {
    ctaOrigem: "Anúncio Meta Ads — Vivaz Origens da Mooca (2ª Fase)",
    propertyName: "Vivaz Origens da Mooca",
    regionLabel: "Mooca • 2ª Fase",
  },
  ermelino: {
    ctaOrigem: "Anúncio Meta Ads — Vivaz Ermelino Matarazzo 2",
    propertyName: "Vivaz Ermelino Matarazzo 2",
    regionLabel: "Zona Leste • Feirão R$ 199.900",
  },
  "alto-do-pari": {
    ctaOrigem: "Anúncio Meta Ads — Vivaz Alto do Pari",
    propertyName: "Vivaz Alto do Pari",
    regionLabel: "Centro / Zona Leste",
  },
  "santo-amaro": {
    ctaOrigem: "Anúncio Meta Ads — Vivaz Estação Santo Amaro",
    propertyName: "Vivaz Estação Santo Amaro",
    regionLabel: "Zona Sul",
  },
  mooca: {
    ctaOrigem: "Anúncio Meta Ads — Vivaz Mooca",
    propertyName: "Vivaz Mooca",
    regionLabel: "Zona Leste",
  },
  freguesia: {
    ctaOrigem: "Anúncio Meta Ads — Vivaz Freguesia do Ó",
    propertyName: "Vivaz Freguesia do Ó",
    regionLabel: "Zona Norte",
  },
  "barra-funda": {
    ctaOrigem: "Anúncio Meta Ads — Vivaz Parque Barra Funda",
    propertyName: "Vivaz Parque Barra Funda",
    regionLabel: "Zona Oeste",
  },
  voluntarios: {
    ctaOrigem: "Anúncio Meta Ads — Vivaz Prime Voluntários da Pátria",
    propertyName: "Vivaz Prime Voluntários da Pátria",
    regionLabel: "Zona Norte • Pronto p/ Morar",
  },
}

function formatPhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11)
  if (digits.length <= 2) return digits
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

interface StartFunnelDetail {
  propertyName?: string
  regionLabel?: string
  rendaFamiliar?: string
  valorEntrada?: string
  ctaOrigem?: string
}

export function McmvQualifier() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const hasTrackedInitiateRef = useRef(false)

  const trackInitiateOnce = (params: {
    content_name: string
    content_category: string
    cta_origem: string
  }) => {
    if (hasTrackedInitiateRef.current) return
    hasTrackedInitiateRef.current = true
    trackMetaEvent("InitiateCheckout", params)
  }

  const [ctaOrigem, setCtaOrigem] = useState("Simulador Direto")
  const [empreendimento, setEmpreendimento] = useState("")
  const [regiao, setRegiao] = useState("")
  const [rendaFamiliar, setRendaFamiliar] = useState("")
  const [possuiFgts, setPossuiFgts] = useState("sim")
  const [valorEntrada, setValorEntrada] = useState("entrada-500")
  const [regimeTrabalho, setRegimeTrabalho] = useState("clt")
  const [primeiroImovel, setPrimeiroImovel] = useState("sim")
  const [prazoCompra, setPrazoCompra] = useState("imediato")

  const [nome, setNome] = useState("")
  const [telefone, setTelefone] = useState("")
  const [melhorHorario, setMelhorHorario] = useState("Qualquer horário")

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [result, setResult] = useState<QualificationResult | null>(null)
  const [whatsappHref, setWhatsappHref] = useState("")

  // Suporte a parâmetros de campanha do Meta Ads (?oferta=entrada-500|feirao|origens-mooca|... e ?foco=simulador)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const ofertaParam = params.get("oferta")?.toLowerCase()
    const focoParam = params.get("foco")?.toLowerCase()

    if (ofertaParam && URL_OFFER_PRESETS[ofertaParam]) {
      const preset = URL_OFFER_PRESETS[ofertaParam]
      setCtaOrigem(preset.ctaOrigem)
      setValorEntrada("entrada-500")
      if (preset.propertyName) {
        setEmpreendimento(preset.propertyName)
        setRegiao(preset.regionLabel || "São Paulo")
        setStep(2)
      }
    }

    if (focoParam === "simulador") {
      setTimeout(() => {
        document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" })
      }, 250)
    }
  }, [])

  // Ouve cliques de TODOS os CTAs da página (Hero, Banner R$ 500, Ofertas Feirão, Cards, Plantas, Sticky Bar)
  useEffect(() => {
    const handleFunnelEvent = (e: Event) => {
      const detail = (e as CustomEvent<StartFunnelDetail>).detail || {}
      setResult(null)
      setErrorMsg("")

      if (detail.ctaOrigem) {
        setCtaOrigem(detail.ctaOrigem)
      }
      if (detail.valorEntrada) {
        setValorEntrada(detail.valorEntrada)
      }

      let nextEmpreendimento = empreendimento
      let nextRenda = rendaFamiliar

      if (detail.propertyName) {
        nextEmpreendimento = detail.propertyName
        setEmpreendimento(detail.propertyName)
        setRegiao(detail.regionLabel || "São Paulo")
      }
      if (detail.rendaFamiliar) {
        nextRenda = detail.rendaFamiliar
        setRendaFamiliar(detail.rendaFamiliar)
      }

      trackInitiateOnce({
        content_name: detail.propertyName || detail.ctaOrigem || "Simulador MCMV",
        content_category: detail.regionLabel || "São Paulo",
        cta_origem: detail.ctaOrigem || "Simulador Direto",
      })

      // Salta direto para o próximo passo que ainda falta responder (menos atrito!)
      if (nextEmpreendimento && nextRenda) {
        setStep(3)
      } else if (nextEmpreendimento) {
        setStep(2)
      } else {
        setStep(1)
      }
    }

    window.addEventListener("vivaz:start-funnel", handleFunnelEvent)
    window.addEventListener("vivaz:select-property", handleFunnelEvent)
    return () => {
      window.removeEventListener("vivaz:start-funnel", handleFunnelEvent)
      window.removeEventListener("vivaz:select-property", handleFunnelEvent)
    }
  }, [empreendimento, rendaFamiliar])

  const livePreview = useMemo(() => {
    if (!rendaFamiliar) return null
    return qualificarLeadMcmv({
      empreendimento: empreendimento || "Quero recomendação",
      regiao: regiao || "São Paulo",
      rendaFamiliar,
      possuiFgts,
      valorEntrada,
      regimeTrabalho,
      primeiroImovel,
      prazoCompra,
    })
  }, [
    empreendimento,
    regiao,
    rendaFamiliar,
    possuiFgts,
    valorEntrada,
    regimeTrabalho,
    primeiroImovel,
    prazoCompra,
  ])

  const selectPropertyStep = (name: string, reg: string) => {
    setEmpreendimento(name)
    setRegiao(reg)
    trackInitiateOnce({
      content_name: name,
      content_category: reg,
      cta_origem: ctaOrigem,
    })
    // Se a renda já veio pré-selecionada do Teste Rápido do Hero, pula direto para a etapa 3!
    if (rendaFamiliar) {
      setStep(3)
    } else {
      setStep(2)
    }
  }

  const selectRendaStep = (value: string) => {
    setRendaFamiliar(value)
    trackMetaCustomEvent("QuizRendaSelecionada", { renda: value, cta_origem: ctaOrigem })
    setStep(3)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")

    const digits = telefone.replace(/\D/g, "")
    if (nome.trim().length < 2) {
      setErrorMsg("Informe seu nome completo para prepararmos sua simulação.")
      return
    }
    if (digits.length < 10) {
      setErrorMsg("Informe um WhatsApp válido com DDD (ex: 11 99999-9999).")
      return
    }

    setSubmitting(true)

    const utm = getStoredUtmParams()
    const payload = {
      nome: nome.trim(),
      telefone: telefone.trim(),
      empreendimento: empreendimento || "Quero recomendação Vivaz",
      regiao: regiao || "São Paulo",
      rendaFamiliar: rendaFamiliar || "2851-4700",
      possuiFgts,
      valorEntrada,
      regimeTrabalho,
      primeiroImovel,
      prazoCompra,
      melhorHorario,
      ctaOrigem,
      utm,
    }

    let finalQualification = qualificarLeadMcmv(payload)

    try {
      const res = await fetch("/api/leads/criar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        const data = await res.json()
        if (data.qualificacao) {
          finalQualification = data.qualificacao
        }
      }
    } catch (err) {
      console.error("Falha ao enviar lead:", err)
    }

    // Dispara eventos no Meta Pixel (Lead + LeadQualificado para otimização de campanhas Meta Ads)
    trackMetaEvent("Lead", {
      content_name: payload.empreendimento,
      content_category: payload.regiao,
      cta_origem: payload.ctaOrigem,
      faixa_mcmv: finalQualification.faixaMcmv,
      temperatura: finalQualification.temperatura,
      score: finalQualification.score,
      currency: "BRL",
    })

    if (
      finalQualification.temperatura === "Quente" ||
      finalQualification.temperatura === "Morno"
    ) {
      trackMetaCustomEvent("LeadQualificado", {
        content_name: payload.empreendimento,
        content_category: payload.regiao,
        cta_origem: payload.ctaOrigem,
        faixa_mcmv: finalQualification.faixaMcmv,
        temperatura: finalQualification.temperatura,
        score: finalQualification.score,
      })
    }

    const msgLines = [
      `Olá Roberto (Beto)! Acabei de preencher a pré-análise no site Porta Certa:`,
      ``,
      `*Gancho/Oferta:* ${payload.ctaOrigem}`,
      `*Nome:* ${payload.nome}`,
      `*Interesse:* ${payload.empreendimento} (${payload.regiao})`,
      `*Renda familiar:* ${RENDA_LABELS[payload.rendaFamiliar] || payload.rendaFamiliar}`,
      `*Perfil estimado:* ${finalQualification.faixaMcmv} (${finalQualification.enquadramentoProvavel})`,
      `*FGTS:* ${FGTS_LABELS[payload.possuiFgts] || payload.possuiFgts}`,
      `*Entrada:* ${ENTRADA_LABELS[payload.valorEntrada] || payload.valorEntrada}`,
      `*Trabalho:* ${TRABALHO_LABELS[payload.regimeTrabalho] || payload.regimeTrabalho}`,
      `*1º Imóvel:* ${payload.primeiroImovel === "sim" ? "Sim" : "Não"}`,
      `*Prazo:* ${PRAZO_LABELS[payload.prazoCompra] || payload.prazoCompra}`,
      `*Melhor horário:* ${payload.melhorHorario}`,
      ``,
      `Pode me enviar a simulação oficial da Vivaz/Caixa com o valor das parcelas?`,
    ]

    const waUrl = buildWhatsAppUrl(msgLines.join("\n"))
    setWhatsappHref(waUrl)
    setResult(finalQualification)
    setSubmitting(false)

    // Abre WhatsApp em nova aba (mantendo o resultado visível na tela)
    window.open(waUrl, "_blank", "noopener,noreferrer")
  }

  const resetQuiz = () => {
    setResult(null)
    setEmpreendimento("")
    setRegiao("")
    setRendaFamiliar("")
    setCtaOrigem("Simulador Direto")
    setStep(1)
    setErrorMsg("")
  }

  const progressPercent = result
    ? 100
    : step === 1 && rendaFamiliar
    ? 40
    : step * 25

  return (
    <section
      id="simulador"
      className="py-16 sm:py-20 bg-gradient-to-b from-background via-secondary/50 to-background scroll-mt-18"
    >
      <div id="contato" className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 bg-accent/12 text-accent font-bold px-3.5 py-1 rounded-full text-xs uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Simulador Oficial • Pré-Aprovação Vivaz / Caixa
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
            Descubra em 45 segundos se você aprova com entrada de R$ 500
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg">
            Responda 4 passos rápidos para receber a simulação oficial da{" "}
            <strong className="text-foreground">Vivaz e da Caixa</strong> com subsídio, uso do FGTS
            e descontos do Feirão de Fim de Ano.
          </p>
        </div>

        {/* Quiz Card */}
        <div className="bg-card rounded-3xl shadow-2xl border border-border/80 overflow-hidden">
          {/* Progress Header */}
          <div className="bg-primary text-primary-foreground px-5 sm:px-8 py-4">
            <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
              <span className="font-semibold">
                {result ? "Pré-análise concluída!" : `Etapa ${step} de 4`}
              </span>
              <span className="text-amber-300 font-bold">{progressPercent}% concluído</span>
            </div>
            <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-amber-400 rounded-full"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Active Funnel Scent Badges (Shows clicked CTA / property / income) */}
            {!result && (ctaOrigem !== "Simulador Direto" || empreendimento || rendaFamiliar) && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] sm:text-xs">
                {ctaOrigem !== "Simulador Direto" && (
                  <span className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-400/35 text-amber-200 px-2.5 py-1 rounded-full font-semibold">
                    <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    {ctaOrigem}
                  </span>
                )}
                {empreendimento && (
                  <span className="inline-flex items-center gap-1.5 bg-white/10 text-white px-2.5 py-1 rounded-full font-medium">
                    <Building2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    {empreendimento}
                  </span>
                )}
                {rendaFamiliar && (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 px-2.5 py-1 rounded-full font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    Renda: {RENDA_LABELS[rendaFamiliar] || rendaFamiliar}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Body */}
          <div className="p-5 sm:p-8 md:p-9">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  className="text-center max-w-xl mx-auto py-2"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                    Pré-Análise Registrada com Sucesso
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-2">
                    {nome.split(" ")[0]}, seu perfil se enquadra em{" "}
                    <span className="text-accent">{result.faixaMcmv}</span>!
                  </h3>

                  <p className="text-muted-foreground text-sm sm:text-base mb-6 leading-relaxed">
                    {result.resumoCliente}
                  </p>

                  {/* Result Summary Box */}
                  <div className="grid sm:grid-cols-2 gap-3 text-left mb-7">
                    <div className="p-4 rounded-xl bg-background border border-border">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
                        Enquadramento Estimado
                      </span>
                      <p className="text-base font-bold text-primary mt-1">
                        {result.enquadramentoProvavel}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-background border border-border">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
                        Benefício Potencial
                      </span>
                      <p className="text-sm font-semibold text-foreground mt-1">
                        {result.subsidioEstimado}
                      </p>
                    </div>
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-7 py-4 rounded-xl font-bold text-base shadow-lg transition-all hover:scale-[1.01] mb-4"
                  >
                    Receber Minha Simulação no WhatsApp com Roberto
                    <ArrowRight className="w-5 h-5" />
                  </a>

                  <p className="text-xs text-muted-foreground mb-4">
                    Caso o WhatsApp não tenha aberto automaticamente, clique no botão verde acima.
                    Sua ficha já foi enviada para o corretor Roberto Elias.
                  </p>

                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="text-xs font-semibold text-primary hover:text-accent underline cursor-pointer"
                  >
                    Fazer uma nova simulação
                  </button>
                </motion.div>
              ) : step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-foreground mb-1.5">
                    1. Qual região ou empreendimento Vivaz você prefere?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-5">
                    {rendaFamiliar
                      ? "Sua renda já foi registrada — escolha onde deseja morar para avançar direto às condições de entrada."
                      : "Selecione uma opção para verificarmos o enquadramento e as ofertas do Feirão de Fim de Ano."}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 mb-4">
                    {VIVAZ_PROPERTIES.map((prop) => {
                      const selected = empreendimento === prop.name
                      return (
                        <button
                          key={prop.id}
                          type="button"
                          onClick={() => selectPropertyStep(prop.name, prop.regionLabel)}
                          className={`group p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                            selected
                              ? "border-accent bg-accent/5 shadow-sm"
                              : "border-border bg-background hover:border-accent/60 hover:bg-card"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-accent">
                              <MapPin className="w-3.5 h-3.5" />
                              {prop.regionLabel}
                            </span>
                            <span className="text-xs font-extrabold text-primary">
                              a partir de {prop.startingPriceFormatted}
                            </span>
                          </div>
                          <p className="font-serif font-bold text-base text-foreground group-hover:text-primary">
                            {prop.name}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {prop.bedrooms} • {prop.areaRange} • {prop.neighborhood}
                          </p>
                        </button>
                      )
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      selectPropertyStep(
                        "Ofertas do Feirão de Fim de Ano (Quero indicação)",
                        "Todas as Regiões de SP"
                      )
                    }
                    className="group relative overflow-hidden w-full p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:via-orange-500 hover:to-orange-500 text-white shadow-[0_10px_28px_-6px_rgba(234,88,12,0.55)] hover:shadow-[0_14px_34px_-6px_rgba(234,88,12,0.7)] ring-2 ring-amber-300/70 ring-offset-2 ring-offset-card transition-all duration-200 hover:scale-[1.015] active:scale-[0.99] cursor-pointer text-left sm:text-center"
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                    <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div className="flex items-start sm:items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                          <Sparkles className="w-5 h-5 text-amber-100" />
                        </span>
                        <div className="text-left">
                          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-amber-50 px-2 py-0.5 rounded-full mb-1">
                            Mais escolhido • Feirão R$ 500
                          </span>
                          <span className="block text-sm sm:text-base font-extrabold leading-tight">
                            Quero Obter as Melhores Ofertas com Entrada de R$ 500
                          </span>
                          <span className="block text-xs text-white/90 mt-0.5">
                            Ainda não decidi — quero indicação do melhor Vivaz para minha renda
                          </span>
                        </div>
                      </div>
                      <span className="self-end sm:self-center inline-flex items-center gap-1 bg-white text-orange-600 font-extrabold text-xs px-3.5 py-2 rounded-xl shadow-sm shrink-0">
                        Continuar
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </button>
                </motion.div>
              ) : step === 2 ? (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-foreground mb-1.5">
                    2. Qual é a sua renda familiar mensal bruta?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Você pode <strong className="text-foreground">somar a renda</strong> com
                    cônjuge, namorado(a) ou familiar para aumentar seu poder de aprovação na Caixa.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3.5 mb-6">
                    {RENDA_OPTIONS.map((opt) => {
                      const selected = rendaFamiliar === opt.value
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => selectRendaStep(opt.value)}
                          className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                            selected
                              ? "border-accent bg-accent/5 shadow-sm"
                              : "border-border bg-background hover:border-accent/60"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-base font-extrabold text-foreground">
                              {opt.label}
                            </span>
                            <span className="text-[11px] font-bold bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
                              {opt.tag}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">{opt.desc}</p>
                        </button>
                      )
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Voltar para empreendimentos
                  </button>
                </motion.div>
              ) : step === 3 ? (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                >
                  <div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-foreground mb-1">
                      3. Sobre FGTS, entrada e momento de compra
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Toque nas opções abaixo para montarmos o fluxo mais leve para seu bolso.
                    </p>
                  </div>

                  {/* FGTS */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">
                      Você possui saldo de FGTS?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: "sim", label: "Sim, tenho FGTS" },
                        { value: "nao", label: "Não tenho" },
                        { value: "nao-sei", label: "Não sei" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setPossuiFgts(opt.value)}
                          className={`py-3 px-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            possuiFgts === opt.value
                              ? "border-accent bg-accent text-accent-foreground shadow-sm"
                              : "border-border bg-background text-foreground hover:border-accent/50"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Entrada */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">
                      Quanto teria disponível para entrada? (além do FGTS)
                    </label>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {ENTRADA_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setValorEntrada(opt.value)}
                          className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                            valorEntrada === opt.value
                              ? "border-accent bg-accent/10 text-foreground"
                              : "border-border bg-background hover:border-accent/50"
                          }`}
                        >
                          <span className="block text-sm font-bold">{opt.label}</span>
                          <span className="block text-xs text-muted-foreground">{opt.sub}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Trabalho (1-tap buttons) */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">
                      Como você comprova renda?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {Object.entries(TRABALHO_LABELS).map(([k, label]) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setRegimeTrabalho(k)}
                          className={`py-2.5 px-3 rounded-xl border-2 text-xs font-semibold transition-all cursor-pointer ${
                            regimeTrabalho === k
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-foreground hover:border-primary/40"
                          }`}
                        >
                          {label.split(" (")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 1º imóvel + Prazo (1-tap buttons) */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-foreground mb-2">
                        É seu 1º imóvel?
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { value: "sim", label: "Sim, 1º imóvel" },
                          { value: "nao", label: "Já possuo" },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setPrimeiroImovel(opt.value)}
                            className={`py-2.5 px-3 rounded-xl border-2 text-xs font-semibold transition-all cursor-pointer ${
                              primeiroImovel === opt.value
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-background text-foreground hover:border-primary/40"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-foreground mb-2">
                        Quando pretende comprar?
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { value: "imediato", label: "30 dias" },
                          { value: "3-meses", label: "2-3 meses" },
                          { value: "pesquisando", label: "Pesquisando" },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setPrazoCompra(opt.value)}
                            className={`py-2.5 px-2 rounded-xl border-2 text-xs font-semibold transition-all cursor-pointer ${
                              prazoCompra === opt.value
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-background text-foreground hover:border-primary/40"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground cursor-pointer py-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Voltar
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:via-orange-500 hover:to-orange-500 text-white px-8 py-4 rounded-2xl font-extrabold text-base shadow-[0_10px_28px_-6px_rgba(234,88,12,0.55)] ring-2 ring-amber-300/60 ring-offset-2 ring-offset-card transition-all duration-200 hover:scale-[1.02] active:scale-[0.99] cursor-pointer"
                    >
                      <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                      <Sparkles className="w-5 h-5 shrink-0" />
                      <span>Obter Melhores Ofertas para Meu Perfil</span>
                      <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Teaser de resultado pronto */}
                  {livePreview && (
                    <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-emerald-900">
                          Pré-enquadramento liberado: {livePreview.faixaMcmv} (
                          {livePreview.enquadramentoProvavel})
                        </p>
                        <p className="text-xs text-emerald-800/90 mt-0.5">
                          {livePreview.subsidioEstimado} • Elegível para verificar entrada
                          facilitada a partir de R$ 500 + FGTS.
                        </p>
                      </div>
                    </div>
                  )}

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-foreground mb-1">
                    4. Onde enviamos sua simulação oficial da Vivaz?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Informe seu nome e WhatsApp para o corretor{" "}
                    <strong className="text-foreground">Roberto Elias (CRECI 289501-F)</strong>{" "}
                    enviar o cálculo de parcelas e disponibilidade direto da tabela Vivaz/Caixa.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="lead-nome"
                          className="block text-sm font-semibold text-foreground mb-1.5"
                        >
                          Seu nome completo *
                        </label>
                        <input
                          id="lead-nome"
                          type="text"
                          required
                          autoComplete="name"
                          value={nome}
                          onChange={(e) => setNome(e.target.value)}
                          placeholder="Ex: Maria Oliveira"
                          className="w-full px-4 py-3.5 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="lead-telefone"
                          className="block text-sm font-semibold text-foreground mb-1.5"
                        >
                          WhatsApp com DDD *
                        </label>
                        <input
                          id="lead-telefone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={telefone}
                          onChange={(e) => setTelefone(formatPhoneBR(e.target.value))}
                          placeholder="(11) 99999-9999"
                          className="w-full px-4 py-3.5 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">
                        Melhor horário para receber sua simulação
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {["Manhã", "Tarde", "Noite", "Qualquer horário"].map((h) => (
                          <button
                            key={h}
                            type="button"
                            onClick={() => setMelhorHorario(h)}
                            className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                              melhorHorario === h
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-background text-muted-foreground border-border hover:text-foreground"
                            }`}
                          >
                            {h}
                          </button>
                        ))}
                      </div>
                    </div>

                    {errorMsg && (
                      <p className="text-sm font-medium text-destructive bg-destructive/10 px-4 py-2.5 rounded-xl">
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-3 space-y-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group relative overflow-hidden w-full flex flex-col items-center justify-center gap-0.5 bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:via-orange-500 hover:to-orange-500 disabled:opacity-60 text-white px-6 py-4 sm:py-5 rounded-2xl shadow-[0_14px_34px_-6px_rgba(234,88,12,0.65)] hover:shadow-[0_18px_40px_-6px_rgba(234,88,12,0.8)] ring-2 ring-amber-300/80 ring-offset-2 ring-offset-card transition-all duration-200 hover:scale-[1.015] active:scale-[0.99] cursor-pointer"
                      >
                        <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                        {submitting ? (
                          <span className="inline-flex items-center gap-2 font-extrabold text-base sm:text-lg">
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Calculando suas melhores ofertas...
                          </span>
                        ) : (
                          <>
                            <span className="inline-flex items-center gap-2.5 font-extrabold text-base sm:text-lg tracking-tight">
                              <Sparkles className="w-5 h-5 text-amber-100 shrink-0" />
                              <span>Quero Obter as Melhores Ofertas Agora</span>
                              <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <span className="text-[11px] sm:text-xs font-semibold text-amber-50/95">
                              Simulação gratuita Vivaz / Caixa • Entrada a partir de R$ 500*
                            </span>
                          </>
                        )}
                      </button>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground cursor-pointer py-1"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Voltar e ajustar dados
                        </button>

                        <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground text-center">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>
                            100% gratuito e sem compromisso • Dados protegidos conforme nossa{" "}
                            <Link
                              href="/privacidade"
                              target="_blank"
                              className="underline hover:text-foreground font-medium"
                            >
                              Política de Privacidade (LGPD)
                            </Link>
                            .
                          </span>
                        </p>
                      </div>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
