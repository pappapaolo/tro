import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    // Every width/format/expiry is a billed transformation. Keep few widths and
    // cache each result for 31 days (event images don't change in place).
    deviceSizes: [640, 1080, 1920],
    imageSizes: [96, 256],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "**.teatroallascala.org" },
      { protocol: "https", hostname: "**.piccoloteatro.org" },
      { protocol: "https", hostname: "**.teatrofrancoparenti.it" },
      { protocol: "https", hostname: "teatrofrancoparenti.it" },
      { protocol: "https", hostname: "**.teatroarcimboldi.it" },
      { protocol: "https", hostname: "**.elfo.org" },
      { protocol: "https", hostname: "**.teatromanzoni.it" },
      { protocol: "https", hostname: "**.ipomeriggi.it" },
      { protocol: "https", hostname: "**.teatrocarcano.com" },
      { protocol: "https", hostname: "**.teatrooutoff.it" },
      { protocol: "https", hostname: "**.teatrofilodrammatici.eu" },
      { protocol: "https", hostname: "**.teatronazionale.it" },
      { protocol: "https", hostname: "**.dalverme.org" },
      { protocol: "https", hostname: "**.auditorium.com" },
      { protocol: "https", hostname: "**.operaroma.it" },
      { protocol: "https", hostname: "**.teatrodiroma.net" },
      { protocol: "https", hostname: "**.exactdn.com" },
      { protocol: "https", hostname: "teatrocarcano.com" },
      { protocol: "https", hostname: "teatrofilodrammatici.eu" },
    ],
  },
};

export default nextConfig;
