import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtDecode } from "jwt-decode";

const PUBLIC_ROUTES = [
  "/",
  "/verify-me",
  "/forget-password",
  "/reset-password",
];
// const COMMON_ROUTES = [
//   "/first-login",
//   "/show-files",
//   "/sms-send",
//   // "/enroll-course",
//   // "/student-enroll-course",
//   "/update-expense/:id",
// ];
const COMMON_ROUTES = [
  /^\/first-login$/,
  /^\/show-files$/,
  /^\/sms-send$/,
  /^\/update-expense(?:\/.*)?$/i,
];
const ROLE_ROUTES = {
  SUPERADMIN: [/^\/superAdmin(?:\/.*)?$/i],
  ADMIN: [/^\/admin(?:\/.*)?$/i],
};

const AUTH_COOKIE_KEY = "refreshToken";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_KEY)?.value;

  if (!token) {
    if (PUBLIC_ROUTES.includes(pathname)) {
      return NextResponse.next();
    } else {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  let payload;
  try {
    payload = jwtDecode(token);
  } catch {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const role = (payload?.role || "").toUpperCase();
  const allowedPatterns = ROLE_ROUTES[role];
  const defaultPath =
    role === "SUPERADMIN" ? "/superAdmin" : role === "ADMIN" ? "/admin" : "/";

  if (pathname === "/") {
    return NextResponse.redirect(new URL(defaultPath, request.url));
  }

  // common route allow
  // if (COMMON_ROUTES.includes(pathname)) {
  //   return NextResponse.next();
  // }
  if (COMMON_ROUTES.some((pattern) => pattern.test(pathname))) {
    return NextResponse.next();
  }

  if (allowedPatterns?.some((pattern) => pattern.test(pathname))) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL(defaultPath, request.url));
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|images|fonts|api).*)"],
};
