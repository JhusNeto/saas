import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

const publicRoutes = ["/", "/pricing", "/login", "/signup"];
const authRoutes = ["/login", "/signup"];

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const pathname = nextUrl.pathname;

  const isPublic =
    publicRoutes.includes(pathname) ||
    pathname.startsWith("/api/auth");
  const isAuthRoute = authRoutes.includes(pathname);
  const isOnboarding = pathname.startsWith("/onboarding");
  const isDashboard =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/mapa-lucro") ||
    pathname.startsWith("/insights") ||
    pathname.startsWith("/simulador") ||
    pathname.startsWith("/configuracoes") ||
    pathname.startsWith("/perfil") ||
    pathname.startsWith("/billing");

  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  if (!isLoggedIn && (isDashboard || isOnboarding)) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  if (isLoggedIn && pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  if (!isPublic && !isLoggedIn && !pathname.startsWith("/api")) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
