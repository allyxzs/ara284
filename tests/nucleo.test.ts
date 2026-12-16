import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, mascarar, relatorio } from "../src/nucleo.ts";
import { analisarDemo, dadosDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo: resumo, anéis e ranking", () => {
  const a = analisarDemo();
  assert.deepEqual(a.resumo, {
    desafios: 3, participantes: 11, adesao_media_pct: 72.4,
    concluintes: 2, em_risco: 2,
  });
  assert.equal(a.desafios[0].nome, "Dormir antes das 23h");
  assert.equal(a.desafios[0].anel_pct, 83.3);
  assert.equal(a.ranking[0].nome, "Lia");
  assert.equal(a.ranking.at(-1)?.nome, "Teo");
  assert.equal(a.ranking.at(-1)?.em_risco, true);
});

test("ressalva de saúde em toda saída", () => {
  const a = analisarDemo();
  assert.match(a.ressalva, /192/);
  assert.match(relatorio(a), /RESSALVA DE SAÚDE/);
});

test("risco de abandono: sequência zerada e menos da metade", () => {
  const a = analisar({ desafios: [{ nome: "X", habito: "h", meta_dias: 10,
    participantes: [
      { nome: "Perto", dias_cumpridos: 6, sequencia_atual: 0 },
      { nome: "Longe", dias_cumpridos: 2, sequencia_atual: 0 },
      { nome: "Firme", dias_cumpridos: 2, sequencia_atual: 2 },
    ] }] });
  const risco = Object.fromEntries(a.ranking.map((p) => [p.nome, p.em_risco]));
  assert.deepEqual(risco, { Perto: false, Longe: true, Firme: false });
});

test("validação e vazio", () => {
  assert.throws(() => analisar({ desafios: [{ nome: "X", habito: "h",
    meta_dias: 0, participantes: [] }] }), /meta_dias/);
  assert.throws(() => analisar({ desafios: [{ nome: "X", habito: "h",
    meta_dias: 7, participantes: [{ nome: "A", dias_cumpridos: 9 }] }] }),
    /dias_cumpridos/);
  const vazio = analisar({});
  assert.equal(vazio.resumo.adesao_media_pct, 0);
  assert.match(relatorio(vazio), /nenhum desafio ativo/);
});

test("mascaramento de segredo e e-mail", () => {
  assert.ok(!mascarar("token=abc123").includes("abc123"));
  assert.ok(!mascarar("maria@exemplo.com").includes("maria@"));
});

test("demo e gráfico determinísticos", () => {
  assert.deepEqual(analisar(dadosDemo()), analisar(dadosDemo()));
  const svg = graficoSVG(analisarDemo());
  assert.equal(svg, graficoSVG(analisarDemo()));
  assert.match(svg, /83%/);
  assert.match(svg, /#a3e635/);
});
