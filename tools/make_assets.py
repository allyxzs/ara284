#!/usr/bin/env python3
"""Gera print.png, demo.gif e logo.svg do ARA 284 (preto/verde-lima, anéis)."""
import math
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")
FUNDO, LIMA, TEXTO, SUAVE = "#050807", "#a3e635", "#f7fee7", "#a3b18a"


def fonte(tamanho, negrito=False):
    nome = "DejaVuSans-Bold.ttf" if negrito else "DejaVuSans.ttf"
    caminho = "/usr/share/fonts/truetype/dejavu/" + nome
    return ImageFont.truetype(caminho, tamanho) if os.path.exists(caminho) \
        else ImageFont.load_default()


def anel(d, cx, cy, raio, pct):
    caixa = [cx - raio, cy - raio, cx + raio, cy + raio]
    d.arc(caixa, 0, 360, fill=(255, 255, 255, 46), width=17)
    if pct > 0:
        d.arc(caixa, -90, -90 + 360 * pct / 100, fill=LIMA, width=17)
    rotulo = f"{round(pct)}%"
    d.text((cx - d.textlength(rotulo, font=fonte(34, True)) / 2, cy - 22),
           rotulo, font=fonte(34, True), fill=TEXTO)


def quadro(progresso=1.0):
    img = Image.new("RGB", (1200, 750), FUNDO)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([720, -300, 1420, 320], fill=(101, 163, 13, 64))
    d.ellipse([-280, 460, 320, 940], fill=(22, 163, 74, 52))
    x = 48
    for i, rotulo in enumerate(["Desafios", "Anéis", "Ranking"]):
        larg = 34 + len(rotulo) * 9
        d.rounded_rectangle([x, 36, x + larg, 72], 18,
                            fill=LIMA if i == 0 else (255, 255, 255, 28))
        d.text((x + 17, 45), rotulo, font=fonte(16, i == 0),
               fill="#1a2e05" if i == 0 else TEXTO)
        x += larg + 12
    d.text((48, 92), "Bem-Estar ", font=fonte(46, True), fill=TEXTO)
    d.text((48 + d.textlength("Bem-Estar ", font=fonte(46, True)), 92),
           "Coletivo", font=fonte(46, True), fill=LIMA)
    d.text((48, 152), "Hábitos saudáveis praticados em grupo — um anel de cada vez, juntos.",
           font=fonte(19), fill=SUAVE)
    d.rounded_rectangle([48, 192, 1152, 242], 16, fill="#fef3c7")
    d.text((70, 205), "⚠ Hábitos gerais não substituem profissionais de saúde · emergência: 192",
           font=fonte(18, True), fill="#78350f")
    desafios = [("Dormir antes das 23h", 83.3, "3 pessoas · meta 14d · 1 concluiu"),
                ("Caminhada de 20 minutos", 69.0, "4 pessoas · meta 21d · 1 concluiu"),
                ("Água ao longo do dia", 67.5, "4 pessoas · meta 30d · 1 em risco")]
    for i, (nome, pct, detalhe) in enumerate(desafios):
        x = 48 + i * 368
        d.rounded_rectangle([x, 268, x + 348, 560], 26, fill=(12, 18, 10, 245),
                            outline=(163, 230, 53, 70))
        anel(d, x + 174, 386, 82, pct * progresso)
        larg = d.textlength(nome, font=fonte(19, True))
        d.text((x + 174 - larg / 2, 492), nome, font=fonte(19, True), fill=TEXTO)
        larg = d.textlength(detalhe, font=fonte(14))
        d.text((x + 174 - larg / 2, 522), detalhe, font=fonte(14), fill=SUAVE)
    # ranking resumido
    d.rounded_rectangle([48, 588, 1152, 706], 22, fill=(255, 255, 255, 16),
                        outline=(255, 255, 255, 40))
    d.text((72, 604), "Ranking", font=fonte(19, True), fill=TEXTO)
    linhas = [("1. Lia — 21/21d 🏁", "100%"), ("2. Sol — 14/14d 🏁", "100%"),
              ("3. Nina — 27/30d", "90%"), ("11. Teo — 6/21d ⚠ risco", "29%")]
    for i, (nome, pct) in enumerate(linhas):
        x = 72 + (i % 2) * 540
        y = 638 + (i // 2) * 32
        d.text((x, y), nome, font=fonte(16), fill=TEXTO)
        d.text((x + 430, y), pct, font=fonte(16, True), fill=LIMA)
    return img


def main():
    os.makedirs(RAIZ, exist_ok=True)
    quadro().save(os.path.join(RAIZ, "print.png"))
    quadros = [quadro(p / 10) for p in range(11)] + [quadro()] * 5
    quadros[0].save(os.path.join(RAIZ, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=240, loop=0)
    circ = 2 * math.pi * 38
    logo = f"""<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
<rect width="120" height="120" rx="28" fill="#050807"/>
<circle cx="60" cy="54" r="38" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="13"/>
<circle cx="60" cy="54" r="38" fill="none" stroke="#a3e635" stroke-width="13"
 stroke-linecap="round" stroke-dasharray="{circ * 0.72:.1f} {circ:.1f}"
 transform="rotate(-90 60 54)"/>
<text x="60" y="62" text-anchor="middle" font-family="sans-serif" font-size="19"
 font-weight="700" fill="#f7fee7">72%</text>
<text x="60" y="112" text-anchor="middle" font-family="sans-serif" font-size="14"
 font-weight="700" fill="#f7fee7">284</text></svg>
"""
    with open(os.path.join(RAIZ, "logo.svg"), "w", encoding="utf-8") as fh:
        fh.write(logo)
    print("assets gerados: print.png, demo.gif, logo.svg")


if __name__ == "__main__":
    main()
