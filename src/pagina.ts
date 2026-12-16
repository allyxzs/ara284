// Página preto/verde-lima: anéis de adesão como componente-herói.
export const PAGINA = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 284 · Bem-Estar Coletivo</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:#f7fee7;
background:radial-gradient(900px 520px at 90% -10%,#65a30d40,transparent),
radial-gradient(760px 460px at -10% 110%,#16a34a2e,transparent),#050807}
main{max-width:1140px;margin:0 auto;padding:28px 20px 48px}
.pilulas{display:flex;gap:8px;flex-wrap:wrap}.pilula{padding:7px 14px;border-radius:999px;
border:1px solid #ffffff2b;background:#ffffff10;font-size:13px}
.pilula.ativa{background:#a3e635;color:#1a2e05;font-weight:700;border-color:transparent}
h1{font-size:42px;margin:14px 0 4px;letter-spacing:-.02em}h1 em{color:#a3e635;font-style:normal}
.sub{color:#a3b18a;margin:0 0 18px}
.ressalva{background:#fef3c7;color:#78350f;border-radius:18px;padding:14px 18px;
font-size:14px;line-height:1.5;margin-bottom:20px}
.numeros{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px}
.num{background:linear-gradient(150deg,#ffffff16,#ffffff06);border:1px solid #ffffff22;
border-radius:22px;padding:18px}.num b{font-size:40px;display:block;line-height:1}
.num span{color:#a3b18a;font-size:13px}.num.destaque b{color:#a3e635}
.aneis{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:16px}
.desafio{background:#0c120a;border:1px solid #a3e63533;border-radius:26px;padding:22px;
text-align:center}.desafio h3{margin:14px 0 4px;font-size:18px}
.desafio small{color:#a3b18a;display:block;line-height:1.5}
.anel{position:relative;width:168px;height:168px;margin:0 auto}
.anel svg{transform:rotate(-90deg)}
.anel b{position:absolute;inset:0;display:grid;place-items:center;font-size:34px}
.painel{background:#ffffff0d;border:1px solid #ffffff20;border-radius:24px;padding:20px;margin-top:16px}
h2{margin:4px 0 14px;font-size:19px}
.linha{display:flex;justify-content:space-between;gap:12px;padding:10px 0;
border-bottom:1px solid #ffffff16}.linha:last-child{border:0}
.linha small{color:#a3b18a}.risco{color:#fda4af;font-weight:700}.fim{color:#a3e635;font-weight:700}
textarea{width:100%;min-height:120px;border-radius:16px;border:1px solid #ffffff2b;
background:#030503;color:#f7fee7;padding:14px;font-family:ui-monospace,monospace}
button{background:#a3e635;color:#1a2e05;border:0;border-radius:999px;padding:11px 22px;
font-weight:700;cursor:pointer;margin-top:10px}
pre{white-space:pre-wrap;background:#030503;border-radius:16px;padding:16px;color:#d9f99d}
footer{color:#a3b18a;font-size:13px;margin-top:30px}
</style></head><body><main>
<nav class="pilulas"><span class="pilula ativa">Desafios</span><span class="pilula">Anéis</span>
<span class="pilula">Ranking</span><span class="pilula">127.0.0.1:2840 · local</span></nav>
<h1>Bem-Estar <em>Coletivo</em></h1>
<p class="sub">Hábitos saudáveis praticados em grupo — um anel de cada vez, juntos.</p>
<div class="ressalva" id="ressalva"></div>
<section class="numeros" id="numeros"></section>
<section class="aneis" id="aneis"></section>
<section class="painel"><h2>🏆 Ranking de participantes</h2><div id="ranking"></div></section>
<section class="painel"><h2>Acompanhar o seu grupo (JSON)</h2>
<textarea id="entrada" aria-label="JSON de desafios e participantes"></textarea>
<button id="acompanhar">Acompanhar desafios</button>
<pre id="saida">Carregando a demo…</pre></section>
<footer>ARA 284 · hábitos gerais, não é prescrição · emergência: 192 (SAMU)</footer>
</main><script>
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function anel(pct){const r=72,c=2*Math.PI*r;
 return '<div class="anel"><svg width="168" height="168">'+
 '<circle cx="84" cy="84" r="'+r+'" fill="none" stroke="#ffffff22" stroke-width="15"/>'+
 '<circle cx="84" cy="84" r="'+r+'" fill="none" stroke="#a3e635" stroke-width="15" '+
 'stroke-linecap="round" stroke-dasharray="'+(c*pct/100).toFixed(1)+' '+c.toFixed(1)+'"/></svg>'+
 '<b>'+Math.round(pct)+'%</b></div>';}
function desenha(a){const r=a.resumo;ressalva.textContent=a.ressalva;
 numeros.innerHTML=[[r.desafios,"desafios ativos",""],[r.participantes,"participantes",""],
  [r.adesao_media_pct+"%","adesão média","destaque"],[r.concluintes,"concluintes","destaque"],
  [r.em_risco,"em risco de abandono",""]].map(
  n=>'<div class="num '+n[2]+'"><b>'+n[0]+'</b><span>'+n[1]+'</span></div>').join("");
 aneis.innerHTML=a.desafios.map(d=>'<article class="desafio">'+anel(d.anel_pct)+
  '<h3>'+esc(d.nome)+'</h3><small>'+esc(d.habito)+' · meta de '+d.meta_dias+' dias<br>'+
  d.participantes+' pessoas · '+d.concluintes+' concluintes · '+d.em_risco+' em risco</small></article>').join("")
  ||"<p>Nenhum desafio ativo.</p>";
 ranking.innerHTML=a.ranking.map((p,i)=>'<div class="linha"><div><b>'+(i+1)+'. '+esc(p.nome)+'</b> '+
  (p.concluiu?'<span class="fim">🏁 concluiu</span>':p.em_risco?'<span class="risco">⚠ risco</span>':'')+
  '<br><small>'+esc(p.desafio)+'</small></div><div><b>'+p.dias_cumpridos+'/'+p.meta_dias+'d</b>'+
  '<br><small>'+p.percentual+'% · sequência '+p.sequencia_atual+'</small></div></div>').join("");
}
fetch("/api/demo").then(r=>r.json()).then(a=>{desenha(a);
 saida.textContent="Demo carregada. Cole o JSON do seu grupo e clique em Acompanhar.";});
acompanhar.onclick=async()=>{try{
 const r=await fetch("/api/acompanhar",{method:"POST",headers:{"Content-Type":"application/json"},
  body:entrada.value||"{}"});const a=await r.json();
 if(!r.ok)throw new Error(a.erro||r.status);desenha(a);
 saida.textContent=JSON.stringify(a.resumo,null,2);
}catch(e){saida.textContent="Erro: "+e.message;}};
</script></body></html>
`;
