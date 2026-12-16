/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Ancien nom du produit : l'ancien lien continue de fonctionner.
      { source: "/projects/koraflow", destination: "/projects/alymero", permanent: true },
      { source: "/en/projects/koraflow", destination: "/en/projects/alymero", permanent: true },
      { source: "/fr/projects/koraflow", destination: "/projects/alymero", permanent: true },
      { source: "/fr", destination: "/", permanent: true },
      { source: "/fr/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    // Keep existing public French URLs (including the portfolio QR code).
    // Leave /en, API routes, static files and unknown URLs untouched.
    const frenchPages = ["/", "/about", "/contact", "/experience", "/projects/:slug*", "/services/:slug*", "/skills"];
    return frenchPages.map((source) => ({
      source,
      destination: source === "/" ? "/fr" : `/fr${source}`,
    }));
  },
};

export default nextConfig;
