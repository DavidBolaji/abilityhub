import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function POST() {
  cookies().set({
    name: "token",
    value: "",
    path: "/",
    maxAge: 0, // expire immediately
  })

  return NextResponse.json({ message: "Logged out" })
}
