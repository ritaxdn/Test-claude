import type { NextConfig } from "next";

// Content Security Policy : le navigateur n'exécute que les scripts du site, de Google Analytics, de Microsoft Clarity et de Vercel.
// (Next.js injecte des scripts en ligne : 'unsafe-inline' reste nécessaire sans nonce.)
const csp = [
  "default-src 'self'",
  // cdn.jsdelivr.net + cdnjs : bibliothèques chargées par le CRM (/crm), dont Supabase JS.
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://va.vercel-scripts.com https://*.clarity.ms https://cdn.jsdelivr.net https://cdnjs.cloudflare.com https://connect.facebook.net",
  // *.supabase.co : API (REST) et temps réel (WebSocket) du CRM.
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://vitals.vercel-insights.com https://*.clarity.ms https://*.supabase.co wss://*.supabase.co https://www.facebook.com https://connect.facebook.net",
  "img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com https://www.facebook.com",
  // fonts.googleapis.com (feuille de style) + fonts.gstatic.com (fichiers de police) : polices Google du site et du CRM.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "media-src 'self'",
  "frame-src https://www.youtube-nocookie.com https://www.instagram.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

// En-têtes de sécurité appliqués à toutes les pages (HTTPS forcé via HSTS, anti-clickjacking, etc.).
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // En développement, Next.js a besoin d'eval : la CSP n'est appliquée qu'en production.
  ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: csp }] : []),
];

const nextConfig: NextConfig = {
  // Barre finale gérée dans src/proxy.ts, en même temps que les anciennes adresses : un seul saut de redirection.
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // CRM interne (page statique dans public/crm) accessible à l'adresse /crm.
  async rewrites() {
    return [{ source: "/crm", destination: "/crm/index.html" }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Vidéos et images : mises en cache longtemps par le navigateur.
      { source: "/videos/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/images/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
      // Guide PDF : hors de l'index Google, pour que la recherche mène à la page /guide (formulaire) et non au fichier brut.
      { source: "/guide/:file*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      // CRM : toujours la dernière version (pas de cache navigateur sur la page et ses scripts).
      { source: "/crm/:path*", headers: [{ key: "Cache-Control", value: "no-cache, must-revalidate" }] },
      { source: "/crm", headers: [{ key: "Cache-Control", value: "no-cache, must-revalidate" }] },
    ];
  },
};

export default nextConfig;
