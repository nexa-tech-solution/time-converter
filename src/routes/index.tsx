import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { Header } from "@/components/common/Header";
import { TimeConverter } from "@/components/time/TimeConverter";
import {
  SUPPORTED_LOCALES,
  getLocale,
  getMessages,
  getStoredLocale,
  isLocale,
  persistLocale,
  type Locale,
} from "@/lib/i18n";

const searchSchema = z.object({
  lang: z.string().optional(),
});

export const Route = createFileRoute("/")({
  validateSearch: (search) => searchSchema.parse(search ?? {}),
  component: Index,
  head: ({ search }) => {
    const locale = getLocale(search?.lang);
    const messages = getMessages(locale);
    const canonical = locale === "en" ? "/" : `/?lang=${locale}`;
    const alternateOgLocales = SUPPORTED_LOCALES.filter((code) => code !== locale).map((code) => ({
      property: "og:locale:alternate" as const,
      content: getMessages(code).seo.ogLocale,
    }));
    const alternateLinks = SUPPORTED_LOCALES.map((code) => ({
      rel: "alternate" as const,
      hrefLang: code,
      href: code === "en" ? "/" : `/?lang=${code}`,
    }));

    return {
      meta: [
        { title: messages.seo.title },
        {
          name: "description",
          content: messages.seo.description,
        },
        { name: "language", content: messages.header.languageNames[locale] },
        { property: "og:title", content: messages.seo.title },
        { property: "og:description", content: messages.seo.description },
        { property: "og:locale", content: messages.seo.ogLocale },
        ...alternateOgLocales,
        { name: "twitter:title", content: messages.seo.title },
        { name: "twitter:description", content: messages.seo.description },
      ],
      links: [
        { rel: "canonical", href: canonical },
        ...alternateLinks,
        { rel: "alternate", hrefLang: "x-default", href: "/" },
      ],
    };
  },
});

function Index() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const locale = getLocale(search.lang);
  const messages = getMessages(locale);

  useEffect(() => {
    if (search.lang) {
      if (!isLocale(search.lang)) {
        navigate({
          search: (prev) => ({ ...prev, lang: undefined }),
          replace: true,
        });
        return;
      }
      persistLocale(locale);
      return;
    }

    const stored = getStoredLocale();
    if (!stored || stored === locale) return;

    navigate({
      search: (prev) => ({
        ...prev,
        lang: stored === "en" ? undefined : stored,
      }),
      replace: true,
    });
  }, [locale, navigate, search.lang]);

  const onLocaleChange = (next: Locale) => {
    persistLocale(next);
    navigate({
      search: (prev) => ({
        ...prev,
        lang: next === "en" ? undefined : next,
      }),
      replace: true,
    });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-transparent text-foreground">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-10">
        <Header locale={locale} onLocaleChange={onLocaleChange} t={messages.header} />
        <main className="py-6 md:py-10">
          <TimeConverter locale={locale} t={messages} />
        </main>
      </div>
    </div>
  );
}
