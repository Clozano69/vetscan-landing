import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Tamaños intermedios para que el logo no se sirva a 640 px cuando se muestra a ~260 px.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// withBotId añade las reglas de proxy que BotID necesita (no cambia nada más).
export default withBotId(nextConfig);
