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
  ENTRADA_LABELS,
  FGTS_LABELS,
  RENDA_LABELS,
  buildWhatsAppUrl,
  qualificarLeadMcmv,
  QualificationResult,
} from "@/lib/vivaz-data"
import {
  getStoredUtmParams,
  trackMetaCustomEvent,
  trackMetaEvent,
} from "@/lib/meta-pixel"

const REGION_CHIPS = [
  {
    id: "todas",
    label: "Melhor oferta (Todas as regiões)",
    empreendimento: "Ofertas do Feirão Entrada R$ 500 (Indicação)",
    regiao: "Todas as Regiões de SP",
  },
  {
    id: "sul",
    label: "Zona Sul",
    empreendimento: "Vivaz Estação Santo Amaro",
    regiao: "Zona Sul",
  },
  {
    id: "leste",
    label: "Zona Leste",
    empreendimento: "Vivaz Mooca / Origens da Mooca",
    regiao: "Zona Leste",
  },
  {
    id: "norte",
    label: "Zona Norte",
    empreendimento: "Vivaz Freguesia do Ó",
    regiao: "Zona Norte",
  },
  {
    id: "oeste",
    label: "Zona Oeste",
    empreendimento: "Vivaz Parque Barra Funda",
    regiao: "Zona Oeste",
  },
]

const RENDA_OPTIONS = [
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
  const [step, setStep] = useState<1 | 2>(1)
  const hasTrackedInitiateRef = useRef(false)

  const [ctaOrigem, setCtaOrigem] = useState("Simulador Direto")
  const [selectedRegionChip, setSelectedRegionChip] = useState("todas")
  const [empreendimento, setEmpreendimento] = useState(REGION_CHIPS[0].empreendimento)
  const [regiao, setRegiao] = useState(REGION_CHIPS[0].regiao)
  const [rendaFamiliar, setRendaFamiliar] = useState("")
  const [possuiFgts, setPossuiFgts] = useState("sim")
  const [valorEntrada, setValorEntrada] = useState("entrada-500")

  const [nome, setNome] = useState("")
  const [telefone, setTelefone] = useState("")

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [result, setResult] = useState<QualificationResult | null>(null)
  const [whatsappHref, setWhatsappHref] = useState("")

  const trackInitiateOnce = (params: {
    content_name: string
    content_category: string
    cta_origem: string
  }) => {
    if (hasTrackedInitiateRef.current) return
    hasTrackedInitiateRef.current = true
    trackMetaEvent("InitiateCheckout", params)
  }

  // Suporte a parâmetros de campanha do Meta Ads (?oferta=... e ?foco=simulador)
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
        setSelectedRegionChip("custom")
      }
    }

    if (focoParam === "simulador") {
      setTimeout(() => {
        document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" })
      }, 250)
    }
  }, [])

  // Ouve cliques de TODOS os CTAs da página (Hero, Banner R$ 500, Ofertas Feirão, Cards, Plantas, Barra Fixa)
  useEffect(() => {
    const handleFunnelEvent = (e: Event) => {
      const detail = (e as CustomEvent<StartFunnelDetail>).detail || {}
      setResult(null)
      setErrorMsg("")

      const nextCta = detail.ctaOrigem || ctaOrigem
      if (detail.ctaOrigem) {
        setCtaOrigem(detail.ctaOrigem)
      }
      if (detail.valorEntrada) {
        setValorEntrada(detail.valorEntrada)
      }

      if (detail.propertyName) {
        setEmpreendimento(detail.propertyName)
        setRegiao(detail.regionLabel || "São Paulo")
        setSelectedRegionChip("custom")
      }

      trackInitiateOnce({
        content_name: detail.propertyName || nextCta || "Simulador MCMV",
        content_category: detail.regionLabel || "São Paulo",
        cta_origem: nextCta || "Simulador Direto",
      })

      // Se a pessoa já clicou na faixa de renda no Hero, pula DIRETO para a Etapa 2 (Nome + WhatsApp)!
      if (detail.rendaFamiliar) {
        setRendaFamiliar(detail.rendaFamiliar)
        trackMetaCustomEvent("QuizRendaSelecionada", {
          renda: detail.rendaFamiliar,
          cta_origem: nextCta,
        })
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
  }, [ctaOrigem])

  const livePreview = useMemo(() => {
    if (!rendaFamiliar) return null
    return qualificarLeadMcmv({
      empreendimento: empreendimento || REGION_CHIPS[0].empreendimento,
      regiao: regiao || REGION_CHIPS[0].regiao,
      rendaFamiliar,
      possuiFgts,
      valorEntrada,
      regimeTrabalho: "clt",
      primeiroImovel: "sim",
      prazoCompra: "imediato",
    })
  }, [empreendimento, regiao, rendaFamiliar, possuiFgts, valorEntrada])

  const handleSelectRegionChip = (chip: (typeof REGION_CHIPS)[number]) => {
    setSelectedRegionChip(chip.id)
    setEmpreendimento(chip.empreendimento)
    setRegiao(chip.regiao)
    trackInitiateOnce({
      content_name: chip.empreendimento,
      content_category: chip.regiao,
      cta_origem: ctaOrigem,
    })
  }

  const handleSelectRenda = (value: string) => {
    setRendaFamiliar(value)
    trackInitiateOnce({
      content_name: empreendimento || "Simulador MCMV",
      content_category: regiao || "São Paulo",
      cta_origem: ctaOrigem,
    })
    trackMetaCustomEvent("QuizRendaSelecionada", { renda: value, cta_origem: ctaOrigem })
    setStep(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")

    const digits = telefone.replace(/\D/g, "")
    if (nome.trim().length < 2) {
      setErrorMsg("Informe seu nome para enviarmos sua simulação.")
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
      empreendimento: empreendimento || REGION_CHIPS[0].empreendimento,
      regiao: regiao || REGION_CHIPS[0].regiao,
      rendaFamiliar: rendaFamiliar || "2851-4700",
      possuiFgts,
      valorEntrada,
      regimeTrabalho: "clt",
      primeiroImovel: "sim",
      prazoCompra: "imediato",
      melhorHorario: "Qualquer horário",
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

    // Dispara eventos no Meta Pixel (Lead + LeadQualificado)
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
      `*Oferta/Gancho:* ${payload.ctaOrigem}`,
      `*Nome:* ${payload.nome}`,
      `*Interesse:* ${payload.empreendimento} (${payload.regiao})`,
      `*Renda familiar:* ${RENDA_LABELS[payload.rendaFamiliar] || payload.rendaFamiliar}`,
      `*Perfil estimado:* ${finalQualification.faixaMcmv} (${finalQualification.enquadramentoProvavel})`,
      `*FGTS:* ${FGTS_LABELS[payload.possuiFgts] || payload.possuiFgts}`,
      `*Entrada:* ${ENTRADA_LABELS[payload.valorEntrada] || payload.valorEntrada}`,
      ``,
      `Pode me enviar a simulação oficial da Vivaz/Caixa com as melhores ofertas?`,
    ]

    const waUrl = buildWhatsAppUrl(msgLines.join("\n"))
    setWhatsappHref(waUrl)
    setResult(finalQualification)
    setSubmitting(false)

    window.open(waUrl, "_blank", "noopener,noreferrer")
  }

  const resetQuiz = () => {
    setResult(null)
    setSelectedRegionChip("todas")
    setEmpreendimento(REGION_CHIPS[0].empreendimento)
    setRegiao(REGION_CHIPS[0].regiao)
    setRendaFamiliar("")
    setCtaOrigem("Simulador Direto")
    setStep(1)
    setErrorMsg("")
  }

  const progressPercent = result ? 100 : step === 1 ? 50 : 90

  return (
    <section
      id="simulador"
      className="py-14 sm:py-18 bg-gradient-to-b from-background via-secondary/50 to-background scroll-mt-18"
    >
      <div id="contato" className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-7">
          <span className="inline-flex items-center gap-1.5 bg-accent/12 text-accent font-bold px-3.5 py-1 rounded-full text-xs uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Simulador Rápido • Apenas 2 Passos
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2.5">
            Descubra em 15 segundos se você aprova com entrada de R$ 500
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Receba as melhores ofertas da <strong className="text-foreground">Vivaz / Caixa</strong>{" "}
            com subsídio, FGTS e descontos do Feirão.
          </p>
        </div>

        {/* Quiz Card */}
        <div className="bg-card rounded-3xl shadow-2xl border border-border/80 overflow-hidden">
          {/* Progress Header */}
          <div className="bg-primary text-primary-foreground px-5 sm:px-8 py-4">
            <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
              <span className="font-semibold">
                {result
                  ? "Pré-análise concluída!"
                  : step === 1
                  ? "Passo 1 de 2 — Seu perfil"
                  : "Passo 2 de 2 — Quase lá!"}
              </span>
              <span className="text-amber-300 font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-amber-400 rounded-full"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Active Funnel Scent Badges */}
            {!result && (ctaOrigem !== "Simulador Direto" || selectedRegionChip === "custom") && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] sm:text-xs">
                {ctaOrigem !== "Simulador Direto" && (
                  <span className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-400/35 text-amber-200 px-2.5 py-1 rounded-full font-semibold">
                    <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    {ctaOrigem}
                  </span>
                )}
                {selectedRegionChip === "custom" && empreendimento && (
                  <span className="inline-flex items-center gap-1.5 bg-white/10 text-white px-2.5 py-1 rounded-full font-medium">
                    <Building2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    {empreendimento}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Body */}
          <div className="p-5 sm:p-8">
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
                    Receber Minhas Ofertas no WhatsApp com Roberto
                    <ArrowRight className="w-5 h-5" />
                  </a>

                  <p className="text-xs text-muted-foreground mb-4">
                    Caso o WhatsApp não tenha aberto automaticamente, toque no botão verde acima.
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
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* 1A: Região em 1 toque (já pré-selecionada como "Melhor oferta") */}
                  <div>
                    <label className="flex items-center gap-1.5 text-sm font-bold text-foreground mb-2.5">
                      <MapPin className="w-4 h-4 text-accent shrink-0" />
                      <span>Qual região de São Paulo você prefere?</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {REGION_CHIPS.map((chip) => {
                        const active = selectedRegionChip === chip.id
                        return (
                          <button
                            key={chip.id}
                            type="button"
                            onClick={() => handleSelectRegionChip(chip)}
                            className={`px-3.5 py-2 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                              active
                                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                                : "border-border bg-background text-foreground hover:border-primary/40"
                            }`}
                          >
                            {chip.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* 1B: Renda Familiar -> 1 toque avança direto para a Etapa 2 */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-foreground mb-1">
                      Toque na sua renda familiar mensal para liberar as ofertas:
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-4">
                      Pode <strong className="text-foreground">somar a renda</strong> com cônjuge,
                      namorado(a) ou familiar (até 3 pessoas).
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {RENDA_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelectRenda(opt.value)}
                          className="group p-4 rounded-2xl border-2 border-border bg-background hover:border-accent hover:bg-accent/5 text-left transition-all cursor-pointer flex items-center justify-between gap-3"
                        >
                          <div>
                            <span className="block text-base sm:text-lg font-extrabold text-primary group-hover:text-accent transition-colors">
                              {opt.label}
                            </span>
                            <span className="block text-xs font-medium text-muted-foreground mt-0.5">
                              {opt.tag}
                            </span>
                          </div>
                          <span className="w-9 h-9 rounded-full bg-secondary group-hover:bg-accent group-hover:text-white text-primary flex items-center justify-center shrink-0 transition-colors">
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Teaser de pré-enquadramento liberado */}
                  {livePreview && (
                    <div className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-emerald-900">
                          Pré-enquadramento liberado: {livePreview.faixaMcmv} (
                          {livePreview.enquadramentoProvavel})
                        </p>
                        <p className="text-xs text-emerald-800/90 mt-0.5">
                          {livePreview.subsidioEstimado} • Elegível para entrada facilitada a
                          partir de R$ 500 + FGTS.
                        </p>
                      </div>
                    </div>
                  )}

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-foreground mb-1">
                    Onde enviamos as melhores ofertas para o seu perfil?
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-5">
                    Informe seu nome e WhatsApp para o corretor{" "}
                    <strong className="text-foreground">Roberto Elias (CRECI 289501-F)</strong>{" "}
                    enviar a simulação oficial da Vivaz/Caixa.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="lead-nome"
                          className="block text-sm font-semibold text-foreground mb-1.5"
                        >
                          Seu nome *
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
                          inputMode="tel"
                          required
                          autoComplete="tel"
                          value={telefone}
                          onChange={(e) => setTelefone(formatPhoneBR(e.target.value))}
                          placeholder="(11) 99999-9999"
                          className="w-full px-4 py-3.5 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                    </div>

                    {/* FGTS rápido em 1 toque */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                        Possui saldo de FGTS?
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { value: "sim", label: "Sim, tenho" },
                          { value: "nao", label: "Não tenho" },
                          { value: "nao-sei", label: "Não sei" },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setPossuiFgts(opt.value)}
                            className={`py-2.5 px-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                              possuiFgts === opt.value
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-background text-foreground hover:border-primary/40"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {errorMsg && (
                      <p className="text-sm font-medium text-destructive bg-destructive/10 px-4 py-2.5 rounded-xl">
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-2 space-y-3">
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
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground cursor-pointer py-1"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Alterar região ou renda
                        </button>

                        <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground text-center">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>
                            100% gratuito e sem compromisso •{" "}
                            <Link
                              href="/privacidade"
                              target="_blank"
                              className="underline hover:text-foreground font-medium"
                            >
                              Política de Privacidade (LGPD)
                            </Link>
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
