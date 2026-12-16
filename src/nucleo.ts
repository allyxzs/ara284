// Núcleo do ARA 284 — Bem-Estar Coletivo: desafios de hábitos em grupo,
// anéis de progresso e adesão. Hábitos gerais de bem-estar, nunca
// prescrição: a ressalva de saúde acompanha toda saída.

export const DATA_REFERENCIA = "2026-12-16";
export const VERSAO = "1.0.0";
export const RESSALVA =
  "⚠ RESSALVA DE SAÚDE: desafios de hábitos gerais não substituem " +
  "orientação de profissionais de saúde. Respeite os limites do seu " +
  "corpo, pare se sentir dor ou mal-estar e procure uma unidade de " +
  "saúde em caso de sintomas. Emergência: 192 (SAMU).";

export interface ParticipanteEntrada {
  nome: string;
  dias_cumpridos: number;
  sequencia_atual?: number;
}
export interface DesafioEntrada {
  nome: string;
  habito: string;
  meta_dias: number;
  participantes: ParticipanteEntrada[];
}
export interface Entrada {
  desafios?: DesafioEntrada[];
}

export interface Participante {
  nome: string;
  desafio: string;
  dias_cumpridos: number;
  meta_dias: number;
  percentual: number;
  sequencia_atual: number;
  concluiu: boolean;
  em_risco: boolean;
}
export interface Desafio {
  nome: string;
  habito: string;
  meta_dias: number;
  participantes: number;
  anel_pct: number;
  concluintes: number;
  em_risco: number;
}
export interface Analise {
  data_referencia: string;
  ressalva: string;
  resumo: {
    desafios: number;
    participantes: number;
    adesao_media_pct: number;
    concluintes: number;
    em_risco: number;
  };
  desafios: Desafio[];
  ranking: Participante[];
}

/** Mascara segredos e e-mails que apareçam nos nomes/textos. */
export function mascarar(texto: string): string {
  return String(texto)
    .replace(/\b(token|senha|password|api[_-]?key)\s*[:=]\s*\S+/gi, "$1=•••")
    .replace(/\bbearer\s+\S+/gi, "Bearer •••")
    .replace(/\b([A-Za-z0-9._%+-])[A-Za-z0-9._%+-]*@/g, "$1•••@")
    .replace(/\b[A-Za-z0-9_-]{24,}\b/g, "•••");
}

function arredonda1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function analisar(entrada: Entrada): Analise {
  if (!entrada || typeof entrada !== "object" || Array.isArray(entrada)) {
    throw new Error("entrada deve ser um objeto JSON");
  }
  const desafiosEntrada = entrada.desafios ?? [];
  if (!Array.isArray(desafiosEntrada)) {
    throw new Error("'desafios' deve ser uma lista");
  }

  const desafios: Desafio[] = [];
  const ranking: Participante[] = [];

  for (const d of desafiosEntrada) {
    if (!d || typeof d.nome !== "string" || d.nome.trim() === "") {
      throw new Error("cada desafio precisa de 'nome'");
    }
    if (!Number.isFinite(d.meta_dias) || d.meta_dias <= 0) {
      throw new Error(`meta_dias inválida no desafio "${d.nome}"`);
    }
    const participantes = d.participantes ?? [];
    if (!Array.isArray(participantes)) {
      throw new Error(`'participantes' deve ser lista no desafio "${d.nome}"`);
    }
    let somaDias = 0;
    let concluintes = 0;
    let emRisco = 0;
    for (const p of participantes) {
      if (!p || typeof p.nome !== "string" || p.nome.trim() === "") {
        throw new Error(`cada participante precisa de 'nome' (desafio "${d.nome}")`);
      }
      const dias = p.dias_cumpridos;
      if (!Number.isFinite(dias) || dias < 0 || dias > d.meta_dias) {
        throw new Error(
          `dias_cumpridos fora de 0–${d.meta_dias} para "${p.nome}"`);
      }
      const sequencia = p.sequencia_atual ?? 0;
      const concluiu = dias >= d.meta_dias;
      // risco de abandono: sequência zerada e menos da metade da meta
      const risco = !concluiu && sequencia === 0 && dias < d.meta_dias / 2;
      somaDias += dias;
      if (concluiu) concluintes++;
      if (risco) emRisco++;
      ranking.push({
        nome: mascarar(p.nome),
        desafio: mascarar(d.nome),
        dias_cumpridos: dias,
        meta_dias: d.meta_dias,
        percentual: arredonda1((100 * dias) / d.meta_dias),
        sequencia_atual: sequencia,
        concluiu,
        em_risco: risco,
      });
    }
    const totalPossivel = d.meta_dias * participantes.length;
    desafios.push({
      nome: mascarar(d.nome),
      habito: mascarar(d.habito ?? ""),
      meta_dias: d.meta_dias,
      participantes: participantes.length,
      anel_pct: totalPossivel ? arredonda1((100 * somaDias) / totalPossivel) : 0,
      concluintes,
      em_risco: emRisco,
    });
  }

  desafios.sort((a, b) => b.anel_pct - a.anel_pct || a.nome.localeCompare(b.nome));
  ranking.sort((a, b) =>
    b.percentual - a.percentual ||
    b.sequencia_atual - a.sequencia_atual ||
    a.nome.localeCompare(b.nome));

  const adesao = ranking.length
    ? arredonda1(ranking.reduce((s, p) => s + p.percentual, 0) / ranking.length)
    : 0;

  return {
    data_referencia: DATA_REFERENCIA,
    ressalva: RESSALVA,
    resumo: {
      desafios: desafios.length,
      participantes: ranking.length,
      adesao_media_pct: adesao,
      concluintes: ranking.filter((p) => p.concluiu).length,
      em_risco: ranking.filter((p) => p.em_risco).length,
    },
    desafios,
    ranking,
  };
}

export function relatorio(a: Analise): string {
  const r = a.resumo;
  const linhas: string[] = [
    `Bem-Estar Coletivo — desafios de ${a.data_referencia}`,
    a.ressalva,
    "",
    `Desafios: ${r.desafios} · participantes: ${r.participantes} · ` +
      `adesão média: ${r.adesao_media_pct.toFixed(1)}% · ` +
      `concluintes: ${r.concluintes} · em risco de abandono: ${r.em_risco}`,
    "",
    "Anéis dos desafios (adesão do grupo):",
  ];
  if (a.desafios.length === 0) linhas.push("  nenhum desafio ativo");
  for (const d of a.desafios) {
    linhas.push(
      `  ◉ ${d.anel_pct.toFixed(1)}% — ${d.nome} (${d.habito}): ` +
        `${d.participantes} pessoas, meta de ${d.meta_dias} dias, ` +
        `${d.concluintes} concluintes, ${d.em_risco} em risco`);
  }
  linhas.push("", "Ranking de participantes:");
  if (a.ranking.length === 0) linhas.push("  ninguém participando ainda");
  a.ranking.forEach((p, i) => {
    const marca = p.concluiu ? " 🏁" : p.em_risco ? " ⚠ risco" : "";
    linhas.push(
      `  ${i + 1}. ${p.nome} — ${p.dias_cumpridos}/${p.meta_dias} dias ` +
        `(${p.percentual.toFixed(1)}%), sequência de ${p.sequencia_atual}${marca} · ${p.desafio}`);
  });
  return linhas.join("\n") + "\n";
}
