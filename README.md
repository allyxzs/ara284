<p align="center"><img src="assets/demo.gif" alt="ARA 284 Bem-Estar Coletivo em ação" width="820"></p>

<p align="center"><img src="assets/logo.svg" alt="Logo do ARA 284" width="96"></p>

# ARA 284 · Bem-Estar Coletivo

> **Hábitos saudáveis praticados em grupo — um anel de cada vez, juntos.**
> Local, privado, sem nuvem.

Família **2xx Comunicação & Comunidades** · TypeScript no Node 22+
(type stripping nativo, zero dependências) · servidor apenas em
`127.0.0.1:2840`.

> ⚠️ **RESSALVA DE SAÚDE:** desafios de hábitos gerais **não substituem
> orientação de profissionais de saúde**. Respeite os limites do seu
> corpo, pare se sentir dor ou mal-estar e procure uma unidade de saúde
> em caso de sintomas. Emergência: **192 (SAMU)**.

## O que faz

- **Anéis de adesão por desafio**: o percentual do grupo inteiro rumo à
  meta de dias, num anel grande preto/verde-lima — o progresso coletivo
  visível de relance.
- **Ranking de participantes** com dias cumpridos, percentual, sequência
  atual e marca de quem já concluiu 🏁.
- **Risco de abandono**: sequência zerada e menos da metade da meta
  acende o alerta ⚠ para o grupo acolher quem está desanimando.
- **Adesão média do grupo** num número grande, para acompanhar semana a
  semana.
- Segredos e e-mails que aparecerem nos nomes são **mascarados**.

## Demo (saída real, determinística e offline)

```console
$ ./bin/ara284 demo
Bem-Estar Coletivo — desafios de 2026-12-16
⚠ RESSALVA DE SAÚDE: desafios de hábitos gerais não substituem orientação de profissionais de saúde. … Emergência: 192 (SAMU).

Desafios: 3 · participantes: 11 · adesão média: 72.4% · concluintes: 2 · em risco de abandono: 2

Anéis dos desafios (adesão do grupo):
  ◉ 83.3% — Dormir antes das 23h (higiene do sono): 3 pessoas, meta de 14 dias, 1 concluintes, 0 em risco
  ◉ 69.0% — Caminhada de 20 minutos (caminhar todo dia): 4 pessoas, meta de 21 dias, 1 concluintes, 1 em risco
  ◉ 67.5% — Água ao longo do dia (hidratação): 4 pessoas, meta de 30 dias, 0 concluintes, 1 em risco
```

<p align="center"><img src="assets/print.png" alt="Anéis preto e verde-lima do Bem-Estar Coletivo" width="820"></p>

<p align="center"><img src="assets/grafico.svg" alt="Gráfico de anéis de adesão" width="720"></p>

## Como rodar

Requer Node 22.18+ (zero dependências para instalar).

```bash
./bin/ara284 demo                            # grupo fictício
./bin/ara284 acompanhar exemplo/desafios.json
./bin/ara284 grafico > assets/grafico.svg    # anéis determinísticos
./bin/ara284 serve                           # http://127.0.0.1:2840
make check                                   # testes + demo + gráfico
```

Formato de entrada (veja `exemplo/desafios.json`): objeto com `desafios`,
cada um com `nome`, `habito`, `meta_dias` e `participantes`
(`nome`, `dias_cumpridos`, `sequencia_atual`).

## API local

| Rota | Descrição |
|---|---|
| `GET /` | página preto/verde-lima com os anéis |
| `GET /api/health` | `{"ok":true,"agente":"ara284","porta":2840}` |
| `GET /api/demo` | desafios do grupo fictício (com a ressalva) |
| `POST /api/acompanhar` | acompanha o JSON enviado e devolve o painel |

## Testes

```bash
node --test tests/*.test.ts
```

Cobrem anéis, ranking, risco de abandono, ressalva, validação,
mascaramento, determinística do gráfico e o servidor
(health, página, demo, POST e erro 400).

## Privacidade

Tudo roda na sua máquina: sem rede externa, sem CDN, sem telemetria e sem
contas. Nomes da demo e do exemplo são fictícios. O progresso do grupo
fica em `127.0.0.1` — e só sai se você compartilhar.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
