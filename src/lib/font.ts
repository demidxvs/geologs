import localFont from "next/font/local";

export const geist = localFont({
  src: [{ path: "../../public/fonts/geist-latin-ext.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-geist",
  display: "swap",
});
