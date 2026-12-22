import { NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { connectDB } from "@/lib/mongodb"

export const dynamic = "force-dynamic"

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "adv220565"

function isAuthorized(request: Request): boolean {
  const pass = request.headers.get("x-admin-password")
  return pass === ADMIN_PASS
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ erro: "Não autorizado." }, { status: 401 })
  }

  try {
    if (!process.env.MONGODB_URI) {
      return NextResponse.json({ leads: [], dbConfigured: false })
    }

    const db = await connectDB()
    const leads = await db
      .collection("leads_vivaz")
      .find({})
      .sort({ criadoEm: -1 })
      .limit(300)
      .toArray()

    return NextResponse.json({
      leads: leads.map((l: any) => ({
        ...l,
        _id: String(l._id),
      })),
      dbConfigured: true,
    })
  } catch (error) {
    console.error("Erro ao listar leads:", error)
    return NextResponse.json({ erro: "Erro ao carregar leads." }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ erro: "Não autorizado." }, { status: 401 })
  }

  try {
    const { id, status } = await request.json()
    const allowed = ["novo", "em_atendimento", "agendado", "fechado", "descartado"]

    if (!id || !allowed.includes(status)) {
      return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 })
    }

    const db = await connectDB()
    await db
      .collection("leads_vivaz")
      .updateOne(
        { _id: new ObjectId(id) },
        { $set: { status, atualizadoEm: new Date() } }
      )

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Erro ao atualizar status do lead:", error)
    return NextResponse.json({ erro: "Erro ao atualizar lead." }, { status: 500 })
  }
}
