// Servidor local do ARA 284 (somente 127.0.0.1).
import { createServer, type Server } from "node:http";
import { analisarDemo } from "./demo.ts";
import { analisar, type Entrada } from "./nucleo.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA = 2840;

function json(res: import("node:http").ServerResponse, codigo: number, valor: unknown): void {
  const corpo = JSON.stringify(valor);
  res.writeHead(codigo, { "Content-Type": "application/json; charset=utf-8" });
  res.end(corpo);
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const caminho = (req.url ?? "/").split("?")[0];
    if (req.method === "GET" && caminho === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (req.method === "GET" && caminho === "/api/health") {
      json(res, 200, { ok: true, agente: "ara284", porta: PORTA });
    } else if (req.method === "GET" && caminho === "/api/demo") {
      json(res, 200, analisarDemo());
    } else if (req.method === "POST" && caminho === "/api/acompanhar") {
      let corpo = "";
      req.on("data", (pedaco) => {
        corpo += pedaco;
        if (corpo.length > 1_000_000) req.destroy();
      });
      req.on("end", () => {
        try {
          const entrada = JSON.parse(corpo || "{}") as Entrada;
          json(res, 200, analisar(entrada));
        } catch (e) {
          json(res, 400, { erro: e instanceof Error ? e.message : String(e) });
        }
      });
    } else {
      json(res, 404, { erro: "rota não encontrada" });
    }
  });
}

export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 284 · Bem-Estar Coletivo em http://127.0.0.1:${PORTA} (Ctrl+C para sair)`);
  });
}
