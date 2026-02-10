import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import { ParticlesBackground } from "@/components/particles-background";
import { localeDirection, routing } from "@/i18n";
import type { Locale } from "@/i18n";
import "../globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages();
  const metadata = messages.metadata as {
    title: string;
    description: string;
  };

  return {
    title: metadata?.title || "ANARA - Your AI Study Companion",
    description:
      metadata?.description ||
      "An AI-powered whiteboard designed for Arabic-speaking students",
    keywords: [
      "AI",
      "study",
      "Arabic",
      "whiteboard",
      "education",
      "learning",
      "ANARA",
    ],
    authors: [{ name: "ANARA Team" }],
    openGraph: {
      title: metadata?.title || "ANARA",
      description:
        metadata?.description ||
        "An AI-powered whiteboard designed for Arabic-speaking students",
      locale: locale,
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate locale
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Get messages for the current locale
  const messages = await getMessages();
  const direction = localeDirection[locale as Locale];

  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      <body className={`${cairo.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <NextIntlClientProvider messages={messages}>
            <ParticlesBackground />
            <div className="content-layer">{children}</div>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
