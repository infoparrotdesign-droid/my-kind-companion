import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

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

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Parrot — Design Gráfico e Soluções Criativas" },
      { name: "description", content: "Parrot — Design Gráfico, impressão, personalização e soluções criativas para empresas, empreendedores e eventos em Vilankulo, Inhambane e Moçambique." },
      { name: "author", content: "Parrot" },
      { property: "og:title", content: "Parrot — Design Gráfico e Soluções Criativas" },
      { property: "og:description", content: "Design gráfico, impressão, personalização e soluções criativas para marcas e negócios." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_MZ" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#1a2d44" },
    ],
    links: [
      { rel: "canonical", href: "https://parrotdesigngrafico.lovable.app/" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": "https://parrotdesigngrafico.lovable.app/#business",
        name: "Parrot",
        url: "https://parrotdesigngrafico.lovable.app/",
        description: "Design gráfico, branding, impressão, personalização e comunicação visual para empresas, empreendedores e eventos em Vilankulo, Inhambane, Moçambique.",
        email: "info.parrotdesign@gmail.com",
        telephone: "+258875492563",
        contactPoint: [
          { "@type": "ContactPoint", telephone: "+258875492563", contactType: "WhatsApp", availableLanguage: ["Portuguese"] },
          { "@type": "ContactPoint", telephone: "+258845275210", contactType: "customer service", availableLanguage: ["Portuguese"] }
        ],
        address: { "@type": "PostalAddress", addressLocality: "Vilankulo", addressRegion: "Inhambane", addressCountry: "MZ" },
        areaServed: [
          { "@type": "City", name: "Vilankulo" },
          { "@type": "AdministrativeArea", name: "Província de Inhambane" },
          { "@type": "Country", name: "Moçambique" }
        ],
        sameAs: ["https://wa.me/message/GP7AS33LKICVO1"],
        knowsAbout: ["Design gráfico", "Branding", "Identidade visual", "Impressão", "Personalização de camisetas", "Comunicação visual", "Placas e sinalização"]
      })
    }],
    links: [
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&display=swap" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-MZ">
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
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}

/* Lovable sync: SEO, admin notifications and printable order sheet are intentionally kept in the active build. */
