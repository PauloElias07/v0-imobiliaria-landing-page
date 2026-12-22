"use client"

import { useCallback, useEffect, useState } from "react"
import {
  ENTRADA_LABELS,
  FGTS_LABELS,
  PRAZO_LABELS,
  RENDA_LABELS,
  TRABALHO_LABELS,
  buildWhatsAppUrl,
} from "@/lib/vivaz-data"

const SENHA_PADRAO = "adv220565"
const BASE_URL = "https://www.portacertaconsultoria.com.br/depoimento?chave="

interface LeadRecord {
  _id: string
  nome: string
  telefone: string
  empreendimento: string
  regiao: string
  rendaFamiliar: string
  possuiFgts: string
  valorEntrada: string
  regimeTrabalho: string
  primeiroImovel: string
  prazoCompra: string
  melhorHorario: string
  ctaOrigem?: string
  faixaMcmv: string
  enquadramentoProvavel: string
  score: number
  temperatura: "Quente" | "Morno" | "Inicial"
  status: string
  origem: string
  utm?: {
    utm_source?: string | null
    utm_medium?: string | null
    utm_campaign?: string | null
    utm_content?: string | null
    fbclid?: string | null
  }
  criadoEm: string
}

const STATUS_LABELS: Record<string, string> = {
  novo: "Novo",
  em_atendimento: "Em atendimento",
  agendado: "Visita agendada",
  fechado: "Fechado",
  descartado: "Descartado",
}

export default function Admin() {
  const [autenticado, setAutenticado] = useState(false)
  const [senhaInput, setSenhaInput] = useState("")
  const [erroSenha, setErroSenha] = useState(false)
  const [activeTab, setActiveTab] = useState<"leads" | "depoimentos">("leads")

  // Leads state
  const [leads, setLeads] = useState<LeadRecord[]>([])
  const [loadingLeads, setLoadingLeads] = useState(false)
  const [filtroTemp, setFiltroTemp] = useState<string>("todos")
  const [filtroStatus, setFiltroStatus] = useState<string>("todos")

  // Depoimentos state (preservado)
  const [nome, setNome] = useState("")
  const [link, setLink] = useState("")
  const [chave, setChave] = useState("")
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState("")
  const [copiado, setCopiado] = useState(false)
  const [historico, setHistorico] = useState<{ nome: string; chave: string; link: string }[]>([])

  const carregarLeads = useCallback(async (senha: string) => {
    setLoadingLeads(true)
    try {
      const res = await fetch("/api/leads/listar", {
        headers: { "x-admin-password": senha },
      })
      if (res.ok) {
        const data = await res.json()
        setLeads(data.leads || [])
      }
    } catch (e) {
      console.error("Erro ao carregar leads:", e)
    } finally {
      setLoadingLeads(false)
    }
  }, [])

  function login() {
    if (senhaInput === SENHA_PADRAO) {
      setAutenticado(true)
      setErroSenha(false)
      carregarLeads(senhaInput)
    } else {
      setErroSenha(true)
    }
  }

  useEffect(() => {
    if (autenticado && activeTab === "leads") {
      carregarLeads(senhaInput)
    }
  }, [autenticado, activeTab, carregarLeads, senhaInput])

  async function atualizarStatusLead(id: string, novoStatus: string) {
    try {
      const res = await fetch("/api/leads/listar", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": senhaInput,
        },
        body: JSON.stringify({ id, status: novoStatus }),
      })
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l._id === id ? { ...l, status: novoStatus } : l))
        )
      }
    } catch (e) {
      console.error("Erro ao atualizar status:", e)
    }
  }

  function exportarCsv() {
    const headers = [
      "Data",
      "Nome",
      "WhatsApp",
      "Temperatura",
      "Score",
      "Status",
      "Empreendimento",
      "Regiao",
      "Renda",
      "Faixa MCMV",
      "FGTS",
      "Entrada",
      "Trabalho",
      "Primeiro Imovel",
      "Prazo",
      "CTA / Gancho",
      "Origem",
      "Campanha UTM",
    ]
    const rows = leadsFiltrados.map((l) => [
      new Date(l.criadoEm).toLocaleString("pt-BR"),
      l.nome,
      l.telefone,
      l.temperatura,
      String(l.score),
      STATUS_LABELS[l.status] || l.status,
      l.empreendimento,
      l.regiao,
      RENDA_LABELS[l.rendaFamiliar] || l.rendaFamiliar,
      l.faixaMcmv,
      FGTS_LABELS[l.possuiFgts] || l.possuiFgts,
      ENTRADA_LABELS[l.valorEntrada] || l.valorEntrada,
      TRABALHO_LABELS[l.regimeTrabalho] || l.regimeTrabalho,
      l.primeiroImovel === "sim" ? "Sim" : "Não",
      PRAZO_LABELS[l.prazoCompra] || l.prazoCompra,
      l.ctaOrigem || "Simulador Direto",
      l.origem,
      l.utm?.utm_campaign || "",
    ])
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";"))
      .join("\n")

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `leads-vivaz-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  async function gerarChave() {
    setCarregando(true)
    setErro("")
    setLink("")
    setChave("")

    try {
      const res = await fetch("/api/depoimentos/criar-chave", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: nome || "Cliente" }),
      })

      if (!res.ok) throw new Error("Erro ao criar chave")
      const data = await res.json()

      const novaChave = data.chave
      const novoLink = BASE_URL + novaChave

      setChave(novaChave)
      setLink(novoLink)
      setHistorico((h) => [{ nome: nome || "—", chave: novaChave, link: novoLink }, ...h])
      setNome("")
    } catch {
      setErro("Não foi possível gerar a chave. Verifique a API.")
    }

    setCarregando(false)
  }

  function copiar(texto: string) {
    navigator.clipboard.writeText(texto).then(() => {
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1500)
    })
  }

  const leadsFiltrados = leads.filter((l) => {
    if (filtroTemp !== "todos" && l.temperatura !== filtroTemp) return false
    if (filtroStatus !== "todos" && l.status !== filtroStatus) return false
    return true
  })

  const totalQuentes = leads.filter((l) => l.temperatura === "Quente").length
  const totalMetaAds = leads.filter(
    (l) => l.utm?.fbclid || (l.origem || "").toLowerCase().includes("meta") || (l.origem || "").toLowerCase().includes("fb") || (l.origem || "").toLowerCase().includes("ig")
  ).length

  if (!autenticado) {
    return (
      <div className="min-h-screen bg-muted/50 flex items-center justify-center p-4">
        <div className="bg-card rounded-2xl p-8 w-full max-w-sm shadow-lg border border-border">
          <h1 className="text-2xl font-serif font-bold text-primary mb-1">Painel Admin</h1>
          <p className="text-sm text-muted-foreground mb-6">Porta Certa Consultoria • Vivaz</p>
          <input
            type="password"
            placeholder="Senha de acesso"
            value={senhaInput}
            onChange={(e) => setSenhaInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
            className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          {erroSenha && <p className="text-xs text-destructive mb-3">Senha incorreta.</p>}
          <button
            onClick={login}
            className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 cursor-pointer"
          >
            Entrar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/40 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-primary">
              Painel Porta Certa
            </h1>
            <p className="text-sm text-muted-foreground">
              Gestão de Leads Qualificados (MCMV / Vivaz) e Depoimentos
            </p>
          </div>

          <div className="flex bg-card p-1 rounded-xl border border-border self-start">
            <button
              onClick={() => setActiveTab("leads")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "leads"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Leads Qualificados ({leads.length})
            </button>
            <button
              onClick={() => setActiveTab("depoimentos")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "depoimentos"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Links de Depoimento
            </button>
          </div>
        </div>

        {activeTab === "leads" ? (
          <div className="space-y-6">
            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card rounded-2xl p-4 border border-border shadow-xs">
                <span className="text-xs text-muted-foreground font-medium">Total de Leads</span>
                <p className="text-2xl font-extrabold text-primary mt-1">{leads.length}</p>
              </div>
              <div className="bg-card rounded-2xl p-4 border border-border shadow-xs">
                <span className="text-xs text-muted-foreground font-medium">Leads Quentes</span>
                <p className="text-2xl font-extrabold text-emerald-600 mt-1">{totalQuentes}</p>
              </div>
              <div className="bg-card rounded-2xl p-4 border border-border shadow-xs">
                <span className="text-xs text-muted-foreground font-medium">Origem Meta Ads</span>
                <p className="text-2xl font-extrabold text-accent mt-1">{totalMetaAds}</p>
              </div>
              <div className="bg-card rounded-2xl p-4 border border-border shadow-xs flex flex-col justify-between">
                <span className="text-xs text-muted-foreground font-medium">Ações rápidas</span>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => carregarLeads(senhaInput)}
                    className="flex-1 text-xs font-semibold py-1.5 px-2.5 rounded-lg bg-secondary hover:bg-muted cursor-pointer"
                  >
                    Atualizar
                  </button>
                  <button
                    onClick={exportarCsv}
                    disabled={leadsFiltrados.length === 0}
                    className="flex-1 text-xs font-semibold py-1.5 px-2.5 rounded-lg bg-primary text-primary-foreground disabled:opacity-50 cursor-pointer"
                  >
                    CSV
                  </button>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-card rounded-2xl p-4 border border-border flex flex-wrap items-center gap-3">
              <select
                value={filtroTemp}
                onChange={(e) => setFiltroTemp(e.target.value)}
                className="px-3 py-2 rounded-lg border border-input bg-background text-sm"
              >
                <option value="todos">Todas as temperaturas</option>
                <option value="Quente">Quente</option>
                <option value="Morno">Morno</option>
                <option value="Inicial">Inicial</option>
              </select>

              <select
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value)}
                className="px-3 py-2 rounded-lg border border-input bg-background text-sm"
              >
                <option value="todos">Todos os status</option>
                {Object.entries(STATUS_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>

              <span className="text-xs text-muted-foreground ml-auto">
                Exibindo {leadsFiltrados.length} de {leads.length} leads
              </span>
            </div>

            {/* Leads list */}
            {loadingLeads ? (
              <div className="bg-card rounded-2xl p-10 text-center text-muted-foreground border border-border">
                Carregando leads qualificados...
              </div>
            ) : leadsFiltrados.length === 0 ? (
              <div className="bg-card rounded-2xl p-10 text-center text-muted-foreground border border-border">
                Nenhum lead encontrado ainda com esses filtros. Assim que os clientes preencherem o
                Simulador MCMV no site, eles aparecerão aqui automaticamente.
              </div>
            ) : (
              <div className="space-y-3">
                {leadsFiltrados.map((lead) => {
                  const tempBadge =
                    lead.temperatura === "Quente"
                      ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                      : lead.temperatura === "Morno"
                      ? "bg-amber-100 text-amber-800 border-amber-200"
                      : "bg-slate-100 text-slate-700 border-slate-200"

                  const waDirect = buildWhatsAppUrl(
                    `Olá ${lead.nome.split(" ")[0]}! Sou Roberto Elias da Porta Certa Consultoria. Recebi sua simulação para o ${lead.empreendimento} (${lead.faixaMcmv}) e já preparei as opções de parcelas para você!`
                  ).replace("5511988649386", `55${lead.telefone.replace(/\D/g, "")}`)

                  return (
                    <div
                      key={lead._id}
                      className="bg-card rounded-2xl p-5 border border-border shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-base text-foreground">{lead.nome}</h3>
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${tempBadge}`}
                          >
                            {lead.temperatura} • {lead.score} pts
                          </span>
                          <span className="text-[11px] font-semibold bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
                            {lead.faixaMcmv} ({lead.enquadramentoProvavel})
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(lead.criadoEm).toLocaleString("pt-BR")}
                          </span>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1 text-xs text-muted-foreground">
                          <p>
                            <strong className="text-foreground">WhatsApp:</strong> {lead.telefone}
                          </p>
                          <p>
                            <strong className="text-foreground">Imóvel:</strong>{" "}
                            {lead.empreendimento} ({lead.regiao})
                          </p>
                          <p>
                            <strong className="text-foreground">Renda:</strong>{" "}
                            {RENDA_LABELS[lead.rendaFamiliar] || lead.rendaFamiliar}
                          </p>
                          <p>
                            <strong className="text-foreground">FGTS:</strong>{" "}
                            {FGTS_LABELS[lead.possuiFgts] || lead.possuiFgts}
                          </p>
                          <p>
                            <strong className="text-foreground">Entrada:</strong>{" "}
                            {ENTRADA_LABELS[lead.valorEntrada] || lead.valorEntrada}
                          </p>
                          <p>
                            <strong className="text-foreground">Prazo:</strong>{" "}
                            {PRAZO_LABELS[lead.prazoCompra] || lead.prazoCompra}
                          </p>
                        </div>

                        {(lead.ctaOrigem || lead.utm?.utm_campaign || lead.origem) && (
                          <p className="text-[11px] text-muted-foreground">
                            {lead.ctaOrigem ? (
                              <>
                                Gancho/CTA: <strong className="text-foreground">{lead.ctaOrigem}</strong> •{" "}
                              </>
                            ) : null}
                            Origem: <strong>{lead.origem}</strong>
                            {lead.utm?.utm_campaign ? ` • Campanha: ${lead.utm.utm_campaign}` : ""}
                            {lead.utm?.utm_content ? ` • Criativo: ${lead.utm.utm_content}` : ""}
                          </p>
                        )}
                      </div>

                      <div className="flex sm:flex-row lg:flex-col gap-2 shrink-0">
                        <select
                          value={lead.status}
                          onChange={(e) => atualizarStatusLead(lead._id, e.target.value)}
                          className="px-3 py-2 rounded-lg border border-input bg-background text-xs font-semibold"
                        >
                          {Object.entries(STATUS_LABELS).map(([k, label]) => (
                            <option key={k} value={k}>
                              {label}
                            </option>
                          ))}
                        </select>

                        <a
                          href={waDirect}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold text-center"
                        >
                          Chamar no WhatsApp
                        </a>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-xl space-y-4">
            <div className="bg-card rounded-2xl p-6 border border-border shadow-xs">
              <h2 className="text-lg font-serif font-bold text-primary mb-1">
                Gerar link de depoimento
              </h2>
              <p className="text-xs text-muted-foreground mb-4">
                Crie uma chave única para enviar ao cliente após o atendimento.
              </p>

              <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                Nome do cliente (opcional)
              </label>
              <input
                type="text"
                placeholder="Ex: João Silva"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && gerarChave()}
                className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-sm mb-3"
              />
              <button
                onClick={gerarChave}
                disabled={carregando}
                className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 cursor-pointer disabled:opacity-50"
              >
                {carregando ? "Gerando..." : "Gerar chave e link"}
              </button>
              {erro && <p className="text-xs text-destructive mt-2">{erro}</p>}
            </div>

            {link && (
              <div className="bg-card rounded-2xl p-5 border border-border shadow-xs">
                <label className="block text-xs text-muted-foreground mb-2">
                  Link gerado — copie e envie ao cliente
                </label>
                <div className="flex items-center gap-2 bg-muted/60 border border-border rounded-xl p-3">
                  <span className="flex-1 break-all text-xs font-mono">{link}</span>
                  <button
                    onClick={() => copiar(link)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-border bg-card hover:bg-muted cursor-pointer shrink-0"
                  >
                    {copiado ? "✓ copiado" : "copiar"}
                  </button>
                </div>
                <p className="text-[11px] text-muted-foreground font-mono mt-2">
                  chave: {chave}
                </p>
              </div>
            )}

            {historico.length > 0 && (
              <div className="bg-card rounded-2xl p-5 border border-border shadow-xs">
                <label className="block text-xs text-muted-foreground mb-2">
                  Chaves geradas nesta sessão
                </label>
                {historico.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-2 border-b border-border/60 last:border-none"
                  >
                    <div>
                      <p className="text-sm font-medium">{h.nome}</p>
                      <p className="text-xs text-muted-foreground font-mono">
                        {h.chave.substring(0, 18)}…
                      </p>
                    </div>
                    <button
                      onClick={() => copiar(h.link)}
                      className="px-3 py-1 text-xs rounded-lg border border-border bg-background hover:bg-muted cursor-pointer"
                    >
                      copiar link
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
