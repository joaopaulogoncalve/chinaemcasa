// 28/12: página inicial do blog (folhinha com as datas do ano) + ferramenta "lista de material pra marcar e imprimir". Usado pelo gerar.js.
const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const SEMANA = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
// [data, nome, slug do guia, observação]. Todo ano: conferir as datas móveis (Carnaval, Páscoa, Mães, Pais, Black Friday).
const DATAS = [
  ["2027-02-01", "Volta às aulas", "lista-de-material-escolar-barata", "O dia muda em cada escola"],
  ["2027-02-09", "Carnaval", "carnaval-o-que-levar"],
  ["2027-03-08", "Dia da Mulher", "presente-dia-da-mulher"],
  ["2027-03-15", "Dia do Consumidor", "dia-do-consumidor-como-aproveitar"],
  ["2027-03-28", "Páscoa", "pascoa-gastando-pouco"],
  ["2027-05-09", "Dia das Mães", "presente-dia-das-maes"],
  ["2027-06-12", "Dia dos Namorados", "presente-dia-dos-namorados"],
  ["2027-06-21", "Começo do inverno", "como-deixar-a-casa-quente-no-inverno"],
  ["2027-06-24", "São João", "festa-junina-em-casa"],
  ["2027-07-20", "Dia do Amigo", "presente-dia-do-amigo"],
  ["2027-07-26", "Dia dos Avós", "presente-dia-dos-avos"],
  ["2027-08-08", "Dia dos Pais", "presente-dia-dos-pais"],
  ["2027-09-15", "Dia do Cliente", "dia-do-cliente-descontos"],
  ["2027-10-12", "Dia das Crianças", "presente-dia-das-criancas"],
  ["2027-10-15", "Dia dos Professores", "presente-dia-dos-professores"],
  ["2027-10-31", "Halloween", "halloween-em-casa"],
  ["2027-11-26", "Black Friday", "black-friday-como-se-preparar"],
  ["2027-12-25", "Natal", "presentes-de-natal-ate-50-reais"]
];
const partes = d => { const [a, m, x] = d.split("-").map(Number); return { mes: MESES[m - 1], dia: x, sem: SEMANA[new Date(Date.UTC(a, m - 1, x)).getUTCDay()] }; };
const faltam = (d, hoje) => Math.round((Date.parse(d) - Date.parse(hoje)) / 864e5);
const frase = n => n === 0 ? "É hoje!" : n === 1 ? "Falta 1 dia" : `Faltam ${n} dias`;
const SLUG_LISTA = "lista-de-material-para-imprimir";

function inicio({ cabeca, topo, rodape, visiveis, todos, cardArtigo, catDe, CATS, HOJE, BASE }) {
  const noAr = new Set(visiveis.map(a => a.slug)), quando = Object.fromEntries(todos.map(a => [a.slug, a.publicar]));
  const prox = DATAS.filter(d => d[0] >= HOJE), grande = prox.find(d => noAr.has(d[2]) && !/natal/.test(d[2])) || prox[0] || DATAS[0];
  const g = partes(grande[0]), cats = [...new Set(visiveis.map(catDe))];
  const folha = ([d, nome, slug]) => { const x = partes(d), ar = noAr.has(slug), dentro = `<span class="mes">${x.mes}</span><span class="num">${x.dia}</span><b>${nome}</b><em>${ar ? "Ler o guia" : quando[slug] ? "Guia sai em " + quando[slug].slice(8) + "/" + quando[slug].slice(5, 7) : ""}</em>`; return ar ? `<a class="folha" href="${slug}/">${dentro}</a>` : `<div class="folha">${dentro}</div>`; };
  return `${cabeca("Blog China em Casa: o que comprar em cada data do ano", "Guias simples de compra para cada data da família: volta às aulas, Carnaval, Páscoa, Mães, Pais, Crianças e Black Friday, com listas e dicas para gastar menos.", `${BASE}/blog/`)}
${topo("../")}
<section class="abre"><div class="wrap">
<div><h1>O que comprar em cada data do ano, sem gastar à toa</h1>
<p class="lead">Guias curtos para a família: o que vale a pena, o que dá para fazer em casa e quando comprar para chegar a tempo.</p>
<input id="q" class="busca-blog" type="search" placeholder="Mochila, Páscoa, presente para o pai…" aria-label="Procurar nos guias">
<div class="cida"><i role="img" aria-label="Tia Cida"></i><p>“Quem compra na véspera paga mais. Olhe a folhinha e se adiante.”<small>Tia Cida, personagem do China em Casa</small></p></div></div>
<div class="folha dia-grande"><span class="mes">${g.mes}</span><span class="num">${g.dia}</span><span class="sem">${g.sem}</span><div class="pe"><h2>${grande[1]}</h2><p class="falta" data-dia="${grande[0]}">${frase(faltam(grande[0], HOJE))}</p>${noAr.has(grande[2]) ? `<a class="bt" href="${grande[2]}/">Ler o guia</a>` : ""}${grande[3] ? `<p style="margin:12px 0 0;font-size:.85rem;color:var(--muted)">${grande[3]}</p>` : ""}</div></div>
</div></section>
<section class="bloco"><div class="wrap"><h2>As próximas datas</h2><p class="sub">Cada guia sai algumas semanas antes, a tempo de comprar com calma.</p>
<div class="ano" tabindex="0" role="group" aria-label="Datas do ano">${prox.map(folha).join("")}</div></div></section>
${noAr.has("lista-de-material-escolar-barata") && (HOJE < "2027-03-01" || HOJE.slice(5) >= "11-15") ? `<section class="bloco ferramenta"><div class="wrap"><div><h2>Lista de material para marcar e imprimir</h2><p>Escolha a fase da criança, marque o que já tem em casa e veja quanto falta comprar. Dá para imprimir ou mandar no WhatsApp. É de graça e não precisa de cadastro.</p><a class="bt" href="${SLUG_LISTA}/">Abrir a lista</a></div>
<ul class="papel" aria-hidden="true"><li class="ok">Mochila</li><li class="ok">Estojo</li><li>6 lápis pretos</li><li>2 borrachas</li><li>1 caixa de lápis de cor</li><li>Garrafinha</li></ul></div></section>` : ""}
<main class="bloco guias" id="guias"><div class="wrap"><h2>Todos os guias</h2><p class="sub">Alguns têm links de afiliado do Mercado Livre, sempre avisados.</p>
<div class="filtros"><button class="on" data-f="">Todos</button>${cats.map(c => `<button data-f="${c}">${CATS[c]}</button>`).join("")}</div>
<div class="grade curta" id="grade">${visiveis.map(x => cardArtigo(x, "../")).join("")}</div>
<p class="vazio" id="vazio" hidden>Não achamos nenhum guia com essa palavra. Tente outra, como “presente” ou “mochila”.</p>
<p class="mais-guias"><button class="bt claro" id="mais" type="button">Mostrar os ${visiveis.length} guias</button></p></div></main>
<script>
(function(){
  var h=new Date();h.setHours(0,0,0,0);
  document.querySelectorAll("[data-dia]").forEach(function(e){var n=Math.round((new Date(e.dataset.dia+"T00:00:00")-h)/864e5);if(n>=0)e.textContent=n===0?"É hoje!":n===1?"Falta 1 dia":"Faltam "+n+" dias"});
  var q=document.getElementById("q"),f="",grade=document.getElementById("grade"),mais=document.getElementById("mais"),itens=[].slice.call(document.querySelectorAll("[data-txt]"));
  var tira=function(s){return s.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase()};
  function abre(){grade.classList.remove("curta");mais.parentNode.hidden=true}
  if(itens.length<10)abre();
  function filtra(){var t=tira(q.value.trim()),n=0;if(t||f)abre();itens.forEach(function(e){var ok=(!f||e.dataset.cat===f)&&(!t||tira(e.dataset.txt).indexOf(t)>=0);e.hidden=!ok;if(ok)n++});document.getElementById("vazio").hidden=n>0}
  q.addEventListener("input",filtra);
  q.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();document.getElementById("guias").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}});
  mais.onclick=abre;
  document.querySelectorAll(".filtros button").forEach(function(b){b.onclick=function(){document.querySelectorAll(".filtros button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");f=b.dataset.f;filtra()}});
})();
</script>
${rodape("../")}`;
}

// ---------- lista pra marcar e imprimir ----------
// [item, quantidade, link do produto (meli.la) opcional]
const LISTAS = {
  pre: { nome: "Creche e pré", grupos: {
    "Mochila e lanche": [["Mochila pequena, perto de 10 litros", 1, "1ucB6KK"], ["Lancheira térmica", 1, "1iVn7fQ"], ["Pote com divisória", 1, "1VNV2XU"], ["Garrafinha", 1, "1qSgo9L"], ["Etiquetas com o nome", 1]],
    "Roupa e higiene": [["Trocas de roupa", 2], ["Casaco leve", 1], ["Saquinho para roupa suja", 2], ["Escova de dente com capa", 1], ["Toalhinha", 1], ["Lençol ou manta, se a escola pedir", 1]],
    "Atividades": [["Giz de cera grosso (caixa)", 1], ["Massinha (caixa)", 1], ["Pincel grosso", 1], ["Camiseta velha para pintura", 1], ["Agenda ou caderno de recados", 1]] } },
  f1: { nome: "Fundamental 1", grupos: {
    "Mochila e lanche": [["Mochila de 15 a 20 litros", 1, "1rr4ZyX"], ["Lancheira térmica", 1, "2RGccWc"], ["Garrafinha", 1, "1qSgo9L"]],
    "Estojo": [["Estojo com divisórias", 1, "1kadhie"], ["Lápis preto", 6], ["Borracha", 2], ["Apontador com depósito", 1], ["Lápis de cor (caixa)", 1], ["Canetinha (jogo)", 1], ["Cola em bastão", 2], ["Tesoura sem ponta", 1], ["Régua de 30 cm", 1]],
    "Papel": [["Caderno brochura grande", 4], ["Caderno de desenho", 1], ["Pasta com elástico", 1], ["Agenda", 1], ["Plástico para encapar", 1]] } },
  f2: { nome: "Fundamental 2 e médio", grupos: {
    "Mochila": [["Mochila de 20 litros ou mais", 1, "1NTFwxn"], ["Garrafa de água", 1]],
    "Estojo": [["Estojo grande", 1, "14sz1v7"], ["Caneta azul", 3], ["Caneta preta", 1], ["Caneta vermelha", 1], ["Lapiseira e grafite", 1], ["Borracha", 1], ["Marca-texto", 2], ["Corretivo", 1], ["Régua de 30 cm", 1], ["Esquadros, transferidor e compasso", 1]],
    "Papel e estudo": [["Caderno universitário de 10 matérias", 1], ["Bloco de folha pautada", 1], ["Pasta com divisórias", 1], ["Bloquinho adesivo", 2], ["Calculadora simples", 1], ["Organizador de mesa", 1, "2238xvr"]] } }
};
const FAQ = [
  ["A lista fica salva?", "Fica salva só no aparelho e no navegador que você usou. Nada é enviado para nós. Se limpar os dados do navegador, ela some."],
  ["Essa lista vale para a minha escola?", "É uma base com o que costuma ser pedido. A lista da escola vem primeiro: apague a quantidade do que não precisa e acrescente o que faltar."],
  ["Como salvo em PDF?", "Toque em Imprimir e escolha “Salvar como PDF” no lugar da impressora."],
  ["A escola pode pedir papel higiênico e giz?", "Não. Pela Lei 12.886/2013, material de uso coletivo deve estar incluído na mensalidade."]
];
function lista({ cabeca, topo, rodape, VIVO, BASE, esc }) {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) };
  return `${cabeca("Lista de material escolar 2027 para marcar e imprimir (grátis)", "Escolha a fase, marque o que já tem, some os preços e imprima a lista de material escolar 2027 ou mande no WhatsApp. Grátis e sem cadastro.", `${BASE}/blog/${SLUG_LISTA}/`, `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)}
${topo("../../")}
<main class="wrap lista-pag" style="padding-top:22px;padding-bottom:40px">
<p class="migalha nao-imprime"><a href="../../">Início</a> › <a href="../">Blog</a> › Volta às aulas</p>
<h1>Lista de material escolar 2027</h1>
<p class="so-papel" id="papel-nome"></p>
<p class="nao-imprime" style="color:var(--muted);max-width:44em">Marque o que já tem em casa. O que ficar sem marcar é o que falta comprar. Se quiser, anote o preço e a soma aparece ao lado.</p>
<fieldset class="fases"><legend>Em que fase a criança está?</legend>${Object.entries(LISTAS).map(([k, l], i) => `<label><input type="radio" name="fase" value="${k}"${i === 1 ? " checked" : ""}><span>${l.nome}</span></label>`).join("")}</fieldset>
<div class="ferr"><div class="caderno" id="caderno"></div>
<aside class="painel"><p><span class="falta-n" id="faltam">0</span><br><b id="faltam-txt">itens para comprar</b></p><p class="total">Soma: <span id="total">R$ 0,00</span></p>
<label><small>Nome da criança (opcional)</small><input class="nome" id="nome" maxlength="40" autocomplete="off"></label>
<button class="bt" id="imprimir" type="button">Imprimir</button><a class="bt claro" id="zap" target="_blank" rel="noopener" href="https://wa.me/">Mandar no WhatsApp</a><button class="bt claro" id="limpar" type="button">Começar de novo</button>
<small>Fica salva só neste aparelho. <b>#publi</b>: “ver opção” é link de afiliado do Mercado Livre.</small></aside></div>
<section class="nao-imprime" style="max-width:720px"><h2>Como usar em 3 passos</h2><p><b>1.</b> Escolha a fase e compare com a lista da escola. <b>2.</b> Revire a gaveta e marque o que ainda serve do ano passado. <b>3.</b> Imprima ou mande no WhatsApp para quem vai às compras.</p>
<p>Quer saber o que olhar em cada item? Leia o <a href="../lista-de-material-escolar-barata/">guia da lista de material escolar</a>, com tamanho de mochila, dicas para economizar e o que a escola não pode cobrar.</p>
<h2>Perguntas frequentes</h2><div class="faq">${FAQ.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join("")}</div></section>
</main>
<script>
(function(){
  var L=${JSON.stringify(LISTAS)},CH="lista-material-2027",$=function(i){return document.getElementById(i)},est={fase:"f1",nome:"",d:{}};
  try{var g=JSON.parse(localStorage.getItem(CH));if(g&&L[g.fase]&&g.d)est=g}catch(e){}
  var guarda=function(){try{localStorage.setItem(CH,JSON.stringify(est))}catch(e){}};
  var brl=function(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})};
  function dados(){return est.d[est.fase]||(est.d[est.fase]={m:{},q:{},v:{},x:[]})}
  function itens(){var r=[],G=L[est.fase].grupos;Object.keys(G).forEach(function(g){G[g].forEach(function(i){r.push({g:g,n:i[0],q:i[1],l:i[2]})})});dados().x.forEach(function(n){r.push({g:"Outros",n:n,q:1})});return r}
  function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt)e.textContent=txt;return e}
  function monta(){
    var c=$("caderno"),D=dados(),gr="",sec;c.textContent="";
    var cab=el("div","cabl");["","Item","Quant.","Cada um R$"].forEach(function(t){cab.appendChild(el("span","",t))});c.appendChild(cab);
    itens().forEach(function(i,k){
      if(i.g!==gr){sec=el("section");sec.appendChild(el("h3","",i.g));c.appendChild(sec);gr=i.g}
      var l=el("div","linha"+(D.m[i.n]?" ok":"")),ck=el("input"),t=el("div"),lb=el("label","",i.n),q=el("input","n"),v=el("input","v");
      ck.type="checkbox";ck.id="i"+k;ck.checked=!!D.m[i.n];lb.htmlFor=ck.id;t.appendChild(lb);
      if(i.l){var a=el("a","","ver opção");a.href="https://meli.la/"+i.l;a.target="_blank";a.rel="sponsored nofollow noopener";a.setAttribute("aria-label","Ver opção de "+i.n+" no Mercado Livre");t.appendChild(el("br"));t.appendChild(a)}
      q.type="number";q.min=0;q.max=99;q.value=D.q[i.n]!=null?D.q[i.n]:i.q;q.setAttribute("aria-label","Quantidade de "+i.n);
      v.type="text";v.inputMode="decimal";v.placeholder="0,00";v.value=D.v[i.n]||"";v.setAttribute("aria-label","Preço de cada "+i.n);
      ck.onchange=function(){if(ck.checked)D.m[i.n]=1;else delete D.m[i.n];l.classList.toggle("ok",ck.checked);conta()};
      q.oninput=function(){D.q[i.n]=q.value;conta()};v.oninput=function(){D.v[i.n]=v.value;conta()};
      l.appendChild(ck);l.appendChild(t);l.appendChild(q);l.appendChild(v);sec.appendChild(l)});
    var fm=el("form","novo"),ni=el("input"),nb=el("button","bt","Incluir");ni.placeholder="Falta algum item?";ni.maxLength=60;ni.setAttribute("aria-label","Novo item");fm.appendChild(ni);fm.appendChild(nb);
    fm.onsubmit=function(e){e.preventDefault();var n=ni.value.trim();if(!n||itens().some(function(i){return i.n===n}))return;D.x.push(n);monta();document.querySelector(".novo input").focus()};c.appendChild(fm);conta()}
  function conta(){
    var D=dados(),n=0,s=0,t=[];itens().forEach(function(i){var q=D.q[i.n]!=null?+D.q[i.n]||0:i.q;if(D.m[i.n]||q<1)return;n++;var p=String(D.v[i.n]||"").replace(/[^0-9.,]/g,"");p=p.indexOf(",")>=0?p.replace(/\\./g,"").replace(",","."):p;s+=q*(parseFloat(p)||0);t.push("▫️ "+(q>1?q+"x ":"")+i.n)});
    $("faltam").textContent=n;$("faltam-txt").textContent=n===1?"item para comprar":"itens para comprar";$("total").textContent=brl(s);
    $("papel-nome").textContent=(est.nome?est.nome+" · ":"")+L[est.fase].nome+" · chinaemcasa.com.br/blog";
    $("zap").href="https://wa.me/?text="+encodeURIComponent("*Falta comprar"+(est.nome?" para "+est.nome:"")+"* ("+L[est.fase].nome+")\\n"+t.join("\\n")+(s?"\\n\\nSoma: "+brl(s):"")+"\\n\\nFaça a sua: ${BASE}/blog/${SLUG_LISTA}/");guarda()}
  document.querySelectorAll("[name=fase]").forEach(function(r){r.checked=r.value===est.fase;r.onchange=function(){est.fase=r.value;monta()}});
  $("nome").value=est.nome||"";$("nome").oninput=function(){est.nome=this.value.trim();conta()};
  $("imprimir").onclick=function(){print()};
  var lim=$("limpar"),tm;lim.onclick=function(){if(lim.dataset.c){delete lim.dataset.c;lim.textContent="Começar de novo";est.d[est.fase]=null;monta();return}lim.dataset.c=1;lim.textContent="Apagar tudo? Toque de novo";clearTimeout(tm);tm=setTimeout(function(){delete lim.dataset.c;lim.textContent="Começar de novo"},4000)};
  monta();
})();
</script>
${VIVO}
${rodape("../../")}`;
}
module.exports = { inicio, lista, SLUG_LISTA };
