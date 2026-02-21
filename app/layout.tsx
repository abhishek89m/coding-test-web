import "./globals.css";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { resolveLocale } from "../lib/i18n";

export const metadata: Metadata = {
  title: "Quartr",
  description: "A curated list of trending public companies.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const requestHeaders = await headers();
  const locale = resolveLocale({
    headerLocale: requestHeaders.get("x-locale") ?? undefined,
    acceptLanguageHeader: requestHeaders.get("accept-language"),
  });

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
