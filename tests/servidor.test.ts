import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { criarServidor } from "../src/servidor.ts";
import { dadosDemo } from "../src/demo.ts";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${(servidor.address() as AddressInfo).port}`;
});

after(() => servidor.close());

test("health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara284", porta: 2840 });
});

test("página e demo", async () => {
  const pagina = await (await fetch(`${base}/`)).text();
  assert.match(pagina, /Bem-Estar/);
  const demo = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(demo.resumo.participantes, 11);
  assert.match(demo.ressalva, /192/);
});

test("POST acompanhar", async () => {
  const r = await fetch(`${base}/api/acompanhar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dadosDemo()),
  });
  assert.equal(r.status, 200);
  const a = await r.json();
  assert.equal(a.resumo.adesao_media_pct, 72.4);
});

test("POST inválido devolve 400", async () => {
  const r = await fetch(`${base}/api/acompanhar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ desafios: [{ nome: "X", meta_dias: 0 }] }),
  });
  assert.equal(r.status, 400);
});
