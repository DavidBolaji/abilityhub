import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const userId = searchParams.get("userId")

  if (!userId) return NextResponse.json({}, { status: 400 })

  const plan = await prisma.businessPlan.findFirst({ where: { userId } })
  return NextResponse.json(plan || {})
}

export async function POST(req: Request) {
  const body = await req.json()
  const { userId, formData, financialData } = body

  if (!userId) return NextResponse.json({ error: "User required" }, { status: 400 })

  const plan = await prisma.businessPlan.upsert({
    //@ts-ignore
    where: { userId },
    update: { formData, financialData },
    create: { userId, formData, financialData },
  })

  return NextResponse.json(plan)
}
