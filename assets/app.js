(function(){
"use strict";
var main=document.getElementById("conteudo");
var OFICIAL="https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/arquivos/normas-regulamentadoras";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function norm(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function dataBR(iso){var p=iso.split("-");return p[2]+"/"+p[1]+"/"+p[0];}
function nrPorNumero(n){return (window.NRS||[]).filter(function(x){return x.n===n;})[0];}
function episodioDaNR(n){return (window.PODCAST.episodios||[]).filter(function(e){return e.nr===n;})[0];}
function titulo(t){document.title=t+" | Espaço SST — SST na prática";}

/* ---------- páginas ---------- */
function paginaInicio(){
  titulo("Início");
  var ultimo=(window.POSTS||[])[0];
  var ep=(window.PODCAST.episodios||[]).slice(-1)[0];
  main.innerHTML=
  '<section class="hero"><span class="selo">Segurança e Saúde no Trabalho</span>'+
  '<h1>Espaço SST</h1>'+
  '<p class="lead">SST na prática: as Normas Regulamentadoras resumidas sem juridiquês, siglas explicadas, quiz, simulações de atuação dentro da empresa, um podcast de cinco minutos por NR e posts diários. Feito por quem estuda a área, para quem quer entrar nela preparado.</p>'+
  '<p><a class="botao" href="#/nrs">Estudar as NRs</a> <a class="botao secundario" href="#/podcast">Ouvir o podcast</a></p></section>'+
  '<div class="grade">'+
    cartaoLink("#/nrs","📋 NRs resumidas","As 36 Normas Regulamentadoras vigentes: o que regulamentam, pontos-chave e as pegadinhas de prova e entrevista.")+
    cartaoLink("#/podcast","🎧 Segurança em Cinco Minutos","Um episódio curto para cada NR, direto ao ponto. Comece pela NR-1, a norma que organiza o jogo.")+
    cartaoLink("#/quiz","❓ Quiz de SST","Perguntas com feedback e explicação para testar o que você sabe — e descobrir o que revisar.")+
    cartaoLink("#/simulacoes","🦺 Simulações na empresa","Situações reais do dia a dia do profissional de SST: você decide, e recebe o retorno na hora.")+
    cartaoLink("#/siglas","🔤 Glossário de siglas","PGR, GRO, PCMSO, CIPA, ASO... as siglas da área explicadas em uma frase cada.")+
    cartaoLink("#/posts","📰 Posts diários","Atualizações das normas e temas práticos de SST, um post novo por dia.")+
  '</div>'+
  (ultimo?'<h2>Último post</h2>'+cartaoPost(ultimo):"")+
  (ep?'<h2>Episódio mais recente do podcast</h2><div class="cartao episodio"><span class="nr-num">NR-'+ep.nr+'</span><h3>'+esc(ep.titulo)+'</h3><p class="meta">'+esc(ep.duracao)+' · '+dataBR(ep.data)+'</p><audio controls preload="none" src="'+esc(ep.arquivo)+'"></audio><p><a href="#/podcast">Ver a série completa →</a></p></div>':"");
}
function cartaoLink(href,t,p){return '<a class="cartao" href="'+href+'"><h3>'+t+'</h3><p>'+p+'</p></a>';}
function cartaoPost(post){
  return '<article class="cartao"><p class="post-meta">'+dataBR(post.data)+' · '+esc((post.tags||[]).join(" · "))+'</p>'+
  '<h3><a href="#/post/'+esc(post.slug)+'">'+esc(post.titulo)+'</a></h3><p>'+esc(post.resumo)+'</p></article>';
}

function paginaNRs(){
  titulo("Normas Regulamentadoras");
  main.innerHTML='<h1>Normas Regulamentadoras</h1>'+
  '<p class="lead">As 36 NRs vigentes, resumidas: o que cada uma regulamenta, os pontos-chave e a pegadinha que mais cai. NR-2 e NR-27 foram revogadas e não aparecem aqui.</p>'+
  '<label class="contagem" for="buscaNR">Buscar por número ou tema</label><br>'+
  '<input class="busca" id="buscaNR" type="search" placeholder="Ex.: altura, EPI, 35, ergonomia…" autocomplete="off">'+
  '<p class="contagem" id="contaNR"></p><div class="nr-grade" id="gradeNR"></div>';
  var input=document.getElementById("buscaNR"),grade=document.getElementById("gradeNR"),conta=document.getElementById("contaNR");
  function render(){
    var q=norm(input.value.trim());
    var lista=(window.NRS||[]).filter(function(nr){
      return !q||norm("nr-"+nr.n+" "+nr.n+" "+nr.titulo+" "+nr.resumo).indexOf(q)>-1;
    });
    conta.textContent=lista.length+" de "+(window.NRS||[]).length+" normas";
    grade.innerHTML=lista.map(function(nr){
      var ep=episodioDaNR(nr.n);
      return '<a class="cartao" href="#/nr/'+nr.n+'"><span class="nr-num">NR-'+nr.n+'</span>'+
      '<h3>'+esc(nr.titulo)+'</h3><p>'+esc(nr.resumo)+'</p>'+
      (ep?'<p>🎧 Episódio do podcast disponível</p>':"")+'</a>';
    }).join("")||'<p>Nenhuma norma encontrada para essa busca.</p>';
  }
  input.addEventListener("input",render);render();
}

function paginaNR(n){
  var nr=nrPorNumero(n);
  if(!nr){paginaNaoEncontrada();return;}
  titulo("NR-"+nr.n+" — "+nr.titulo);
  var ep=episodioDaNR(nr.n);
  var idx=window.NRS.indexOf(nr),ant=window.NRS[idx-1],prox=window.NRS[idx+1];
  main.innerHTML='<p><a href="#/nrs">← Todas as NRs</a></p>'+
  '<span class="nr-num">NR-'+nr.n+'</span><h1>'+esc(nr.titulo)+'</h1>'+
  '<p class="lead">'+esc(nr.resumo)+'</p>'+
  '<h2>Pontos-chave</h2><ul class="pontos">'+nr.pontos.map(function(p){return "<li>"+esc(p)+"</li>";}).join("")+'</ul>'+
  '<div class="pegadinha"><strong>⚠️ Pegadinha de prova e entrevista</strong>'+esc(nr.pegadinha)+'</div>'+
  (ep?'<h2>🎧 Ouça o episódio desta NR</h2><div class="cartao episodio"><h3>'+esc(ep.titulo)+'</h3><p class="meta">Segurança em Cinco Minutos · '+esc(ep.duracao)+'</p><audio controls preload="none" src="'+esc(ep.arquivo)+'"></audio><p><a href="#/podcast">Todos os episódios →</a></p></div>'
     :'<p>🎧 O episódio do podcast sobre a NR-'+nr.n+' está em produção. <a href="#/podcast">Acompanhe a série →</a></p>')+
  '<p><a class="botao secundario" href="'+OFICIAL+'" target="_blank" rel="noopener">Texto oficial no Ministério do Trabalho e Emprego ↗</a></p>'+
  '<p>'+(ant?'<a href="#/nr/'+ant.n+'">← NR-'+ant.n+'</a> ':"")+(prox?' <a href="#/nr/'+prox.n+'">NR-'+prox.n+' →</a>':"")+'</p>';
}

function paginaSiglas(){
  titulo("Glossário de siglas");
  main.innerHTML='<h1>Glossário de siglas de SST</h1>'+
  '<p class="lead">As siglas que você vai ouvir todo dia na área, explicadas em uma frase. Use a busca para achar rápido.</p>'+
  '<label class="contagem" for="buscaSigla">Buscar sigla ou termo</label><br>'+
  '<input class="busca" id="buscaSigla" type="search" placeholder="Ex.: PGR, CIPA, exame…" autocomplete="off">'+
  '<p class="contagem" id="contaSigla"></p><div class="sigla-grade" id="gradeSigla"></div>';
  var input=document.getElementById("buscaSigla"),grade=document.getElementById("gradeSigla"),conta=document.getElementById("contaSigla");
  function render(){
    var q=norm(input.value.trim());
    var lista=(window.SIGLAS||[]).filter(function(s){
      return !q||norm(s.s+" "+s.nome+" "+s.desc).indexOf(q)>-1;
    });
    conta.textContent=lista.length+" de "+(window.SIGLAS||[]).length+" siglas";
    grade.innerHTML=lista.map(function(s){
      return '<div class="sigla"><b>'+esc(s.s)+'</b><span class="nome">'+esc(s.nome)+'</span><p>'+esc(s.desc)+'</p></div>';
    }).join("")||'<p>Nenhuma sigla encontrada para essa busca.</p>';
  }
  input.addEventListener("input",render);render();
}

function paginaQuiz(){
  titulo("Quiz de SST");
  var perguntas=(window.QUIZ||[]).slice();
  // embaralha
  for(var i=perguntas.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=perguntas[i];perguntas[i]=perguntas[j];perguntas[j]=t;}
  var atual=0,acertos=0;
  function render(){
    if(atual>=perguntas.length){
      var pct=Math.round(acertos/perguntas.length*100);
      var msg=pct>=80?"Excelente — você está pronto para a entrevista.":pct>=50?"Bom caminho. Revise as NRs dos temas que errou e tente de novo.":"Sem desanimar: volte às NRs resumidas e ao podcast, depois refaça o quiz.";
      main.innerHTML='<h1>Resultado do quiz</h1><p class="placar">Você acertou '+acertos+' de '+perguntas.length+' ('+pct+'%)</p><p class="lead">'+msg+'</p>'+
      '<p><button class="botao" id="refazer">Refazer o quiz</button> <a class="botao secundario" href="#/nrs">Revisar as NRs</a></p>';
      document.getElementById("refazer").addEventListener("click",paginaQuiz);
      return;
    }
    var q=perguntas[atual];
    main.innerHTML='<h1>Quiz de SST</h1><p class="contagem">Pergunta '+(atual+1)+' de '+perguntas.length+' · Acertos: '+acertos+'</p>'+
    '<div class="progresso" role="progressbar" aria-valuenow="'+atual+'" aria-valuemax="'+perguntas.length+'"><div style="width:'+(atual/perguntas.length*100)+'%"></div></div>'+
    '<div class="cartao"><h2 style="margin-top:0">'+esc(q.q)+'</h2><div class="opcoes" id="opcoes">'+
    q.opcoes.map(function(op,i){return '<button class="opcao" data-i="'+i+'">'+esc(op)+'</button>';}).join("")+
    '</div><div id="retorno"></div></div>';
    var botoes=main.querySelectorAll(".opcao");
    botoes.forEach(function(b){
      b.addEventListener("click",function(){
        var i=Number(b.getAttribute("data-i")),certa=i===q.correta;
        if(certa)acertos++;
        botoes.forEach(function(x,xi){x.disabled=true;if(xi===q.correta)x.classList.add("certa");else if(xi===i)x.classList.add("errada");});
        document.getElementById("retorno").innerHTML=
          '<div class="feedback '+(certa?"bom":"ruim")+'"><strong>'+(certa?"✅ Correto!":"❌ Não foi dessa vez.")+'</strong> '+esc(q.explicacao)+'</div>'+
          '<button class="botao" id="proxima">'+(atual+1<perguntas.length?"Próxima pergunta":"Ver resultado")+'</button>';
        document.getElementById("proxima").addEventListener("click",function(){atual++;render();});
        document.getElementById("proxima").focus();
      });
    });
  }
  render();
}

function paginaSimulacoes(){
  titulo("Simulações");
  main.innerHTML='<h1>Simulações: atuando dentro da empresa</h1>'+
  '<p class="lead">Situações reais do dia a dia de quem trabalha com SST. Em cada cenário, você toma as decisões — e descobre na hora o efeito de cada uma.</p>'+
  '<div class="grade">'+(window.CENARIOS||[]).map(function(c){
    return '<a class="cartao" href="#/simulacao/'+esc(c.id)+'"><h3>'+esc(c.titulo)+'</h3><p>'+esc(c.contexto)+'</p><p><strong>Começar →</strong></p></a>';
  }).join("")+'</div>';
}

function paginaSimulacao(id){
  var c=(window.CENARIOS||[]).filter(function(x){return x.id===id;})[0];
  if(!c){paginaNaoEncontrada();return;}
  titulo("Simulação — "+c.titulo);
  var passo=0,boas=0;
  function render(){
    if(passo>=c.passos.length){
      main.innerHTML='<p><a href="#/simulacoes">← Todas as simulações</a></p><h1>'+esc(c.titulo)+'</h1>'+
      '<p class="placar">Você tomou a melhor decisão em '+boas+' de '+c.passos.length+' momentos.</p>'+
      '<div class="pegadinha"><strong>Debrief</strong>'+esc(c.debrief)+'</div>'+
      '<p><button class="botao" id="deNovo">Refazer o cenário</button> <a class="botao secundario" href="#/simulacoes">Outro cenário</a></p>';
      document.getElementById("deNovo").addEventListener("click",function(){passo=0;boas=0;render();});
      return;
    }
    var p=c.passos[passo];
    main.innerHTML='<p><a href="#/simulacoes">← Todas as simulações</a></p><h1>'+esc(c.titulo)+'</h1>'+
    (passo===0?'<p class="lead">'+esc(c.contexto)+'</p>':"")+
    '<p class="contagem">Momento '+(passo+1)+' de '+c.passos.length+'</p>'+
    '<div class="progresso"><div style="width:'+(passo/c.passos.length*100)+'%"></div></div>'+
    '<div class="cartao"><h2 style="margin-top:0">'+esc(p.situacao)+'</h2><div class="opcoes" id="opcoes">'+
    p.opcoes.map(function(op,i){return '<button class="opcao" data-i="'+i+'">'+esc(op.texto)+'</button>';}).join("")+
    '</div><div id="retorno"></div></div>';
    var botoes=main.querySelectorAll(".opcao");
    botoes.forEach(function(b){
      b.addEventListener("click",function(){
        var op=p.opcoes[Number(b.getAttribute("data-i"))];
        if(op.boa)boas++;
        botoes.forEach(function(x){x.disabled=true;});
        b.classList.add(op.boa?"certa":"errada");
        document.getElementById("retorno").innerHTML=
          '<div class="feedback '+(op.boa?"bom":"ruim")+'">'+esc(op.feedback)+'</div>'+
          '<button class="botao" id="continuar">'+(passo+1<c.passos.length?"Continuar":"Ver debrief")+'</button>';
        document.getElementById("continuar").addEventListener("click",function(){passo++;render();});
        document.getElementById("continuar").focus();
      });
    });
  }
  render();
}

function paginaPodcast(){
  titulo("Podcast Segurança em Cinco Minutos");
  var eps=window.PODCAST.episodios||[];
  main.innerHTML='<h1>🎧 '+esc(window.PODCAST.serie)+'</h1><p class="lead">'+esc(window.PODCAST.descricao)+'</p>'+
  eps.map(function(ep){
    return '<article class="cartao episodio"><span class="nr-num">NR-'+ep.nr+'</span><h2 style="margin-top:.4em">'+esc(ep.titulo)+'</h2>'+
    '<p class="meta">'+esc(ep.duracao)+' · publicado em '+dataBR(ep.data)+' · <a href="#/nr/'+ep.nr+'">Resumo da NR-'+ep.nr+'</a></p>'+
    '<audio controls preload="metadata" src="'+esc(ep.arquivo)+'"></audio>'+
    '<h3>Neste episódio</h3><ul class="pontos">'+ep.topicos.map(function(t){return "<li>"+esc(t)+"</li>";}).join("")+'</ul>'+
    '<h3>Perguntas de revisão</h3><ol class="pontos">'+ep.perguntas.map(function(t){return "<li>"+esc(t)+"</li>";}).join("")+'</ol></article>';
  }).join("")+
  '<h2>Próximos episódios</h2><p class="contagem">Um episódio para cada NR vigente. Os próximos estão em produção:</p>'+
  '<div class="nr-grade">'+(window.NRS||[]).filter(function(nr){return !episodioDaNR(nr.n);}).map(function(nr){
    return '<div class="cartao em-breve"><span class="nr-num">NR-'+nr.n+'</span><h3>'+esc(nr.titulo)+'</h3><p>Episódio em breve.</p></div>';
  }).join("")+'</div>';
}

function paginaPosts(){
  titulo("Posts");
  main.innerHTML='<h1>Posts</h1><p class="lead">Atualizações das normas e temas práticos de SST, em texto curto e direto.</p>'+
  (window.POSTS||[]).map(cartaoPost).join("");
}

function paginaPost(slug){
  var post=(window.POSTS||[]).filter(function(p){return p.slug===slug;})[0];
  if(!post){paginaNaoEncontrada();return;}
  titulo(post.titulo);
  main.innerHTML='<p><a href="#/posts">← Todos os posts</a></p>'+
  '<article class="post-corpo"><p class="post-meta">'+dataBR(post.data)+' · por Érico Vinícius</p>'+
  '<h1>'+esc(post.titulo)+'</h1>'+
  (post.imagem?'<img class="post-img" src="'+esc(post.imagem)+'" alt="Imagem ilustrativa do post: '+esc(post.titulo)+'">':"")+
  post.corpo.map(function(par){return "<p>"+esc(par)+"</p>";}).join("")+
  '<p class="tags">'+esc((post.tags||[]).map(function(t){return "#"+t.replace(/\s+/g,"");}).join(" "))+'</p></article>';
}

function paginaSobre(){
  titulo("Sobre");
  main.innerHTML='<h1>Sobre o Espaço SST</h1>'+
  '<p class="lead">O Espaço SST nasceu de uma necessidade simples: estudar Segurança e Saúde no Trabalho sem se perder no juridiquês — e sem depender de material solto pela internet.</p>'+
  '<p>Quem escreve é <strong>Érico Vinícius</strong>, estudante do curso superior de tecnologia em Segurança do Trabalho na Anhanguera, em Brasília. A ideia é transformar o próprio estudo em conteúdo útil: cada norma resumida, cada sigla explicada, cada episódio do podcast e cada post diário são parte da preparação para atuar na área — e ficam aqui, abertos, para quem estiver no mesmo caminho.</p>'+
  '<p>Aqui você encontra as 36 Normas Regulamentadoras vigentes resumidas, um glossário de siglas, quiz com explicações, simulações de situações reais dentro da empresa, o podcast <em>Segurança em Cinco Minutos</em> (um episódio por NR) e posts diários sobre atualizações e prática de SST.</p>'+
  '<p>Um aviso importante: este é um material de estudo. Os resumos ajudam a entender e revisar, mas não substituem o texto oficial das normas, publicado pelo <a href="'+OFICIAL+'" target="_blank" rel="noopener">Ministério do Trabalho e Emprego</a>. Na dúvida, vale sempre a norma oficial.</p>'+
  '<p><a class="botao" href="https://www.linkedin.com/in/erico-vinicius-b75bb9a4" target="_blank" rel="noopener">Érico Vinícius no LinkedIn ↗</a></p>';
}

function paginaNaoEncontrada(){
  titulo("Página não encontrada");
  main.innerHTML='<h1>Página não encontrada</h1><p class="lead">O endereço que você acessou não existe neste espaço. Que tal começar pelas NRs ou pelo podcast?</p>'+
  '<p><a class="botao" href="#/nrs">Ver as NRs</a> <a class="botao secundario" href="#/">Página inicial</a></p>';
}

/* ---------- roteador ---------- */
function rota(){
  var h=location.hash.replace(/^#\/?/,"");
  var partes=h.split("/").filter(Boolean);
  var menu=document.getElementById("menu");
  menu.classList.remove("aberto");
  document.getElementById("menuBtn").setAttribute("aria-expanded","false");
  menu.querySelectorAll("a").forEach(function(a){
    a.classList.toggle("ativo",a.getAttribute("href")==="#/"+(partes[0]||"")||(partes[0]==="nr"&&a.getAttribute("href")==="#/nrs")||(partes[0]==="simulacao"&&a.getAttribute("href")==="#/simulacoes")||(partes[0]==="post"&&a.getAttribute("href")==="#/posts"));
  });
  if(!partes.length)paginaInicio();
  else if(partes[0]==="nrs")paginaNRs();
  else if(partes[0]==="nr")paginaNR(Number(partes[1]));
  else if(partes[0]==="siglas")paginaSiglas();
  else if(partes[0]==="quiz")paginaQuiz();
  else if(partes[0]==="simulacoes")paginaSimulacoes();
  else if(partes[0]==="simulacao")paginaSimulacao(partes[1]);
  else if(partes[0]==="podcast")paginaPodcast();
  else if(partes[0]==="posts")paginaPosts();
  else if(partes[0]==="post")paginaPost(partes[1]);
  else if(partes[0]==="sobre")paginaSobre();
  else paginaNaoEncontrada();
  window.scrollTo(0,0);
}
document.getElementById("menuBtn").addEventListener("click",function(){
  var menu=document.getElementById("menu"),aberto=menu.classList.toggle("aberto");
  this.setAttribute("aria-expanded",String(aberto));
});
window.addEventListener("hashchange",rota);
rota();
})();
