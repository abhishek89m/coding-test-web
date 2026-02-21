import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  LOCALE_COOKIE_NAME,
  parseLocale,
  resolveLocale,
  type Locale,
} from "./lib/i18n";

interface ResolvedRequestLocale {
  locale: Locale;
  shouldPersistCookie: boolean;
}

function resolveRequestLocale(request: NextRequest): ResolvedRequestLocale {
  const queryLocale = parseLocale(request.nextUrl.searchParams.get("lang"));
  const cookieLocale = parseLocale(request.cookies.get(LOCALE_COOKIE_NAME)?.value);

  return {
    locale: resolveLocale({
      queryLocale,
      cookieLocale,
      acceptLanguageHeader: request.headers.get("accept-language"),
    }),
    shouldPersistCookie: Boolean(queryLocale || cookieLocale),
  };
}

function withLocaleHeader(request: NextRequest, locale: Locale) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", locale);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export function middleware(request: NextRequest) {
  const { locale, shouldPersistCookie } = resolveRequestLocale(request);
  const response = withLocaleHeader(request, locale);

  if (shouldPersistCookie) {
    response.cookies.set(LOCALE_COOKIE_NAME, locale, {
      httpOnly: false,
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
