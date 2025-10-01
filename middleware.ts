import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { jwtVerify } from "jose"
import { cookies } from "next/headers"

// Same secret as in your routes
const JWT_SECRET = process.env.JWT_SECRET || "supersecret"

async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(JWT_SECRET)
    )
    return payload
  } catch (err) {
    console.error("JWT verification failed:", err)
    return null
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Public routes (don’t need auth)
  if (pathname.startsWith("/auth")) {
    return NextResponse.next()
  }

  // Check token in cookies
  const token = (await cookies()).get("token")?.value
  if (!token) {
    // Redirect if unauthenticated
    return NextResponse.redirect(new URL("/auth", req.url))
  }

  // Verify JWT
  const valid = await verifyToken(token)
  if (!valid) {
    return NextResponse.redirect(new URL("/auth", req.url))
  }

  return NextResponse.next()
}

// Define which routes this middleware should run on
export const config = {
  matcher: ["/"], // Add protected paths here
}
