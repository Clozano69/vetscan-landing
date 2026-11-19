import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { brand, trustItems, valueProposition } from "@/data/vetscan-data";

/**
 * Imagen para compartir (WhatsApp, Facebook, X, LinkedIn…), generada en el build con la
 * tipografía de marca. No depende del dominio. Cuando haya fotografía real, reemplazar el
 * medallón por la foto.
 */
export const alt = "Vetscan: veterinario y ecografía a domicilio en Bogotá y la Sabana";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori (el motor de ImageResponse) no lee variables CSS: estos hex son los de src/tokens/theme.css.
const C = {
  ink: "#0b1633", // --color-ink
  muted: "#4a5470", // --color-ink-muted
  action: "#6c33b8", // --color-action
  actionSoft: "#f5f0fc", // --color-action-soft
  actionLine: "#d6c3f2", // --color-action-line
  pearl: "#f6f4fa", // --color-pearl
  line: "#e3dfee", // --color-line
  white: "#ffffff", // --color-canvas
};

/**
 * Lee fuentes y logo del disco. Va en una función con `use cache` para que el resultado se
 * incluya en la generación estática (con Cache Components, leer archivos sin caché haría
 * la ruta dinámica). Devuelve base64 porque el valor cacheado debe ser serializable.
 */
async function loadAssets() {
  "use cache";
  // Rutas LITERALES (no variables): así el empaquetador sabe exactamente qué archivos incluir.
  const [bold, extraBold, logo] = await Promise.all([
    readFile(path.join(process.cwd(), "src/assets/fonts/plus-jakarta-sans-700.woff")),
    readFile(path.join(process.cwd(), "src/assets/fonts/plus-jakarta-sans-800.woff")),
    readFile(path.join(process.cwd(), "src/assets/og-logo.png")),
  ]);
  return {
    bold: bold.toString("base64"),
    extraBold: extraBold.toString("base64"),
    logo: logo.toString("base64"),
  };
}

export default async function OpengraphImage() {
  const assets = await loadAssets();
  const bold = Buffer.from(assets.bold, "base64");
  const extraBold = Buffer.from(assets.extraBold, "base64");
  const logoSrc = `data:image/png;base64,${assets.logo}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: `linear-gradient(135deg, ${C.actionSoft} 0%, ${C.white} 55%, ${C.pearl} 100%)`,
          fontFamily: "Plus Jakarta Sans",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 30, width: 650 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "10px 24px",
              borderRadius: 999,
              border: `2px solid ${C.actionLine}`,
              background: C.actionSoft,
              color: C.action,
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {valueProposition.eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              color: C.ink,
              fontSize: 70,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            Ecografía y cuidado veterinario, en tu casa
          </div>
          <div style={{ display: "flex", color: C.muted, fontSize: 28, fontWeight: 700 }}>
            {trustItems.map((t) => t.title).join("  ·  ")}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 430,
            height: 430,
            borderRadius: 64,
            background: C.white,
            border: `2px solid ${C.line}`,
            boxShadow: "0 30px 60px -20px rgba(11, 22, 51, 0.28)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={370} height={370} alt={brand.logo.alt} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plus Jakarta Sans", data: bold, weight: 700, style: "normal" },
        { name: "Plus Jakarta Sans", data: extraBold, weight: 800, style: "normal" },
      ],
    },
  );
}
