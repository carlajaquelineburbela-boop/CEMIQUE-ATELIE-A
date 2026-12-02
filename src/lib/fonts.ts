import localFont from "next/font/local";

/**
 * Família única do CEMIQUE: Poppins.
 * Arquivos WOFF licenciados (SIL OFL) fornecidos pela marca.
 * Arquivos oficiais disponíveis; a interface carrega 400 (texto), 500 (navegação
 * e botões), 600 (subtítulos) e 700 (títulos), evitando pesos não utilizados.
 */
export const fontSans = localFont({
  src: [
    { path: "../assets/fonts/poppins/poppins-400-regular.woff", weight: "400", style: "normal" },
    { path: "../assets/fonts/poppins/poppins-500-medium.woff", weight: "500", style: "normal" },
    { path: "../assets/fonts/poppins/poppins-600-semibold.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/poppins/poppins-700-bold.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

export const fontVariables = fontSans.variable;
