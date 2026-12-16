// Gráfico SVG determinístico: anéis de adesão por desafio.
import type { Analise } from "./nucleo.ts";

function escapar(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function graficoSVG(a: Analise): string {
  const desafios = a.desafios.length
    ? a.desafios
    : [{ nome: "—", habito: "", meta_dias: 0, participantes: 0,
         anel_pct: 0, concluintes: 0, em_risco: 0 }];
  const largura = 180 + 190 * desafios.length;
  const raio = 62;
  const circunferencia = 2 * Math.PI * raio;
  const partes: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="300" viewBox="0 0 ${largura} 300" font-family="sans-serif">`,
    `<rect width="${largura}" height="300" rx="18" fill="#050807"/>`,
    `<text x="28" y="40" fill="#f7fee7" font-size="20" font-weight="700">Anéis de adesão — Bem-Estar Coletivo</text>`,
    `<text x="28" y="62" fill="#a3b18a" font-size="13">adesão do grupo por desafio · ${a.data_referencia} · ARA 284</text>`,
  ];
  desafios.forEach((d, i) => {
    const cx = 140 + 190 * i;
    const cy = 165;
    const preenchido = (circunferencia * d.anel_pct) / 100;
    partes.push(
      `<circle cx="${cx}" cy="${cy}" r="${raio}" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="16"/>`,
      `<circle cx="${cx}" cy="${cy}" r="${raio}" fill="none" stroke="#a3e635" stroke-width="16" stroke-linecap="round" stroke-dasharray="${preenchido.toFixed(2)} ${circunferencia.toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`,
      `<text x="${cx}" y="${cy + 8}" text-anchor="middle" fill="#f7fee7" font-size="24" font-weight="700">${d.anel_pct.toFixed(0)}%</text>`,
      `<text x="${cx}" y="262" text-anchor="middle" fill="#e7f5d0" font-size="13">${escapar(d.nome)}</text>`,
      `<text x="${cx}" y="282" text-anchor="middle" fill="#a3b18a" font-size="12">${d.participantes} pessoas · meta ${d.meta_dias}d</text>`,
    );
  });
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
