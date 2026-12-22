import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { qualificarLeadMcmv } from "@/lib/vivaz-data"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const nome = String(body.nome || "").trim()
    const telefone = String(body.telefone || "").trim()
    const empreendimento = String(body.empreendimento || "Quero recomendação").trim()
    const regiao = String(body.regiao || "Não informada").trim()
    const rendaFamiliar = String(body.rendaFamiliar || "").trim()
    const possuiFgts = String(body.possuiFgts || "nao-sei").trim()
    const valorEntrada = String(body.valorEntrada || "sem-entrada").trim()
    const regimeTrabalho = String(body.regimeTrabalho || "clt").trim()
    const primeiroImovel = String(body.primeiroImovel || "sim").trim()
    const prazoCompra = String(body.prazoCompra || "3-meses").trim()
    const melhorHorario = String(body.melhorHorario || "Qualquer horário").trim()
    const ctaOrigem = String(body.ctaOrigem || "Simulador Direto").trim()
    const utm = body.utm && typeof body.utm === "object" ? body.utm : {}

    if (!nome || !telefone) {
      return NextResponse.json(
        { erro: "Nome e telefone/WhatsApp são obrigatórios." },
        { status: 400 }
      )
    }

    const qualificacao = qualificarLeadMcmv({
      empreendimento,
      regiao,
      rendaFamiliar,
      possuiFgts,
      valorEntrada,
      regimeTrabalho,
      primeiroImovel,
      prazoCompra,
    })

    const leadDoc = {
      nome,
      telefone,
      empreendimento,
      regiao,
      rendaFamiliar,
      possuiFgts,
      valorEntrada,
      regimeTrabalho,
      primeiroImovel,
      prazoCompra,
      melhorHorario,
      ctaOrigem,
      faixaMcmv: qualificacao.faixaMcmv,
      enquadramentoProvavel: qualificacao.enquadramentoProvavel,
      score: qualificacao.score,
      temperatura: qualificacao.temperatura,
      status: "novo",
      origem: utm.utm_source || (utm.fbclid ? "meta_ads" : "direto"),
      utm: {
        utm_source: utm.utm_source || null,
        utm_medium: utm.utm_medium || null,
        utm_campaign: utm.utm_campaign || null,
        utm_content: utm.utm_content || null,
        utm_term: utm.utm_term || null,
        fbclid: utm.fbclid || null,
        landing_url: utm.landing_url || null,
      },
      criadoEm: new Date(),
    }

    let savedToDb = false
    let insertedId: string | null = null

    if (process.env.MONGODB_URI) {
      try {
        const db = await connectDB()
        const result = await db.collection("leads_vivaz").insertOne(leadDoc)
        savedToDb = true
        insertedId = String(result.insertedId)
      } catch (dbErr) {
        console.error("Erro ao salvar lead no MongoDB:", dbErr)
      }
    } else {
      console.warn("MONGODB_URI não configurada; lead não persistido localmente.")
    }

    return NextResponse.json(
      {
        ok: true,
        savedToDb,
        id: insertedId,
        qualificacao,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Erro ao processar lead:", error)
    return NextResponse.json(
      { erro: "Erro interno ao registrar sua simulação." },
      { status: 500 }
    )
  }
}
