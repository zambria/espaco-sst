/* Espaço SST — páginas de ferramentas
   Hub, calculadoras, calendário das NRs, comparador de revisões,
   checklists para baixar e banco de DDS.
   Dados: window.FERRAMENTAS (assets/ferramentas-dados.js).
   Utilidades compartilhadas: window.MELHORIAS (assets/melhorias.js).
   Sem essas globais, cada página avisa o que falta em vez de inventar dado. */
(function(){
"use strict";

var OFICIAL="https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/arquivos/normas-regulamentadoras";
var AVISO="Ferramenta de apoio ao estudo e ao planejamento: não substitui o texto oficial da norma nem a avaliação de profissional habilitado.";

/* ---------- helpers (MELHORIAS quando existir, senão locais) ---------- */
function M(){return window.MELHORIAS||{};}
function F(){return window.FERRAMENTAS||{};}
function escLocal(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function esc(s){return typeof M().esc==="function"?M().esc(s):escLocal(s);}
function normLocal(s){return String(s==null?"":s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function norm(s){return typeof M().norm==="function"?M().norm(s):normLocal(s);}
function dataBRLocal(iso){
  var p=String(iso||"").slice(0,10).split("-");
  return p.length===3?p[2]+"/"+p[1]+"/"+p[0]:String(iso||"");
}
function dataBR(iso){return typeof M().dataBR==="function"?M().dataBR(iso):dataBRLocal(iso);}
function main(){return document.getElementById("conteudo");}
function titulo(t){document.title=t+" | Espaço SST — SST na prática";}
function ehArray(x){return Object.prototype.toString.call(x)==="[object Array]";}
function ehObjeto(x){return x&&typeof x==="object"&&!ehArray(x);}
function primeiro(obj,chaves){
  if(!ehObjeto(obj))return undefined;
  for(var i=0;i<chaves.length;i++){if(obj[chaves[i]]!==undefined&&obj[chaves[i]]!==null)return obj[chaves[i]];}
  return undefined;
}
function listaDe(obj,chaves){
  if(ehArray(obj))return obj;
  var v=primeiro(obj,chaves);
  return ehArray(v)?v:[];
}
function numero(v){
  if(typeof v==="number")return v;
  if(v==null)return NaN;
  var s=String(v).trim().replace(/\s/g,"");
  if(!s)return NaN;
  if(s.indexOf(",")>-1)s=s.replace(/\./g,"").replace(",",".");
  return parseFloat(s);
}
function fmt(n,casas){
  if(!isFinite(n))return "—";
  return n.toLocaleString("pt-BR",{minimumFractionDigits:casas||0,maximumFractionDigits:casas==null?2:casas});
}
function fmtInteiro(n){return isFinite(n)?Math.round(n).toLocaleString("pt-BR"):"—";}
function slug(s){
  return norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"arquivo";
}
function hojeISO(){
  var d=new Date();
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
}
function parseData(v){
  if(!v)return null;
  var s=String(v).trim();
  var m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if(m)return m[1]+"-"+m[2]+"-"+m[3];
  m=s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if(m)return m[3]+"-"+m[2]+"-"+m[1];
  return null;
}
function diasAte(iso){
  var a=parseData(iso),b=hojeISO();
  if(!a)return null;
  return Math.round((Date.parse(a+"T12:00:00")-Date.parse(b+"T12:00:00"))/86400000);
}

/* fonte pode vir como texto, URL solta, {nome,url} ou lista dessas formas */
function fonteHtml(fonte,rotuloPadrao,urlPadrao){
  if(ehArray(fonte))return fonte.map(function(f){return fonteHtml(f,rotuloPadrao,urlPadrao);}).filter(Boolean).join(" · ");
  var nome=null,url=null;
  if(typeof fonte==="string"){
    if(/^https?:\/\//i.test(fonte))url=fonte;else nome=fonte;
  }else if(ehObjeto(fonte)){
    nome=primeiro(fonte,["nome","titulo","rotulo","texto","descricao"]);
    url=primeiro(fonte,["url","link","href"]);
  }
  if(!nome&&!url){nome=rotuloPadrao;url=urlPadrao;}
  if(!nome&&!url)return "";
  if(url)return '<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(nome||url)+' ↗</a>';
  return esc(nome);
}
function blocoFonte(obj,rotuloPadrao,urlPadrao){
  var fonte=ehObjeto(obj)?primeiro(obj,["fonte","fontes","fonteOficial"]):null;
  var url=ehObjeto(obj)?primeiro(obj,["urlFonte","fonteUrl","url","link"]):null;
  /* com fonte própria, não empresta a URL padrão: nome sem link fica sem link */
  var html=fonte?fonteHtml(fonte,null,url):fonteHtml(null,rotuloPadrao,url||urlPadrao);
  return html?'<p class="meta">Fonte: '+html+'</p>':"";
}
function notasHtml(obj,tituloNotas){
  if(!ehObjeto(obj))return "";
  var notas=listaDe(obj,["notas","observacoes"]);
  var unidade=typeof obj.unidade==="string"?obj.unidade:"";
  if(!notas.length&&!unidade)return "";
  return '<details><summary>'+esc(tituloNotas||"Notas e observações")+'</summary>'+
  (unidade?'<p>'+esc(unidade)+'</p>':"")+
  (notas.length?'<ul class="pontos">'+notas.map(function(n){return '<li>'+esc(n)+'</li>';}).join("")+'</ul>':"")+
  '</details>';
}
function avisoHtml(extra){
  return '<div class="pegadinha"><strong>⚠️ Atenção</strong>'+esc(AVISO)+(extra?" "+esc(extra):"")+'</div>';
}
function vazioHtml(oQue){
  return '<div class="cartao"><h3>'+esc(oQue)+' ainda não carregado</h3>'+
  '<p>Esta parte depende da base de dados das ferramentas, que não foi carregada nesta visita. '+
  'Recarregue a página; se continuar assim, o conteúdo ainda está sendo preparado.</p></div>';
}

/* ---------- estilo próprio (escopado, sobre as classes do site) ---------- */
function garantirEstilo(){
  if(document.getElementById("pf-estilo"))return;
  var st=document.createElement("style");
  st.id="pf-estilo";
  st.textContent=
  ".pf-abas{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}"+
  ".pf-abas .botao{padding:8px 16px}"+
  ".pf-abas .botao[aria-selected='true']{background:var(--verde-escuro);color:#fff;border-color:var(--verde-escuro)}"+
  ".pf-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin:14px 0}"+
  ".pf-campo label{display:block;font-weight:700;margin-bottom:4px}"+
  ".pf-campo .ajuda{display:block;font-weight:400;color:var(--tinta-suave);font-size:13.5px;margin-top:3px}"+
  ".pf-campo input,.pf-campo select{width:100%;padding:11px 14px;font:inherit;background:#fff;"+
  "border:1.5px solid var(--linha);border-radius:12px}"+
  ".pf-campo input:focus,.pf-campo select:focus{border-color:var(--verde);outline:none;box-shadow:0 0 0 3px var(--verde-claro)}"+
  ".pf-resultado{margin-top:14px}"+
  ".pf-resultado .feedback{margin:0}"+
  ".pf-grande{font-size:22px;font-weight:800;color:var(--verde-escuro)}"+
  ".pf-tabela{border-collapse:collapse;width:100%;margin:10px 0;font-size:15px}"+
  ".pf-tabela th,.pf-tabela td{border:1px solid var(--linha);padding:8px 10px;text-align:left;vertical-align:top}"+
  ".pf-tabela th{background:var(--verde-claro)}"+
  ".pf-formula{background:var(--verde-claro);border-radius:10px;padding:10px 14px;font-size:15px;margin:10px 0}"+
  ".pf-acoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}"+
  ".pf-comp{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}"+
  ".pf-comp>div{border:1px solid var(--linha);border-radius:var(--raio);padding:14px 16px;background:#fff}"+
  ".pf-comp .antes{background:var(--erro-suave)}"+
  ".pf-comp .depois{background:var(--verde-claro)}"+
  ".pf-comp h4{margin:0 0 6px}"+
  "@media(max-width:640px){.pf-comp{grid-template-columns:1fr}}"+
  ".pf-tempo{border-left:3px solid var(--linha);margin:16px 0 16px 6px;padding-left:20px;display:grid;gap:14px}"+
  ".pf-tempo .cartao{position:relative;margin:0}"+
  ".pf-tempo .cartao::before{content:'';position:absolute;left:-29px;top:22px;width:13px;height:13px;"+
  "border-radius:50%;background:var(--verde);border:3px solid var(--papel)}"+
  ".pf-destaque{border:2px solid var(--ambar)!important;background:var(--ambar-suave)}"+
  ".pf-passado{opacity:.72}"+
  ".pf-selo{display:inline-block;background:var(--ambar);color:#231a00;font-weight:800;font-size:12.5px;"+
  "border-radius:999px;padding:2px 10px;margin-left:8px;vertical-align:middle}"+
  "@media print{.pf-acoes,.pf-abas,.pf-sem-imprimir{display:none!important}"+
  "main.pf-so-alvo>*{display:none!important}main.pf-so-alvo>.pf-alvo{display:block!important}}";
  document.head.appendChild(st);
}
function cartaoLink(href,t,p,extra){
  return '<a class="cartao" href="'+href+'"><h3>'+t+'</h3><p>'+p+'</p>'+(extra||"")+'</a>';
}

/* ---------- baixar / imprimir (MELHORIAS ou fallback local) ---------- */
function baixarLocal(nome,texto){
  var blob=new Blob([texto],{type:"text/plain;charset=utf-8"});
  var url=URL.createObjectURL(blob);
  var a=document.createElement("a");
  a.href=url;a.download=nome;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(url);},2000);
}
function baixarArquivo(nome,texto){
  var fn=M().baixarArquivo;
  if(typeof fn==="function"){
    try{
      var params=String(fn).match(/^[^(]*\(([^)]*)\)/);
      var nomes=params?params[1].split(",").map(function(p){return p.trim();}):[];
      if(/texto|conteudo|content/i.test(nomes[0]||"")&&/nome|arquivo|filename/i.test(nomes[1]||"")){
        fn(texto,nome);
      }else{
        fn(nome,texto);
      }
      return;
    }catch(e){/* cai para o download local */}
  }
  baixarLocal(nome,texto);
}
function imprimirElemento(el){
  var fn=M().imprimir;
  if(typeof fn==="function"){
    try{
      var params=String(fn).match(/^[^(]*\(([^)]*)\)/);
      var primeiroParam=params?params[1].split(",")[0].trim():"";
      if(primeiroParam&&/elemento|el|no|node/i.test(primeiroParam)&&el)fn(el);
      else if(primeiroParam&&/seletor|selector|id/i.test(primeiroParam)&&el&&el.id)fn("#"+el.id);
      else fn();
      return;
    }catch(e){/* cai para a impressão local */}
  }
  var m=main();
  if(el&&m&&el.parentNode===m){
    el.classList.add("pf-alvo");m.classList.add("pf-so-alvo");
    var limpar=function(){el.classList.remove("pf-alvo");m.classList.remove("pf-so-alvo");};
    window.addEventListener("afterprint",limpar,{once:true});
    setTimeout(limpar,3000);
  }
  window.print();
}
function textoChecklistLocal(c){
  var linhas=[c.titulo||"Checklist",""];
  if(c.descricao)linhas.push(c.descricao,"");
  itensTexto(c.itens).forEach(function(item){linhas.push("[ ] "+item);});
  linhas.push("","Espaço SST — SST na prática");
  return linhas.join("\n");
}
function textoDDSLocal(d){
  var linhas=["DDS — "+(d.tema||d.titulo||"Tema"),""];
  if(d.nr)linhas.push("Norma relacionada: "+rotuloNR(d.nr),"");
  roteiroTexto(d).forEach(function(passo,i){linhas.push((i+1)+". "+passo);});
  linhas.push("","Espaço SST — SST na prática");
  return linhas.join("\n");
}
function textoVia(fnNome,obj,fallback){
  var fn=M()[fnNome];
  if(typeof fn==="function"){
    try{
      var t=fn(obj);
      if(typeof t==="string"&&t.trim())return t;
    }catch(e){/* usa o texto local */}
  }
  return fallback(obj);
}
function itensTexto(itens){
  return (ehArray(itens)?itens:[]).map(function(item){
    if(typeof item==="string")return item;
    if(ehObjeto(item))return String(primeiro(item,["texto","item","titulo","descricao","passo"])||"");
    return String(item==null?"":item);
  }).filter(Boolean);
}
function roteiroTexto(d){
  var r=primeiro(d,["roteiro","passos","itens","topicos"]);
  return itensTexto(r);
}
function rotuloNR(nr){
  if(nr==null||nr==="")return "";
  var s=String(nr).trim();
  if(/\se\s/i.test(s))return s; /* ex.: "NR-10 e NR-12" */
  return /^nr[-\s]?\d/i.test(s)?s.toUpperCase().replace(/^NR\s*/,"NR-"):"NR-"+s;
}

/* ---------- hub ---------- */
function paginaFerramentas(){
  garantirEstilo();
  titulo("Ferramentas de SST");
  var m=main();if(!m)return;
  var f=F();
  var nCheck=listaDe(f,["checklists"]).length;
  var nDDS=listaDe(f,["dds","bancoDDS","temasDDS"]).length;
  var nCal=listaDe(f,["calendario"]).length;
  var nComp=listaDe(f,["comparador","revisoes"]).length;
  m.innerHTML=
  '<h1>🧰 Ferramentas de SST</h1>'+
  '<p class="lead">Para usar no estudo e no planejamento: dimensionar SESMT e CIPA, estimar multa, '+
  'calcular taxas de frequência e gravidade, acompanhar prazos das NRs, comparar revisões, '+
  'baixar checklists e preparar o DDS do dia.</p>'+
  '<div id="pf-nr-do-dia"></div>'+
  '<div class="grade">'+
    cartaoLink("#/calculadoras","🧮 Calculadoras de SST",
      "SESMT (NR-4), CIPA (NR-5), multa estimada (NR-28) e taxas TF/TG, com fórmula e fonte em cada uma.")+
    cartaoLink("#/calendario","🗓️ Calendário das NRs",
      "Vigências, prazos e marcos das normas em linha do tempo, com destaque para o que vem aí.",
      nCal?'<p class="contagem">'+nCal+' marcos cadastrados</p>':"")+
    cartaoLink("#/checklists","✅ Checklists para baixar",
      "Listas de verificação prontas para baixar em texto ou imprimir e levar para a área.",
      nCheck?'<p class="contagem">'+nCheck+' checklists</p>':"")+
    cartaoLink("#/comparador","🔀 Comparador de revisões",
      "O que mudou nas NRs: texto anterior e texto atual lado a lado, com a fonte de cada alteração.",
      nComp?'<p class="contagem">'+nComp+' revisões comparadas</p>':"")+
    cartaoLink("#/dds","🗣️ Banco de DDS",
      "Tema do dia e roteiros de Diálogo Diário de Segurança de 5 minutos, prontos para baixar.",
      nDDS?'<p class="contagem">'+nDDS+' temas</p>':"")+
    cartaoLink("#/siglas","🔤 Glossário de siglas",
      "PGR, GRO, PCMSO, CIPA, ASO... as siglas da área explicadas em uma frase cada.")+
    cartaoLink("#/equipamentos","🦺 Consulta de CA e equipamentos",
      "EPIs com Certificado de Aprovação (CA) para conhecer e comparar — a compra é no distribuidor.")+
  '</div>'+
  avisoHtml();
  /* card da NR do dia, se a base de melhorias oferecer */
  var alvo=document.getElementById("pf-nr-do-dia");
  if(alvo&&typeof M().cartaoNRDoDia==="function"){
    try{
      var cartao=M().cartaoNRDoDia();
      if(typeof cartao==="string"&&cartao.trim())alvo.innerHTML=cartao;
      else if(cartao&&cartao.nodeType===1)alvo.appendChild(cartao);
    }catch(e){alvo.innerHTML="";}
  }
  if(typeof M().ligarGlossario==="function"){try{M().ligarGlossario(m);}catch(e){}}
}

/* ---------- leitura defensiva das tabelas de dimensionamento ----------
   Formato assumido (aceita variações de nome de campo):
   calculadoras.sesmt / .cipa = {
     fonte, urlFonte, nota?,
     faixas: [ { min, max, graus: { "1": {tecnico, engenheiro, ...}, ... } } ]
   }
   Também aceita: tabela/linhas no lugar de faixas; grau1..grau4 ou "1".."4"
   na própria faixa; lista por grau em sesmt["1"] etc.; faixa como texto
   ("101 a 250", "acima de 5.000"); valores como lista na ordem dos cargos. */
function faixaMinMax(linha){
  var min=numero(primeiro(linha,["min","minimo","empregadosMin","de","inicio","faixaMin"]));
  var max=numero(primeiro(linha,["max","maximo","empregadosMax","ate","fim","faixaMax"]));
  var texto=primeiro(linha,["faixa","faixaEmpregados","empregados","intervalo","porte"]);
  if((!isFinite(min)||!isFinite(max))&&typeof texto==="string"){
    var nums=texto.replace(/\./g,"").match(/\d+/g);
    if(nums&&nums.length>=2){min=parseInt(nums[0],10);max=parseInt(nums[1],10);}
    else if(nums&&nums.length===1){
      if(/acima|mais|superior|\+/i.test(texto)){min=parseInt(nums[0],10);max=Infinity;}
      else if(/ate|até|menos/i.test(texto)){min=0;max=parseInt(nums[0],10);}
    }
  }
  if(!isFinite(max)&&(linha.acimaDe!==undefined||linha.maisDe!==undefined)){
    min=numero(primeiro(linha,["acimaDe","maisDe"]));max=Infinity;
  }
  return {min:min,max:max};
}
function linhasDimensionamento(dados){
  if(!dados)return [];
  var linhas=[];
  function empurrar(linha,grauFixo){
    if(ehArray(linha)){
      /* [min, max, valores] */
      linhas.push({min:numero(linha[0]),max:numero(linha[1]),grau:grauFixo,valores:linha[2],bruto:linha});
      return;
    }
    if(!ehObjeto(linha))return;
    var fm=faixaMinMax(linha);
    var grau=grauFixo!=null?grauFixo:primeiro(linha,["grau","grauRisco","grauDeRisco"]);
    linhas.push({min:fm.min,max:fm.max,grau:grau!=null?numero(grau):null,bruto:linha});
  }
  if(ehArray(dados)){dados.forEach(function(l){empurrar(l,null);});return linhas;}
  var lista=listaDe(dados,["faixas","tabela","linhas","dimensionamento","quadro","registros"]);
  if(lista.length){lista.forEach(function(l){empurrar(l,null);});return linhas;}
  var porGrau=primeiro(dados,["graus","porGrau","grausDeRisco"]);
  var fonte=ehObjeto(porGrau)?porGrau:dados;
  [1,2,3,4].forEach(function(g){
    var arr=fonte[g]||fonte["grau"+g]||fonte["grau "+g];
    if(ehArray(arr))arr.forEach(function(l){empurrar(l,g);});
  });
  return linhas;
}
function valoresDaLinha(linha,grau){
  if(linha.valores!==undefined)return linha.valores;
  var b=linha.bruto||{};
  var graus=primeiro(b,["graus","porGrau","valoresPorGrau"]);
  if(ehObjeto(graus)){
    var v=graus[grau]||graus["grau"+grau]||graus["grau "+grau];
    if(v!==undefined)return v;
  }
  if(b[grau]!==undefined)return b[grau];
  if(b["grau"+grau]!==undefined)return b["grau"+grau];
  if(ehArray(b.valores))return b.valores[grau-1];
  if(ehObjeto(b.valores))return b.valores;
  return b; /* os próprios campos da linha */
}
function buscarFaixa(linhas,grau,empregados){
  var candidatas=linhas.filter(function(l){
    return isFinite(l.min)&&(l.grau==null||l.grau===grau);
  }).sort(function(a,b){return a.min-b.min;});
  if(!candidatas.length)return {estado:"sem-dados"};
  for(var i=0;i<candidatas.length;i++){
    var l=candidatas[i];
    var max=isFinite(l.max)?l.max:Infinity;
    if(empregados>=l.min&&empregados<=max)return {estado:"ok",linha:l};
  }
  if(empregados<candidatas[0].min)return {estado:"abaixo",primeira:candidatas[0]};
  return {estado:"acima",ultima:candidatas[candidatas.length-1]};
}
function rotuloFaixa(linha){
  if(!linha)return "";
  if(!isFinite(linha.max))return "acima de "+fmtInteiro(linha.min-1)+" empregados";
  return "de "+fmtInteiro(linha.min)+" a "+fmtInteiro(linha.max)+" empregados";
}
var CARGOS_SESMT=[
  ["Técnico de Segurança do Trabalho",["tecnico","tecnicos","tecnicoSeguranca","tecnicoDeSeguranca","tecnicoSegurancaTrabalho","tst"]],
  ["Engenheiro de Segurança do Trabalho",["engenheiro","engenheiros","engenheiroSeguranca","engenheiroDeSeguranca","est"]],
  ["Auxiliar/Técnico de Enfermagem do Trabalho",["auxiliarEnfermagem","auxiliarTecnicoEnfermagem","auxiliarDeEnfermagem","tecnicoEnfermagem","auxiliar","auxiliares"]],
  ["Enfermeiro do Trabalho",["enfermeiro","enfermeiros","enfermeiroTrabalho","enfermeiroDoTrabalho"]],
  ["Médico do Trabalho",["medico","medicos","medicoTrabalho","medicoDoTrabalho"]]
];
var CARGOS_CIPA=[
  ["Membros efetivos",["efetivos","efetivo","titulares","titular","membrosEfetivos"]],
  ["Membros suplentes",["suplentes","suplente","membrosSuplentes"]],
  ["Total de membros",["total","membros","totalMembros","quantidade"]]
];
function tabelaValores(valores,cargos){
  var linhas=[];
  if(ehArray(valores)){
    cargos.forEach(function(cargo,i){
      if(valores[i]!==undefined&&valores[i]!==null&&valores[i]!=="")linhas.push([cargo[0],valores[i]]);
    });
  }else if(ehObjeto(valores)){
    var usados={};
    cargos.forEach(function(cargo){
      var v=primeiro(valores,cargo[1]);
      if(v!==undefined&&v!==""){
        linhas.push([cargo[0],v]);
        cargo[1].forEach(function(k){usados[k]=true;});
      }
    });
    if(!linhas.length){
      Object.keys(valores).forEach(function(k){
        if(["min","max","grau","faixa","nota","observacao","fonte"].indexOf(k)>-1)return;
        var v=valores[k];
        if(typeof v==="number"||typeof v==="string"){
          linhas.push([k.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/^./,function(c){return c.toUpperCase();}),v]);
        }
      });
    }
  }else if(valores!==undefined&&valores!==null&&valores!==""){
    linhas.push(["Dimensionamento",valores]);
  }
  if(!linhas.length)return "";
  return '<table class="pf-tabela"><thead><tr><th scope="col">Profissional / membro</th>'+
  '<th scope="col">Quantidade</th></tr></thead><tbody>'+
  linhas.map(function(l){
    var v=typeof l[1]==="number"?fmtInteiro(l[1]):String(l[1]);
    return '<tr><td>'+esc(l[0])+'</td><td><strong>'+esc(v)+'</strong></td></tr>';
  }).join("")+'</tbody></table>';
}
function notaDe(obj){
  var n=ehObjeto(obj)?primeiro(obj,["nota","observacao","observacoes","aviso"]):null;
  return n?'<p>'+esc(n)+'</p>':"";
}

/* ---------- calculadoras ---------- */
function campoGrau(id,rotulo){
  return '<div class="pf-campo"><label for="'+id+'">'+rotulo+'</label>'+
  '<select id="'+id+'" name="'+id+'">'+
  [1,2,3,4].map(function(g){return '<option value="'+g+'">Grau de risco '+g+'</option>';}).join("")+
  '</select><span class="ajuda">Conforme o enquadramento da atividade (CNAE) na norma.</span></div>';
}
function campoNumero(id,rotulo,ajuda,min,passo){
  return '<div class="pf-campo"><label for="'+id+'">'+rotulo+'</label>'+
  '<input id="'+id+'" name="'+id+'" type="number" min="'+(min==null?0:min)+'" step="'+(passo||1)+'" inputmode="numeric">'+
  (ajuda?'<span class="ajuda">'+ajuda+'</span>':"")+'</div>';
}
function secaoCalculadora(id,nr,tituloSec,descricao,formHtml,fonteObj,fonteRotulo,extraAviso){
  return '<section class="cartao" id="pf-painel-'+id+'" role="tabpanel" aria-labelledby="pf-aba-'+id+'">'+
  '<span class="nr-num">'+nr+'</span><h2 style="margin-top:.4em">'+tituloSec+'</h2>'+
  '<p>'+descricao+'</p>'+formHtml+
  '<div class="pf-resultado" id="pf-resultado-'+id+'" aria-live="polite"></div>'+
  notasHtml(fonteObj,"Notas da tabela e observações")+
  blocoFonte(fonteObj,fonteRotulo,OFICIAL)+avisoHtml(extraAviso)+'</section>';
}
function resultadoHtml(html){return '<div class="feedback bom">'+html+'</div>';}
function erroHtml(msg){return '<div class="feedback ruim">'+esc(msg)+'</div>';}

/* formato matricial da base real:
   { faixas:[{rotulo,min,max,adicional?}],
     graus:[ {grau, profissionais:[{nome,valores[],tempoParcial[],substituivel[]}]}   (SESMT)
             | {grau, efetivos[], suplentes[]} ] }                                    (CIPA)
   valores na mesma ordem das faixas; a última faixa pode ser "adicional"
   (acréscimo por grupo acima do teto, somado à faixa anterior). */
function dimensionamentoMatricial(dados,grau,empregados,ehCipa){
  if(!ehObjeto(dados)||!ehArray(dados.faixas)||!ehArray(dados.graus))return null;
  var linhaGrau=dados.graus.filter(function(g){return numero(g.grau)===grau;})[0];
  if(!linhaGrau)return null;
  var idx=-1;
  for(var i=0;i<dados.faixas.length;i++){
    var f=dados.faixas[i];
    if(empregados>=f.min&&(f.max==null||empregados<=f.max)){idx=i;break;}
  }
  if(idx<0){
    return resultadoHtml('<p class="pf-grande">Fora das faixas da tabela</p>'+
    '<p>Com '+fmtInteiro(empregados)+' empregados, o estabelecimento fica abaixo da primeira faixa '+
    'da tabela ('+esc(dados.faixas[0].rotulo||rotuloFaixa(dados.faixas[0]))+'). Isso não dispensa, por si só, '+
    'as demais obrigações da norma — confira as regras de constituição, designação e exceções no texto oficial.</p>');
  }
  var faixa=dados.faixas[idx];
  var grupos=1,baseIdx=idx,explicacao="";
  if(faixa.adicional&&idx>0){
    baseIdx=idx-1;
    var teto=dados.faixas[baseIdx].max;
    var excesso=empregados-teto;
    if(ehCipa){
      grupos=Math.ceil(excesso/2500);
      explicacao="Faixa "+esc(dados.faixas[baseIdx].rotulo)+" acrescida de "+grupos+
        (grupos===1?" grupo":" grupos")+" de 2.500 empregados acima de "+fmtInteiro(teto)+".";
    }else{
      grupos=excesso<=2000?0:Math.ceil((excesso-2000)/4000);
      explicacao="Faixa "+esc(dados.faixas[baseIdx].rotulo)+" acrescida do dimensionamento de "+grupos+
        (grupos===1?" grupo":" grupos")+" de 4.000 ou fração acima de 2.000 empregados além de "+fmtInteiro(teto)+".";
    }
  }
  function total(valores){
    if(!ehArray(valores))return 0;
    var base=numero(valores[baseIdx])||0;
    if(baseIdx===idx)return base;
    return base+grupos*(numero(valores[idx])||0);
  }
  var cabecalho='<p>Grau de risco <strong>'+grau+'</strong> · '+fmtInteiro(empregados)+
    ' empregados · faixa '+esc(faixa.rotulo||rotuloFaixa(faixa))+'</p>'+
    (explicacao?'<p>'+explicacao+'</p>':"");
  if(ehCipa){
    var efetivos=total(linhaGrau.efetivos),suplentes=total(linhaGrau.suplentes);
    if(!efetivos&&!suplentes){
      return resultadoHtml(cabecalho+'<p class="pf-grande">Sem CIPA nesta faixa</p>'+
      '<p>O Quadro I da NR-5 não prevê comissão para esse porte e grau de risco. A norma prevê, '+
      'nesse caso, a nomeação de um representante entre os empregados para auxiliar nas ações de '+
      'prevenção (o MEI é dispensado dessa nomeação) — confira as condições no texto oficial.</p>');
    }
    return resultadoHtml(cabecalho+
    '<table class="pf-tabela"><thead><tr><th scope="col">Membros</th><th scope="col">Por bancada</th><th scope="col">Total da comissão</th></tr></thead><tbody>'+
    '<tr><td>Efetivos</td><td><strong>'+fmtInteiro(efetivos)+'</strong></td><td>'+fmtInteiro(efetivos*2)+'</td></tr>'+
    '<tr><td>Suplentes</td><td><strong>'+fmtInteiro(suplentes)+'</strong></td><td>'+fmtInteiro(suplentes*2)+'</td></tr>'+
    '</tbody></table>'+
    '<p>A CIPA é paritária: o mesmo número de representantes dos empregados (eleitos) e do empregador (designados).</p>');
  }
  var profissionais=listaDe(linhaGrau,["profissionais","cargos"]);
  if(!profissionais.length)return null;
  var linhas=profissionais.map(function(p){
    var qtd=total(p.valores);
    var obs=[];
    if(ehArray(p.tempoParcial)&&p.tempoParcial[baseIdx]&&qtd>0)obs.push("tempo parcial (*)");
    if(ehArray(p.substituivel)&&p.substituivel[baseIdx]&&qtd>0)obs.push("substituível (***)");
    return {nome:p.nome||p.id,qtd:qtd,obs:obs.join(" · ")};
  });
  var algum=linhas.some(function(l){return l.qtd>0;});
  return resultadoHtml(cabecalho+
  (algum?"":'<p class="pf-grande">Nenhum profissional exigido nesta faixa</p>'+
    '<p>O Anexo II da NR-4 não exige profissional de SESMT para esse porte e grau de risco, '+
    'sem prejuízo das modalidades regionalizada, estadual e compartilhada previstas na norma.</p>')+
  '<table class="pf-tabela"><thead><tr><th scope="col">Profissional</th><th scope="col">Quantidade mínima</th></tr></thead><tbody>'+
  linhas.map(function(l){
    return '<tr><td>'+esc(l.nome)+'</td><td><strong>'+fmtInteiro(l.qtd)+'</strong>'+
    (l.obs?' <span class="contagem">('+esc(l.obs)+')</span>':"")+'</td></tr>';
  }).join("")+'</tbody></table>');
}
function ligarDimensionamento(prefixo,dados,cargos,nomeTabela){
  var form=document.getElementById("pf-form-"+prefixo);
  var saida=document.getElementById("pf-resultado-"+prefixo);
  if(!form||!saida)return;
  var linhas=linhasDimensionamento(dados);
  function calcular(ev){
    if(ev)ev.preventDefault();
    var grau=numero(document.getElementById("pf-"+prefixo+"-grau").value);
    var empregados=numero(document.getElementById("pf-"+prefixo+"-empregados").value);
    if(!isFinite(empregados)||empregados<1){
      saida.innerHTML=erroHtml("Informe o número de empregados (pelo menos 1) para dimensionar.");
      return;
    }
    var matricial=dimensionamentoMatricial(dados,grau,empregados,prefixo==="cipa");
    if(matricial){saida.innerHTML=matricial;return;}
    var achado=buscarFaixa(linhas,grau,empregados);
    if(achado.estado==="sem-dados"){
      saida.innerHTML=erroHtml("A tabela de "+nomeTabela+" não foi carregada nesta visita, então não dá para dimensionar com segurança. Recarregue a página ou consulte o texto oficial da norma.");
      return;
    }
    if(achado.estado==="abaixo"){
      saida.innerHTML=resultadoHtml(
        '<p class="pf-grande">Fora das faixas da tabela</p>'+
        '<p>Com '+fmtInteiro(empregados)+' empregados, o estabelecimento fica abaixo da primeira faixa '+
        'da tabela de '+nomeTabela+' ('+rotuloFaixa(achado.primeira)+'). Isso não dispensa, por si só, '+
        'as demais obrigações da norma — confira as regras de constituição, designação e exceções no texto oficial.</p>');
      return;
    }
    var linha=achado.estado==="acima"?achado.ultima:achado.linha;
    var tabela=tabelaValores(valoresDaLinha(linha,grau),cargos);
    if(!tabela){
      saida.innerHTML=erroHtml("A faixa foi localizada, mas a tabela carregada não traz os valores para o grau de risco "+grau+". Confira o texto oficial da norma.");
      return;
    }
    saida.innerHTML=resultadoHtml(
      '<p>Grau de risco <strong>'+grau+'</strong> · '+fmtInteiro(empregados)+' empregados · faixa '+rotuloFaixa(linha)+'</p>'+
      tabela+
      (achado.estado==="acima"
        ?'<p><strong>Atenção:</strong> o número de empregados passa da maior faixa da tabela carregada. '+
         'Mostramos a maior faixa como referência; para portes acima dela a norma prevê acréscimos — confira o texto oficial antes de fechar o dimensionamento.</p>'
        :"")+
      notaDe(linha.bruto)+notaDe(valoresDaLinha(linha,grau)));
  }
  form.addEventListener("submit",calcular);
  form.addEventListener("change",function(){
    if(document.getElementById("pf-"+prefixo+"-empregados").value)calcular();
  });
}

/* multa NR-28: aceita tabela de linhas {tipo, grau, min, max, ufirMin, ufirMax},
   ou multa[tipo][grau] = [{min,max,ufirMin,ufirMax}], ou tipos:[{id,nome,graus:[...]}] */
function linhasMulta(dados){
  if(!dados)return [];
  var linhas=[];
  function empurrar(linha,tipoFixo,grauFixo){
    if(!ehObjeto(linha))return;
    var fm=faixaMinMax(linha);
    var tipo=tipoFixo!=null?tipoFixo:primeiro(linha,["tipo","tipoInfracao","area","natureza"]);
    var grau=grauFixo!=null?grauFixo:primeiro(linha,["grau","grauInfracao","infracao","nivel"]);
    var vMin=numero(primeiro(linha,["ufirMin","minUFIR","ufirMinimo","valorMinUFIR","multaMin","minimoUFIR"]));
    var vMax=numero(primeiro(linha,["ufirMax","maxUFIR","ufirMaximo","valorMaxUFIR","multaMax","maximoUFIR"]));
    var valores=primeiro(linha,["valoresUFIR","ufir","valores","multaUFIR","faixaUFIR"]);
    if(ehArray(valores)&&valores.length>=2){
      if(!isFinite(vMin))vMin=numero(valores[0]);
      if(!isFinite(vMax))vMax=numero(valores[1]);
    }else if(ehObjeto(valores)){
      if(!isFinite(vMin))vMin=numero(primeiro(valores,["min","minimo"]));
      if(!isFinite(vMax))vMax=numero(primeiro(valores,["max","maximo"]));
    }else if(typeof valores==="string"){
      var nums=valores.replace(/\./g,"").match(/\d+(?:,\d+)?/g);
      if(nums&&nums.length>=2){vMin=numero(nums[0]);vMax=numero(nums[1]);}
    }
    if(!isFinite(vMin)&&isFinite(numero(linha.minimo)))vMin=numero(linha.minimo);
    if(!isFinite(vMax)&&isFinite(numero(linha.maximo)))vMax=numero(linha.maximo);
    linhas.push({tipo:tipo==null?null:String(tipo),grau:grau==null?null:String(grau),
      min:fm.min,max:fm.max,ufirMin:vMin,ufirMax:vMax,bruto:linha});
  }
  if(ehArray(dados)){dados.forEach(function(l){empurrar(l,null,null);});return linhas;}
  /* formato matricial da base real: faixas + seguranca/medicina {I1:[[min,max],...]} */
  if(ehArray(dados.faixas)&&(ehObjeto(dados.seguranca)||ehObjeto(dados.medicina))){
    [["S",dados.seguranca],["M",dados.medicina]].forEach(function(par){
      if(!ehObjeto(par[1]))return;
      Object.keys(par[1]).forEach(function(grau){
        (par[1][grau]||[]).forEach(function(valores,i){
          var faixa=dados.faixas[i];
          if(!faixa||!ehArray(valores))return;
          linhas.push({tipo:par[0],grau:grau,min:numero(faixa.min),
            max:faixa.max==null?Infinity:numero(faixa.max),
            ufirMin:numero(valores[0]),ufirMax:numero(valores[1]),bruto:faixa});
        });
      });
    });
    return linhas;
  }
  var lista=listaDe(dados,["tabela","linhas","gradacao","registros"]);
  if(lista.length){lista.forEach(function(l){empurrar(l,null,null);});return linhas;}
  var tipos=listaDe(dados,["tipos","areas"]);
  if(tipos.length){
    tipos.forEach(function(t){
      var tipoId=primeiro(t,["id","codigo","tipo","nome"]);
      var graus=listaDe(t,["graus","infracoes","niveis"]);
      if(graus.length){
        graus.forEach(function(g){
          var grauId=primeiro(g,["grau","id","codigo","nome"]);
          listaDe(g,["faixas","tabela","linhas"]).forEach(function(l){empurrar(l,tipoId,grauId);});
        });
      }else{
        listaDe(t,["faixas","tabela","linhas"]).forEach(function(l){empurrar(l,tipoId,null);});
      }
    });
    return linhas;
  }
  Object.keys(dados).forEach(function(tipo){
    if(!ehObjeto(dados[tipo])&&!ehArray(dados[tipo]))return;
    if(ehArray(dados[tipo])){dados[tipo].forEach(function(l){empurrar(l,tipo,null);});return;}
    Object.keys(dados[tipo]).forEach(function(grau){
      var arr=dados[tipo][grau];
      if(ehArray(arr))arr.forEach(function(l){empurrar(l,tipo,grau);});
    });
  });
  return linhas;
}
function mesmoTipo(a,b){
  if(a==null||b==null)return true;
  var x=norm(a),y=norm(b);
  if(x===y)return true;
  var inicial=function(s){return s.charAt(0);};
  if((x==="s"||x.indexOf("seguranca")>-1)&&(y==="s"||y.indexOf("seguranca")>-1))return true;
  if((x==="m"||x.indexOf("medicina")>-1)&&(y==="m"||y.indexOf("medicina")>-1))return true;
  return inicial(x)===inicial(y)&&x.length<3&&y.length<3;
}
function mesmoGrauInfracao(a,b){
  if(a==null||b==null)return true;
  var digitos=function(s){var m=String(s).match(/\d+/);return m?m[0]:norm(s);};
  return digitos(a)===digitos(b);
}
function opcoesMulta(linhas){
  var tipos=[],graus=[];
  linhas.forEach(function(l){
    if(l.tipo&&tipos.indexOf(l.tipo)<0)tipos.push(l.tipo);
    if(l.grau&&graus.indexOf(l.grau)<0)graus.push(l.grau);
  });
  if(!tipos.length)tipos=["S","M"];
  if(!graus.length)graus=["I1","I2","I3","I4"];
  return {tipos:tipos,graus:graus};
}
function rotuloTipoMulta(t){
  var n=norm(t);
  if(n==="s"||n.indexOf("seguranca")>-1)return "Segurança do Trabalho";
  if(n==="m"||n.indexOf("medicina")>-1)return "Medicina do Trabalho";
  return String(t);
}
function rotuloGrauMulta(g){
  var m=String(g).match(/\d+/);
  return m?"Infração grau I"+m[0]:String(g);
}

function paginaCalculadoras(){
  garantirEstilo();
  titulo("Calculadoras de SST");
  var m=main();if(!m)return;
  var calc=(F().calculadoras)||{};
  var sesmt=calc.sesmt||calc.SESMT||null;
  var cipa=calc.cipa||calc.CIPA||null;
  var multa=calc.multaNr28||calc.multa||calc.NR28||calc.nr28||null;
  var tfTg=calc.tfTg||calc.tftg||calc.taxas||{};
  var linhasM=linhasMulta(multa);
  var opcoes=opcoesMulta(linhasM);
  var ufirPadrao=ehObjeto(multa)?primeiro(multa,["ufirPadrao","valorUfir","valorUFIR","ufir"]):null;
  if(ehObjeto(ufirPadrao))ufirPadrao=primeiro(ufirPadrao,["valor","padrao"]);

  var formSesmt='<form id="pf-form-sesmt"><div class="pf-form">'+
    campoGrau("pf-sesmt-grau","Grau de risco da atividade")+
    campoNumero("pf-sesmt-empregados","Número de empregados","Total de empregados do estabelecimento.",1)+
    '</div><button class="botao" type="submit">Dimensionar o SESMT</button></form>';
  var formCipa='<form id="pf-form-cipa"><div class="pf-form">'+
    campoGrau("pf-cipa-grau","Grau de risco da atividade")+
    campoNumero("pf-cipa-empregados","Número de empregados","Total de empregados do estabelecimento.",1)+
    '</div><button class="botao" type="submit">Dimensionar a CIPA</button></form>';
  var formMulta='<form id="pf-form-multa"><div class="pf-form">'+
    '<div class="pf-campo"><label for="pf-multa-tipo">Tipo de infração</label>'+
    '<select id="pf-multa-tipo" name="pf-multa-tipo">'+
    opcoes.tipos.map(function(t){return '<option value="'+esc(t)+'">'+esc(rotuloTipoMulta(t))+'</option>';}).join("")+
    '</select></div>'+
    '<div class="pf-campo"><label for="pf-multa-grau">Grau da infração</label>'+
    '<select id="pf-multa-grau" name="pf-multa-grau">'+
    opcoes.graus.map(function(g){return '<option value="'+esc(g)+'">'+esc(rotuloGrauMulta(g))+'</option>';}).join("")+
    '</select><span class="ajuda">A gradação de cada item está no anexo da NR-28.</span></div>'+
    campoNumero("pf-multa-empregados","Número de empregados","Define a faixa da tabela de gradação.",1)+
    '<div class="pf-campo"><label for="pf-multa-reincidencia">Reincidência?</label>'+
    '<select id="pf-multa-reincidencia" name="pf-multa-reincidencia">'+
    '<option value="nao">Não</option><option value="sim">Sim, já houve autuação pelo mesmo item</option>'+
    '</select></div>'+
    '<div class="pf-campo"><label for="pf-multa-ufir">Valor da UFIR para conversão (R$)</label>'+
    '<input id="pf-multa-ufir" name="pf-multa-ufir" type="text" inputmode="decimal" '+
    (ufirPadrao!=null?'value="'+esc(String(ufirPadrao).replace(".",","))+'" ':"")+
    'placeholder="Ex.: 1,0641">'+
    '<span class="ajuda">Editável. A conversão é aproximada: confira o valor aplicável no auto de infração.</span></div>'+
    '</div><button class="botao" type="submit">Estimar a multa</button></form>';
  var formTf='<form id="pf-form-tftg"><div class="pf-form">'+
    campoNumero("pf-tftg-acidentes","Número de acidentes","Acidentes com lesão no período, pelo critério adotado.",0)+
    campoNumero("pf-tftg-perdidos","Dias perdidos","Dias de afastamento decorrentes dos acidentes.",0)+
    campoNumero("pf-tftg-debitados","Dias debitados","Dias debitados por incapacidade permanente ou morte, pela tabela aplicável.",0)+
    campoNumero("pf-tftg-horas","Horas-homem de exposição","Total de horas trabalhadas no período.",1)+
    '</div><button class="botao" type="submit">Calcular TF e TG</button></form>';

  m.innerHTML=
  '<p><a href="#/ferramentas">← Todas as ferramentas</a></p>'+
  '<h1>🧮 Calculadoras de SST</h1>'+
  '<p class="lead">Quatro contas do dia a dia da área, com a fórmula e a fonte mostradas em cada uma. '+
  'Use para estudar e planejar — a decisão final é sempre pelo texto oficial da norma.</p>'+
  '<div class="pf-abas" role="tablist" aria-label="Calculadoras">'+
  [["sesmt","SESMT · NR-4"],["cipa","CIPA · NR-5"],["multa","Multa · NR-28"],["tftg","Taxas TF/TG"]].map(function(aba,i){
    return '<button type="button" class="botao secundario" role="tab" id="pf-aba-'+aba[0]+
    '" aria-controls="pf-painel-'+aba[0]+'" aria-selected="'+(i===0?"true":"false")+'">'+aba[1]+'</button>';
  }).join("")+'</div>'+
  secaoCalculadora("sesmt","NR-4",(sesmt&&sesmt.titulo)||"Dimensionamento do SESMT",
    esc((sesmt&&sesmt.descricao)||"Informe o grau de risco e o número de empregados para ver a equipe mínima do Serviço Especializado em Segurança e em Medicina do Trabalho na faixa correspondente."),
    formSesmt,sesmt,"NR-4 — texto oficial no Ministério do Trabalho e Emprego")+
  secaoCalculadora("cipa","NR-5",(cipa&&cipa.titulo)||"Dimensionamento da CIPA",
    esc((cipa&&cipa.descricao)||"Informe o grau de risco e o número de empregados para ver quantos membros efetivos e suplentes a Comissão Interna de Prevenção de Acidentes e de Assédio deve ter na faixa correspondente."),
    formCipa,cipa,"NR-5 — texto oficial no Ministério do Trabalho e Emprego",
    "Confira na norma como os membros se dividem entre representantes dos empregados e do empregador.")+
  secaoCalculadora("multa","NR-28",(multa&&multa.titulo)||"Multa estimada",
    esc((multa&&multa.descricao)||"Estimativa pela tabela de gradação da NR-28: tipo e grau da infração e faixa de empregados definem a faixa em UFIR.")+
    " O valor final de um auto de infração depende da fiscalização e pode somar vários itens — trate o resultado como ordem de grandeza, não como valor devido.",
    formMulta,multa,"NR-28 — texto oficial no Ministério do Trabalho e Emprego",
    "Estimativa por item autuado; reincidência, embaraço à fiscalização e soma de infrações alteram o valor final.")+
  secaoCalculadora("tftg","TF/TG",(tfTg&&tfTg.titulo)||"Taxas de frequência e gravidade",
    esc((tfTg&&tfTg.descricao)||"Indicadores clássicos de acidentalidade do período.")+
    '<span class="pf-formula" style="display:block">'+
    esc(primeiro(tfTg,["formulaTF","formulaTf"])||(tfTg.tf&&tfTg.tf.formula)||"TF = (nº de acidentes × 1.000.000) ÷ horas-homem de exposição")+'<br>'+
    esc(primeiro(tfTg,["formulaTG","formulaTg"])||(tfTg.tg&&tfTg.tg.formula)||"TG = ((dias perdidos + dias debitados) × 1.000.000) ÷ horas-homem de exposição")+
    '</span>'+
    (ehArray(tfTg.diasDebitados)&&tfTg.diasDebitados.length
      ?'<details><summary>Quadro resumido de dias a debitar (NBR 14280)</summary>'+
       '<table class="pf-tabela"><thead><tr><th scope="col">Lesão</th><th scope="col">Dias debitados</th></tr></thead><tbody>'+
       tfTg.diasDebitados.map(function(d){
         return '<tr><td>'+esc(d.lesao||d.nome||"")+'</td><td>'+fmtInteiro(numero(d.dias))+'</td></tr>';
       }).join("")+'</tbody></table></details>'
      :""),
    formTf,tfTg,"Critérios de registro e cálculo de acidentes do trabalho (NBR 14280) e texto oficial das normas");

  /* abas */
  var abas=m.querySelectorAll(".pf-abas [role='tab']");
  function mostrar(id){
    abas.forEach(function(aba){
      var ativa=aba.id==="pf-aba-"+id;
      aba.setAttribute("aria-selected",String(ativa));
      var painel=document.getElementById("pf-painel-"+aba.id.replace("pf-aba-",""));
      if(painel)painel.hidden=!ativa;
    });
  }
  abas.forEach(function(aba){
    aba.addEventListener("click",function(){mostrar(aba.id.replace("pf-aba-",""));});
  });
  mostrar("sesmt");

  ligarDimensionamento("sesmt",sesmt,CARGOS_SESMT,"dimensionamento do SESMT (NR-4)");
  ligarDimensionamento("cipa",cipa,CARGOS_CIPA,"dimensionamento da CIPA (NR-5)");

  /* multa */
  var formM=document.getElementById("pf-form-multa");
  var saidaM=document.getElementById("pf-resultado-multa");
  function calcularMulta(ev){
    if(ev)ev.preventDefault();
    var tipo=document.getElementById("pf-multa-tipo").value;
    var grau=document.getElementById("pf-multa-grau").value;
    var empregados=numero(document.getElementById("pf-multa-empregados").value);
    var reincidencia=document.getElementById("pf-multa-reincidencia").value==="sim";
    var ufir=numero(document.getElementById("pf-multa-ufir").value);
    if(!isFinite(empregados)||empregados<1){
      saidaM.innerHTML=erroHtml("Informe o número de empregados (pelo menos 1) para localizar a faixa da tabela.");
      return;
    }
    if(!linhasM.length){
      saidaM.innerHTML=erroHtml("A tabela de gradação da NR-28 não foi carregada nesta visita, então não dá para estimar com segurança. Recarregue a página ou consulte o texto oficial da NR-28.");
      return;
    }
    var linha=linhasM.filter(function(l){
      return mesmoTipo(l.tipo,tipo)&&mesmoGrauInfracao(l.grau,grau)&&
        isFinite(l.min)&&empregados>=l.min&&empregados<=(isFinite(l.max)?l.max:Infinity);
    })[0];
    if(!linha||!isFinite(linha.ufirMin)||!isFinite(linha.ufirMax)){
      saidaM.innerHTML=erroHtml("Não encontramos essa combinação (tipo, grau e faixa de empregados) na tabela carregada. Confira os dados e o texto oficial da NR-28.");
      return;
    }
    var fator=ehObjeto(multa)?numero(primeiro(multa,["fatorReincidencia","reincidenciaFator","multiplicadorReincidencia"])):NaN;
    var minUFIR=linha.ufirMin,maxUFIR=linha.ufirMax,notaReincidencia="";
    var reinc=ehObjeto(multa)&&ehObjeto(multa.reincidencia)?multa.reincidencia:null;
    var tetoReincidencia=reinc
      ?numero(mesmoTipo(tipo,"S")?primeiro(reinc,["segurancaUfir","segurancaUFIR","s"])
                                  :primeiro(reinc,["medicinaUfir","medicinaUFIR","m"]))
      :NaN;
    if(reincidencia&&isFinite(tetoReincidencia)){
      /* NR-28: reincidência vai ao valor máximo previsto, não é multiplicador */
      minUFIR=maxUFIR=tetoReincidencia;
      notaReincidencia=reinc.descricao||
        "Com reincidência, a multa é aplicada no valor máximo previsto na NR-28.";
    }else if(reincidencia&&isFinite(fator)&&fator>0){
      minUFIR*=fator;maxUFIR*=fator;
      notaReincidencia="Reincidência aplicada com o fator "+fmt(fator,2)+" previsto na base de dados.";
    }else if(reincidencia){
      minUFIR=maxUFIR;
      notaReincidencia="Com reincidência, a estimativa usa o valor máximo da faixa, como prevê a NR-28 para reincidência e embaraço à fiscalização.";
    }
    var faixaUFIR=minUFIR===maxUFIR
      ?fmtInteiro(minUFIR)+" UFIR"
      :"de "+fmtInteiro(minUFIR)+" a "+fmtInteiro(maxUFIR)+" UFIR";
    var conversao="";
    if(isFinite(ufir)&&ufir>0){
      conversao='<p>Conversão aproximada a R$ '+fmt(ufir,4)+' por UFIR: <span class="pf-grande">'+
        (minUFIR===maxUFIR
          ?"R$ "+fmt(minUFIR*ufir,2)
          :"R$ "+fmt(minUFIR*ufir,2)+" a R$ "+fmt(maxUFIR*ufir,2))+
        '</span></p><p>Valor apenas estimado: a UFIR foi extinta como índice e a conversão aplicável é a definida no auto de infração e na legislação vigente.</p>';
    }else{
      conversao='<p>Para ver a conversão aproximada em reais, informe o valor da UFIR no campo acima.</p>';
    }
    saidaM.innerHTML=resultadoHtml(
      '<p>'+esc(rotuloTipoMulta(tipo))+' · '+esc(rotuloGrauMulta(grau))+' · '+fmtInteiro(empregados)+
      ' empregados (faixa '+rotuloFaixa(linha)+')</p>'+
      '<p>Faixa estimada: <span class="pf-grande">'+faixaUFIR+'</span></p>'+
      conversao+
      (notaReincidencia?'<p>'+esc(notaReincidencia)+'</p>':"")+
      notaDe(multa));
  }
  if(formM)formM.addEventListener("submit",calcularMulta);

  /* TF/TG */
  var formT=document.getElementById("pf-form-tftg");
  var saidaT=document.getElementById("pf-resultado-tftg");
  function calcularTfTg(ev){
    if(ev)ev.preventDefault();
    var acidentes=numero(document.getElementById("pf-tftg-acidentes").value);
    var perdidos=numero(document.getElementById("pf-tftg-perdidos").value);
    var debitados=numero(document.getElementById("pf-tftg-debitados").value);
    var horas=numero(document.getElementById("pf-tftg-horas").value);
    if(!isFinite(horas)||horas<=0){
      saidaT.innerHTML=erroHtml("Informe as horas-homem de exposição (maior que zero): sem elas não há taxa para calcular.");
      return;
    }
    acidentes=isFinite(acidentes)?acidentes:0;
    perdidos=isFinite(perdidos)?perdidos:0;
    debitados=isFinite(debitados)?debitados:0;
    var tf=acidentes*1000000/horas;
    var tg=(perdidos+debitados)*1000000/horas;
    saidaT.innerHTML=resultadoHtml(
      '<table class="pf-tabela"><thead><tr><th scope="col">Taxa</th><th scope="col">Resultado</th><th scope="col">Leitura</th></tr></thead><tbody>'+
      '<tr><td><strong>TF</strong> — frequência</td><td><span class="pf-grande">'+fmt(tf,2)+'</span></td>'+
      '<td>'+fmtInteiro(acidentes)+' acidentes a cada 1 milhão de horas-homem ('+fmtInteiro(horas)+' h no período)</td></tr>'+
      '<tr><td><strong>TG</strong> — gravidade</td><td><span class="pf-grande">'+fmt(tg,2)+'</span></td>'+
      '<td>'+fmtInteiro(perdidos+debitados)+' dias (perdidos + debitados) a cada 1 milhão de horas-homem</td></tr>'+
      '</tbody></table>'+
      '<p>Compare com períodos anteriores da própria empresa e com o mesmo critério de registro: mudar o critério muda a taxa sem mudar a segurança.</p>'+
      notaDe(tfTg));
  }
  if(formT)formT.addEventListener("submit",calcularTfTg);
}

/* ---------- calendário das NRs ---------- */
function itensCalendario(){
  var itens=[];
  listaDe(F(),["calendario"]).forEach(function(item){
    if(!ehObjeto(item))return;
    var data=parseData(primeiro(item,["data","dataISO","quando","prazo"]));
    if(!data||!item.titulo)return;
    itens.push({
      data:data,titulo:String(item.titulo),
      descricao:String(primeiro(item,["descricao","resumo","detalhe"])||""),
      tipo:String(primeiro(item,["tipo","categoria"])||"Marco das NRs"),
      fonte:item.fonte,url:primeiro(item,["url","link","urlFonte"])
    });
  });
  /* notícias de portarias e NRs entram na mesma linha do tempo */
  (window.NOTICIAS||[]).forEach(function(n){
    if(!ehObjeto(n)||!n.titulo)return;
    var texto=norm((n.categoria||"")+" "+n.titulo+" "+(n.resumo||""));
    if(!/portaria|norma regulamentadora|\bnr[-\s]?\d|consulta publica|vigencia|revisao de nr/.test(texto))return;
    var data=parseData(n.data);
    if(!data)return;
    itens.push({
      data:data,titulo:String(n.titulo),descricao:String(n.resumo||""),
      tipo:"Notícia"+(n.categoria?" · "+n.categoria:""),
      fonte:n.fonte,url:n.url
    });
  });
  var vistos={},unicos=[];
  itens.forEach(function(item){
    var chave=item.data+"|"+norm(item.titulo);
    if(vistos[chave])return;
    vistos[chave]=true;unicos.push(item);
  });
  return unicos.sort(function(a,b){return a.data<b.data?-1:a.data>b.data?1:0;});
}
function rotuloTipoCalendario(tipo){
  var mapa={vigencia:"Vigência",revisao:"Revisão",decisao:"Decisão",prazo:"Prazo",
    publicacao:"Publicação",consulta:"Consulta pública",agenda:"Agenda regulatória"};
  return mapa[norm(tipo)]||tipo;
}
function seloPrazo(item){
  var d=diasAte(item.data);
  if(d===null||d<0)return "";
  if(d===0)return '<span class="pf-selo">Hoje</span>';
  if(d===1)return '<span class="pf-selo">Amanhã</span>';
  if(d<=90)return '<span class="pf-selo">Em '+d+' dias</span>';
  return '<span class="pf-selo">Próximo prazo</span>';
}
function cartaoCalendario(item){
  var d=diasAte(item.data);
  var classe="cartao"+(d!==null&&d>=0&&d<=90?" pf-destaque":d!==null&&d<0?" pf-passado":"");
  var fonte=fonteHtml(item.fonte,null,item.url);
  return '<article class="'+classe+'">'+
  '<p class="post-meta"><span class="nr-num">'+esc(dataBR(item.data))+'</span> '+esc(rotuloTipoCalendario(item.tipo))+seloPrazo(item)+'</p>'+
  '<h3>'+esc(item.titulo)+'</h3>'+
  (item.descricao?'<p>'+esc(item.descricao)+'</p>':"")+
  (fonte?'<p class="meta">Fonte: '+fonte+'</p>':"")+'</article>';
}
function paginaCalendario(){
  garantirEstilo();
  titulo("Calendário das NRs");
  var m=main();if(!m)return;
  var itens=itensCalendario();
  var tipos=[];
  itens.forEach(function(i){if(tipos.indexOf(i.tipo)<0)tipos.push(i.tipo);});
  m.innerHTML=
  '<p><a href="#/ferramentas">← Todas as ferramentas</a></p>'+
  '<h1>🗓️ Calendário das NRs</h1>'+
  '<p class="lead">Vigências, prazos de adequação, consultas públicas e marcos das Normas Regulamentadoras '+
  'em uma linha do tempo só, com as notícias de portarias e revisões no mesmo lugar.</p>'+
  (itens.length
    ?'<div class="pf-campo pf-sem-imprimir" style="max-width:360px"><label for="pf-cal-filtro">Filtrar por tipo</label>'+
     '<select id="pf-cal-filtro"><option value="">Todos os tipos</option>'+
     tipos.map(function(t){return '<option value="'+esc(t)+'">'+esc(rotuloTipoCalendario(t))+'</option>';}).join("")+
     '</select></div><div id="pf-cal-lista"></div>'
    :vazioHtml("O calendário"))+
  avisoHtml("Prazo que vale é o do texto oficial publicado; confira sempre a portaria correspondente.");
  if(!itens.length)return;
  var filtro=document.getElementById("pf-cal-filtro");
  var lista=document.getElementById("pf-cal-lista");
  function render(){
    var tipo=filtro.value;
    var visiveis=itens.filter(function(i){return !tipo||i.tipo===tipo;});
    var proximos=visiveis.filter(function(i){var d=diasAte(i.data);return d!==null&&d>=0;});
    var passados=visiveis.filter(function(i){var d=diasAte(i.data);return d!==null&&d<0;}).reverse();
    lista.innerHTML=
      '<p class="contagem">'+visiveis.length+' marcos'+(tipo?' do tipo "'+esc(rotuloTipoCalendario(tipo))+'"':"")+
      ' · '+proximos.length+' ainda por vir</p>'+
      (proximos.length
        ?'<h2>Próximos prazos</h2><div class="pf-tempo">'+proximos.map(cartaoCalendario).join("")+'</div>'
        :'<p>Nenhum prazo futuro neste filtro.</p>')+
      (passados.length
        ?'<h2>Já aconteceu</h2><div class="pf-tempo">'+passados.map(cartaoCalendario).join("")+'</div>'
        :"");
  }
  filtro.addEventListener("change",render);
  render();
}

/* ---------- comparador de revisões ---------- */
function itensComparador(){
  return listaDe(F(),["comparador","revisoes","comparadorRevisoes"]).filter(ehObjeto).map(function(item){
    return {
      nr:primeiro(item,["nr","norma","numero"]),
      titulo:String(primeiro(item,["titulo","tema","assunto"])||"Revisão"),
      antes:String(primeiro(item,["antes","textoAntes","anterior","comoEra","redacaoAnterior"])||""),
      depois:String(primeiro(item,["depois","textoDepois","atual","comoFicou","redacaoAtual","novaRedacao"])||""),
      fonte:item.fonte,url:primeiro(item,["url","link","urlFonte"]),
      data:parseData(primeiro(item,["data","dataRevisao","vigencia"]))
    };
  }).filter(function(item){return item.antes||item.depois;});
}
function paginaComparador(){
  garantirEstilo();
  titulo("Comparador de revisões das NRs");
  var m=main();if(!m)return;
  var itens=itensComparador();
  m.innerHTML=
  '<p><a href="#/ferramentas">← Todas as ferramentas</a></p>'+
  '<h1>🔀 Comparador de revisões</h1>'+
  '<p class="lead">O que mudou nas Normas Regulamentadoras: a redação anterior e a atual lado a lado, '+
  'para enxergar a alteração sem caçar o texto inteiro da norma.</p>'+
  (itens.length
    ?'<label class="contagem" for="pf-comp-busca">Buscar por NR ou tema</label><br>'+
     '<input class="busca" id="pf-comp-busca" type="search" placeholder="Ex.: NR-1, psicossocial, altura…" autocomplete="off">'+
     '<p class="contagem" id="pf-comp-conta"></p><div id="pf-comp-lista"></div>'
    :vazioHtml("O comparador de revisões"))+
  avisoHtml("Trechos resumidos para estudo; para cumprir a norma, vale a redação oficial vigente.");
  if(!itens.length)return;
  var busca=document.getElementById("pf-comp-busca");
  var conta=document.getElementById("pf-comp-conta");
  var lista=document.getElementById("pf-comp-lista");
  function render(){
    var q=norm(busca.value.trim());
    var visiveis=itens.filter(function(item){
      return !q||norm(rotuloNR(item.nr)+" "+item.titulo+" "+item.antes+" "+item.depois).indexOf(q)>-1;
    });
    conta.textContent=visiveis.length+" de "+itens.length+" revisões";
    lista.innerHTML=visiveis.map(function(item){
      var fonte=fonteHtml(item.fonte,null,item.url);
      return '<article class="cartao" style="margin:14px 0">'+
      (item.nr?'<span class="nr-num">'+esc(rotuloNR(item.nr))+'</span>':"")+
      '<h3 style="margin-top:.4em">'+esc(item.titulo)+'</h3>'+
      (item.data?'<p class="post-meta">'+esc(dataBR(item.data))+'</p>':"")+
      '<div class="pf-comp">'+
      '<div class="antes"><h4>Antes</h4><p>'+esc(item.antes||"Sem registro da redação anterior nesta base.")+'</p></div>'+
      '<div class="depois"><h4>Depois</h4><p>'+esc(item.depois||"Sem registro da redação atual nesta base.")+'</p></div>'+
      '</div>'+
      (fonte?'<p class="meta">Fonte: '+fonte+'</p>':"")+'</article>';
    }).join("")||'<p>Nenhuma revisão encontrada para essa busca.</p>';
  }
  busca.addEventListener("input",render);
  render();
}

/* ---------- checklists ---------- */
function paginaChecklists(){
  garantirEstilo();
  titulo("Checklists de SST para baixar");
  var m=main();if(!m)return;
  var checklists=listaDe(F(),["checklists"]).filter(ehObjeto);
  m.innerHTML=
  '<p><a href="#/ferramentas">← Todas as ferramentas</a></p>'+
  '<h1>✅ Checklists de SST</h1>'+
  '<p class="lead">Listas de verificação para inspeção e rotina: confira os itens, baixe em texto '+
  'para adaptar à sua realidade ou imprima e leve para a área.</p>'+
  (checklists.length?"":vazioHtml("Os checklists"))+
  checklists.map(function(c,i){
    var itens=itensTexto(c.itens);
    var previa=itens.slice(0,5);
    return '<article class="cartao" id="pf-check-'+i+'" style="margin:14px 0">'+
    '<h3>'+esc(c.titulo||"Checklist")+'</h3>'+
    (c.descricao?'<p>'+esc(c.descricao)+'</p>':"")+
    '<p class="contagem">'+itens.length+' itens</p>'+
    '<ul class="pontos">'+previa.map(function(item){return '<li>☐ '+esc(item)+'</li>';}).join("")+'</ul>'+
    (itens.length>previa.length
      ?'<details><summary>Ver todos os '+itens.length+' itens</summary><ul class="pontos">'+
       itens.slice(previa.length).map(function(item){return '<li>☐ '+esc(item)+'</li>';}).join("")+
       '</ul></details>'
      :"")+
    blocoFonte(c,null,null)+
    '<div class="pf-acoes">'+
    '<button type="button" class="botao" data-baixar-check="'+i+'">⬇ Baixar (.txt)</button>'+
    '<button type="button" class="botao secundario" data-imprimir-check="'+i+'">🖨 Imprimir</button>'+
    '</div></article>';
  }).join("")+
  avisoHtml("Adapte cada lista ao risco e ao procedimento da empresa antes de usar em campo.");
  checklists.forEach(function(c,i){
    var baixar=m.querySelector('[data-baixar-check="'+i+'"]');
    var imprimir=m.querySelector('[data-imprimir-check="'+i+'"]');
    if(baixar)baixar.addEventListener("click",function(){
      baixarArquivo("checklist-"+slug(c.id||c.titulo||i)+".txt",
        textoVia("textoChecklist",c,textoChecklistLocal));
    });
    if(imprimir)imprimir.addEventListener("click",function(){
      imprimirElemento(document.getElementById("pf-check-"+i));
    });
  });
}

/* ---------- banco de DDS ---------- */
function temasDDS(){
  return listaDe(F(),["dds","bancoDDS","temasDDS"]).filter(ehObjeto).map(function(d){
    return {
      tema:String(primeiro(d,["tema","titulo","assunto"])||"Tema de DDS"),
      nr:primeiro(d,["nr","norma"]),
      descricao:String(primeiro(d,["descricao","resumo"])||""),
      roteiro:roteiroTexto(d),
      fonte:d.fonte,url:primeiro(d,["url","link","urlFonte"]),
      bruto:d
    };
  }).filter(function(d){return d.roteiro.length;});
}
function temaDoDia(temas){
  if(!temas.length)return null;
  var agora=new Date();
  var inicioAno=new Date(agora.getFullYear(),0,0);
  var diaDoAno=Math.floor((agora-inicioAno)/86400000);
  return temas[diaDoAno%temas.length];
}
function cartaoDDS(d,id,rotulo){
  return '<article class="cartao"'+(id?' id="'+id+'"':"")+' style="margin:14px 0">'+
  (rotulo?'<p class="post-meta"><span class="pf-selo" style="margin-left:0">'+esc(rotulo)+'</span></p>':"")+
  (d.nr?'<span class="nr-num">'+esc(rotuloNR(d.nr))+'</span>':"")+
  '<h3 style="margin-top:.4em">'+esc(d.tema)+'</h3>'+
  (d.descricao?'<p>'+esc(d.descricao)+'</p>':"")+
  '<p class="contagem">Roteiro de 5 minutos · '+d.roteiro.length+' passos</p>'+
  '<ol class="pontos">'+d.roteiro.map(function(passo){return '<li>'+esc(passo)+'</li>';}).join("")+'</ol>'+
  (fonteHtml(d.fonte,null,d.url)?'<p class="meta">Fonte: '+fonteHtml(d.fonte,null,d.url)+'</p>':"")+
  '<div class="pf-acoes">'+
  '<button type="button" class="botao" data-baixar-dds="'+esc(slug(d.tema))+'">⬇ Baixar roteiro (.txt)</button>'+
  '<button type="button" class="botao secundario" data-imprimir-dds="'+esc(slug(d.tema))+'">🖨 Imprimir</button>'+
  '</div></article>';
}
function paginaDDS(){
  garantirEstilo();
  titulo("Banco de DDS — Diálogo Diário de Segurança");
  var m=main();if(!m)return;
  var temas=temasDDS();
  var doDia=temaDoDia(temas);
  m.innerHTML=
  '<p><a href="#/ferramentas">← Todas as ferramentas</a></p>'+
  '<h1>🗣️ Banco de DDS</h1>'+
  '<p class="lead">Diálogo Diário de Segurança sem improviso: um tema para hoje e um banco de roteiros '+
  'de 5 minutos para baixar, imprimir e conduzir com a equipe.</p>'+
  (temas.length?"":vazioHtml("O banco de DDS"))+
  (doDia?'<h2>Tema de hoje</h2>'+cartaoDDS(doDia,"pf-dds-hoje","Tema do dia · "+dataBR(hojeISO())):"")+
  (temas.length
    ?'<h2>Todos os temas</h2>'+
     '<label class="contagem" for="pf-dds-busca">Buscar tema ou norma</label><br>'+
     '<input class="busca" id="pf-dds-busca" type="search" placeholder="Ex.: altura, EPI, NR-35, calor…" autocomplete="off">'+
     '<p class="contagem" id="pf-dds-conta"></p><div id="pf-dds-lista"></div>'
    :"")+
  avisoHtml("Ajuste exemplos e linguagem à realidade da equipe; o DDS não substitui treinamento previsto em norma.");
  if(!temas.length)return;

  function ligarBotoes(raiz){
    raiz.querySelectorAll("[data-baixar-dds]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var d=temas.filter(function(t){return slug(t.tema)===btn.getAttribute("data-baixar-dds");})[0];
        if(!d)return;
        baixarArquivo("dds-"+slug(d.tema)+".txt",
          textoVia("textoDDS",Object.assign({},d.bruto,{norma:rotuloNR(d.nr)}),function(){return textoDDSLocal(d);}));
      });
    });
    raiz.querySelectorAll("[data-imprimir-dds]").forEach(function(btn){
      btn.addEventListener("click",function(){
        imprimirElemento(btn.closest?btn.closest("article"):null);
      });
    });
  }
  ligarBotoes(m);
  var busca=document.getElementById("pf-dds-busca");
  var conta=document.getElementById("pf-dds-conta");
  var lista=document.getElementById("pf-dds-lista");
  function render(){
    var q=norm(busca.value.trim());
    var visiveis=temas.filter(function(d){
      return !q||norm(d.tema+" "+rotuloNR(d.nr)+" "+d.descricao+" "+d.roteiro.join(" ")).indexOf(q)>-1;
    });
    conta.textContent=visiveis.length+" de "+temas.length+" temas";
    lista.innerHTML=visiveis.map(function(d){return cartaoDDS(d,null,null);}).join("")||
      '<p>Nenhum tema encontrado para essa busca.</p>';
    ligarBotoes(lista);
  }
  busca.addEventListener("input",render);
  render();
}

/* ---------- exposição ---------- */
window.PAGINAS_FERRAMENTAS={
  paginaFerramentas:paginaFerramentas,
  paginaCalculadoras:paginaCalculadoras,
  paginaCalendario:paginaCalendario,
  paginaComparador:paginaComparador,
  paginaChecklists:paginaChecklists,
  paginaDDS:paginaDDS
};
})();
