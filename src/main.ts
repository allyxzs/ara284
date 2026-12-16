// CLI do ARA 284 — Bem-Estar Coletivo.
import { readFileSync, writeFileSync } from "node:fs";
import { analisarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { analisar, relatorio, VERSAO, type Entrada } from "./nucleo.ts";
import { servir } from "./servidor.ts";

const AJUDA = `ARA 284 · Bem-Estar Coletivo — hábitos saudáveis praticados em grupo

Uso:
  ara284 demo                        grupo fictício determinístico (offline)
  ara284 acompanhar <arquivo.json>   acompanha desafios do arquivo
  ara284 grafico [saida.svg]         anéis de adesão (padrão: stdout)
  ara284 serve                       página local em http://127.0.0.1:2840
  ara284 --version                   versão
`;

function main(): number {
  const [comando, ...resto] = process.argv.slice(2);
  try {
    switch (comando) {
      case undefined:
      case "-h":
      case "--help":
      case "ajuda":
        console.log(AJUDA);
        return 0;
      case "--version":
        console.log(`ara284 ${VERSAO}`);
        return 0;
      case "demo":
        process.stdout.write(relatorio(analisarDemo()));
        return 0;
      case "acompanhar": {
        if (!resto[0]) throw new Error("uso: ara284 acompanhar <arquivo.json>");
        const entrada = JSON.parse(readFileSync(resto[0], "utf-8")) as Entrada;
        process.stdout.write(relatorio(analisar(entrada)));
        return 0;
      }
      case "grafico": {
        const svg = graficoSVG(analisarDemo());
        if (resto[0]) {
          writeFileSync(resto[0], svg);
          console.log(`gráfico salvo em ${resto[0]}`);
        } else {
          process.stdout.write(svg);
        }
        return 0;
      }
      case "serve":
        servir();
        return 0;
      default:
        console.error(`comando desconhecido: ${comando}\n${AJUDA}`);
        return 2;
    }
  } catch (e) {
    console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

process.exitCode = main();
