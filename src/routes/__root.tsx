import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { getLocale } from "@/lib/i18n";

import appCss from "../styles.css?url";
import logoPngUrl from "@/assets/logo.png?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Time Converter" },
      { name: "description", content: "Realtime timezone converter for global teams." },
      { name: "author", content: "Time Converter" },
      { name: "application-name", content: "Time Converter" },
      { name: "theme-color", content: "#0F766E" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "Time Converter" },
      { property: "og:title", content: "Time Converter" },
      { property: "og:description", content: "Realtime timezone converter for global teams." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: logoPngUrl },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@worldtimebuddy" },
      { name: "twitter:image", content: logoPngUrl },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/png",
        href: logoPngUrl,
      },
      {
        rel: "apple-touch-icon",
        href: logoPngUrl,
      },
      {
        rel: "manifest",
        href: "/site.webmanifest",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const locationSearch = useRouterState({ select: (state) => state.location.search });
  const langFromLocation =
    typeof locationSearch === "string"
      ? new URLSearchParams(locationSearch).get("lang") ?? undefined
      : typeof locationSearch === "object" &&
          locationSearch !== null &&
          "lang" in locationSearch &&
          typeof (locationSearch as { lang?: unknown }).lang === "string"
        ? ((locationSearch as { lang?: string }).lang ?? undefined)
        : undefined;
  const locale = getLocale(langFromLocation);

  return (
    <html lang={locale}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
