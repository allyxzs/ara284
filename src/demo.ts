// Grupo fictício fixo para a demo determinística offline.
import { analisar, type Analise, type Entrada } from "./nucleo.ts";

export function dadosDemo(): Entrada {
  return {
    desafios: [
      {
        nome: "Caminhada de 20 minutos",
        habito: "caminhar todo dia",
        meta_dias: 21,
        participantes: [
          { nome: "Lia", dias_cumpridos: 21, sequencia_atual: 21 },
          { nome: "Rui", dias_cumpridos: 17, sequencia_atual: 6 },
          { nome: "Mia", dias_cumpridos: 14, sequencia_atual: 3 },
          { nome: "Teo", dias_cumpridos: 6, sequencia_atual: 0 },
        ],
      },
      {
        nome: "Dormir antes das 23h",
        habito: "higiene do sono",
        meta_dias: 14,
        participantes: [
          { nome: "Ana", dias_cumpridos: 12, sequencia_atual: 5 },
          { nome: "Ivo", dias_cumpridos: 9, sequencia_atual: 2 },
          { nome: "Sol", dias_cumpridos: 14, sequencia_atual: 14 },
        ],
      },
      {
        nome: "Água ao longo do dia",
        habito: "hidratação",
        meta_dias: 30,
        participantes: [
          { nome: "Bia", dias_cumpridos: 24, sequencia_atual: 9 },
          { nome: "Caio", dias_cumpridos: 11, sequencia_atual: 0 },
          { nome: "Nina", dias_cumpridos: 27, sequencia_atual: 12 },
          { nome: "Luna", dias_cumpridos: 19, sequencia_atual: 4 },
        ],
      },
    ],
  };
}

export function analisarDemo(): Analise {
  return analisar(dadosDemo());
}
