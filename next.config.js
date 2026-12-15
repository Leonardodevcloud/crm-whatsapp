/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permitir imagens do Supabase Storage se necessário
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
  // Headers de segurança
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Permite iframe do Tutts (remover X-Frame-Options: DENY)
          { key: 'X-Frame-Options', value: 'ALLOWALL' },
          // DOMINIO_CENTRAL_TUTTS_V1: a Central mudou para central.tutts.com.br. Os
          // enderecos antigos continuam liberados (app instalado / links antigos).
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self' https://central.tutts.com.br https://www.centraltutts.online https://centraltutts.online https://tutts-frontend.vercel.app http://localhost:*" },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
