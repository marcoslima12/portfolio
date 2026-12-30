import type { AppProps } from "next/app";
import { Archivo } from "next/font/google";
import "@/styles/globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={archivo.className}>
      <Component {...pageProps} />
    </div>
  );
}
