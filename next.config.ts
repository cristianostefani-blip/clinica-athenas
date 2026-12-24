import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            // HSTS: força HTTPS por 2 anos, incluindo subdomínios
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            // Proteção contra clonagem / Clickjacking (navegadores antigos)
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            // Proteção moderna contra clonagem via iframe
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none';",
          },
          {
            // Impede o navegador de "adivinhar" tipos de arquivo (MIME sniffing)
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            // Controla quais dados de origem são enviados ao clicar em links externos
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;