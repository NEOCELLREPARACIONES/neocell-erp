import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { extractTokenFromCookieHeader } from "./lib/auth"
import { getUserFromSessionToken } from "./lib/serverAuth"

const PUBLIC_PATHS = ["/signin", "/signup", "/api/auth", "/api/health", "/favicon.ico"]

function isPublicPath(pathname: string) {
  return (
    PUBLIC_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`)) ||
    pathname.startsWith("/_next") ||
    pathname.includes(".")
  )
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  if (isPublicPath(pathname)) {
    return NextResponse.next()
  }

  const token = extractTokenFromCookieHeader(request.headers.get("cookie"))
  const user = await getUserFromSessionToken(token)

  if (!user) {
    const url = request.nextUrl.clone()
    url.pathname = "/signin"
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/:path*"],
}
