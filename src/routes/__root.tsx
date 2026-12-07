import { Outlet, createRootRouteWithContext, HeadContent, Scripts } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { AuthProvider } from "@/lib/auth";
import { AlertTriangle, RefreshCw } from "lucide-react";

import appCss from "../styles.css?url";

interface RouterCtx {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterCtx>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Loopr - A Focused CRM That Thinks With You for Solo Founders" },
      {
        name: "description",
        content:
          "Loopr is a lightweight CRM for solo founders running high-touch outbound. Track deals in Sheet and Kanban views, get a daily AI brief, and skip the bloat.",
      },
      // OG
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://loopr-io.vercel.app" },
      {
        property: "og:title",
        content: "Loopr - A Focused CRM That Thinks With You for Solo Founders",
      },
      {
        property: "og:description",
        content:
          "A lightweight, AI-assisted pipeline tracker with Sheet, Kanban, and daily AI briefings for high-touch outbound.",
      },
      { property: "og:image", content: "https://loopr-io.vercel.app/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Loopr CRM for solo founders" },
      { property: "og:logo", content: "https://loopr-io.vercel.app/Loopr.png" },
      { property: "og:site_name", content: "Loopr" },
      { property: "og:locale", content: "en_US" },
      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@m_tanveerabbas" },
      {
        name: "twitter:title",
        content: "Loopr - A Focused CRM That Thinks With You for Solo Founders",
      },
      {
        name: "twitter:description",
        content:
          "A lightweight, AI-assisted pipeline tracker with Sheet, Kanban, and daily AI briefings for high-touch outbound.",
      },
      { name: "twitter:image", content: "https://loopr-io.vercel.app/og-image.png" },
      { name: "twitter:image:alt", content: "Loopr CRM for solo founders" },
      // Misc
      { name: "theme-color", content: "#ffe14d" },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", href: "/Loopr.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/icon-192.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "canonical", href: "https://loopr-io.vercel.app" },
    ],
  }),
  errorComponent: ErrorBoundary,
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
});

function ErrorBoundary({ error }: { error: unknown }) {
  const err = error instanceof Error ? error : null;
  const isAuthError = err?.message?.includes("Unauthorized") || err?.message?.includes("auth");

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="brutal-card p-10 text-center max-w-md">
        <div className="mx-auto w-16 h-16 rounded-full bg-[var(--destructive)] border-[3px] border-black flex items-center justify-center mb-4">
          <AlertTriangle className="h-8 w-8 text-white" strokeWidth={3} />
        </div>
        <h1 className="text-2xl font-extrabold text-foreground">
          {isAuthError ? "Session Expired" : "Something went wrong"}
        </h1>
        <p className="mt-2 text-foreground/70 text-sm">
          {isAuthError
            ? "Your session has expired. Please sign in again."
            : (err?.message ?? "An unexpected error occurred. Please try again.")}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="brutal-btn inline-flex items-center gap-2 mt-6 px-5 py-2.5 text-sm"
        >
          <RefreshCw className="h-4 w-4" />
          Reload
        </button>
        {isAuthError && (
          <a href="/auth" className="block mt-4 text-sm font-bold underline">
            Go to sign in
          </a>
        )}
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="brutal-card p-10 text-center max-w-md">
        <div className="text-7xl font-extrabold text-foreground">404</div>
        <p className="mt-2 text-foreground/70">This page didn’t make the pipeline.</p>
        <a href="/" className="brutal-btn inline-block mt-6 px-5 py-2.5 text-sm">
          Go home
        </a>
      </div>
    </div>
  );
}

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="overflow-x-clip">
      <head>
        <HeadContent />
      </head>
      <body className="overflow-x-clip">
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
      <AuthProvider>
        <Outlet />
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </QueryClientProvider>
  );
}
