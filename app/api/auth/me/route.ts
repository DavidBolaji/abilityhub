import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import jwt from "jsonwebtoken"
import { cookies } from "next/headers"

const JWT_SECRET = process.env.JWT_SECRET || "supersecret"

export async function GET() {
  try {
    // Get the cookie
    const token = cookies().get("token")?.value

    if (!token) {
      return NextResponse.json({ error: "No token" }, { status: 401 })
    }

    // Verify
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true },
    })

    if (!user) {
      return NextResponse.json({ error: "Invalid user" }, { status: 401 })
    }

    return NextResponse.json({ user: { userId: user.id, email: user.email } })
  } catch (err) {
    console.error("Auth check failed:", err)
    return NextResponse.json({ error: "Invalid or expired token" }, { status: 401 })
  }
}
