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
  '<p class="lead">SST na prática: as Normas Regulamentadoras resumidas sem juridiquês, siglas explicadas, quiz, simulações de atuação dentro da empresa, aulões completos das matérias e posts diários. Feito por quem estuda a área, para quem quer entrar nela preparado.</p>'+
  '<p><a class="botao" href="#/nrs">Estudar as NRs</a> <a class="botao secundario" href="#/aulao">Ir para o Aulão</a></p></section>'+
  '<div class="grade">'+
    cartaoLink("#/aulao","🎓 Aulão SST","Aulas completas das matérias de SST — fundamentos, higiene ocupacional, ergonomia, acidentes, riscos críticos — com exemplos práticos e perguntas de revisão.")+
    cartaoLink("#/nrs","📋 NRs resumidas","As 36 Normas Regulamentadoras vigentes: o que regulamentam, pontos-chave e as pegadinhas de prova e entrevista.")+
    cartaoLink("#/quiz","❓ Quiz de SST","Perguntas com feedback e explicação para testar o que você sabe — e descobrir o que revisar.")+
    cartaoLink("#/simulacoes","🦺 Simulações na empresa","Situações reais do dia a dia do profissional de SST: você decide, e recebe o retorno na hora.")+
    cartaoLink("#/siglas","🔤 Glossário de siglas","PGR, GRO, PCMSO, CIPA, ASO... as siglas da área explicadas em uma frase cada.")+
    cartaoLink("#/posts","📰 Posts diários","Atualizações das normas e temas práticos de SST, um post novo por dia.")+
    cartaoLink("#/equipamentos","🦺 Equipamentos de SST","Curadoria de EPIs com CA para conhecer e comparar — a compra é no site do distribuidor.")+
    cartaoLink("#/ferramentas","🧰 Ferramentas de SST","Calculadoras de SESMT, CIPA, multa e taxas, calendário das NRs, checklists para baixar, comparador de revisões e banco de DDS.")+
    cartaoLink("#/noticias","🗞️ Notícias de SST","Portarias, alterações de NRs, fiscalização e debates da área, sempre com a fonte.")+
  '</div>'+((window.MELHORIAS&&MELHORIAS.cartaoNRDoDia)?MELHORIAS.cartaoNRDoDia():"")+
  ((window.NOTICIAS||[]).length?'<h2>Notícias recentes de SST</h2>'+window.NOTICIAS.slice(0,3).map(cartaoNoticia).join("")+'<p><a href="#/noticias">Todas as notícias →</a></p>':"")+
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
  '<p class="lead">'+gloss(esc(nr.resumo))+'</p>'+
  '<h2>Pontos-chave</h2><ul class="pontos">'+nr.pontos.map(function(p){return "<li>"+gloss(esc(p))+"</li>";}).join("")+'</ul>'+
  '<div class="pegadinha"><strong>⚠️ Pegadinha de prova e entrevista</strong>'+esc(nr.pegadinha)+'</div>'+
  (ep?'<h2>🎧 Ouça o episódio desta NR</h2><div class="cartao episodio"><h3>'+esc(ep.titulo)+'</h3><p class="meta">Segurança em Cinco Minutos · '+esc(ep.duracao)+'</p><audio controls preload="none" src="'+esc(ep.arquivo)+'"></audio><p><a href="#/podcast">Todos os episódios →</a></p></div>'
     :'')+
  '<p><button type="button" class="botao secundario" id="imprimirNR">🖨️ Imprimir folha A4</button> <a class="botao secundario" href="'+OFICIAL+'" target="_blank" rel="noopener">Texto oficial no Ministério do Trabalho e Emprego ↗</a></p>'+
  '<p>'+(ant?'<a href="#/nr/'+ant.n+'">← NR-'+ant.n+'</a> ':"")+(prox?' <a href="#/nr/'+prox.n+'">NR-'+prox.n+' →</a>':"")+'</p>';
  if(window.MELHORIAS&&MELHORIAS.ligarGlossario)MELHORIAS.ligarGlossario(main);
  var btnImp=document.getElementById("imprimirNR");
  if(btnImp)btnImp.addEventListener("click",function(){window.print();});
}
function gloss(htmlEscapado){
  return (window.MELHORIAS&&MELHORIAS.glossarioVivo)?MELHORIAS.glossarioVivo(htmlEscapado,true):htmlEscapado;
}

function paginaSiglas(){
  titulo("Glossário de siglas");
  var grupos=(window.FERRAMENTAS&&FERRAMENTAS.siglasGrupos)||[];
  var grupoAtivo="todos";
  main.innerHTML='<h1>Glossário de siglas de SST</h1>'+
  '<p class="lead">As siglas que você vai ouvir todo dia na área, explicadas em uma frase e separadas por grupo. Ache pela busca direta ou navegando pelos grupos.</p>'+
  '<label class="contagem" for="buscaSigla">Buscar sigla ou termo</label><br>'+
  '<input class="busca" id="buscaSigla" type="search" placeholder="Ex.: PGR, CIPA, exame…" autocomplete="off">'+
  (grupos.length?'<div class="chips" id="chipsSigla" role="group" aria-label="Grupos de siglas">'+
    '<button type="button" class="chip ativo" data-grupo="todos">Todas</button>'+
    grupos.map(function(g){return '<button type="button" class="chip" data-grupo="'+esc(g.id)+'">'+esc(g.nome)+'</button>';}).join("")+'</div>':"")+
  '<p class="contagem" id="contaSigla"></p><div id="gradeSigla"></div>';
  var input=document.getElementById("buscaSigla"),grade=document.getElementById("gradeSigla"),conta=document.getElementById("contaSigla");
  function cartaoSigla(s){
    return '<div class="sigla"><b>'+esc(s.s)+'</b><span class="nome">'+esc(s.nome)+'</span><p>'+esc(s.desc)+'</p></div>';
  }
  function render(){
    var q=norm(input.value.trim());
    var porSigla={};
    (window.SIGLAS||[]).forEach(function(s){porSigla[s.s]=s;});
    function casa(s){return !q||norm(s.s+" "+s.nome+" "+s.desc).indexOf(q)>-1;}
    var total=0,html="";
    if(grupos.length){
      grupos.forEach(function(g){
        if(grupoAtivo!=="todos"&&grupoAtivo!==g.id)return;
        var lista=(g.siglas||[]).map(function(k){return porSigla[k];}).filter(function(s){return s&&casa(s);});
        if(!lista.length)return;
        total+=lista.length;
        html+='<h2>'+esc(g.nome)+'</h2>'+(g.descricao?'<p class="contagem">'+esc(g.descricao)+'</p>':"")+
          '<div class="sigla-grade">'+lista.map(cartaoSigla).join("")+'</div>';
      });
      var agrupadas={};
      grupos.forEach(function(g){(g.siglas||[]).forEach(function(k){agrupadas[k]=1;});});
      var resto=(window.SIGLAS||[]).filter(function(s){return !agrupadas[s.s]&&casa(s);});
      if(resto.length&&(grupoAtivo==="todos")){
        total+=resto.length;
        html+='<h2>Outras siglas</h2><div class="sigla-grade">'+resto.map(cartaoSigla).join("")+'</div>';
      }
    }else{
      var lista2=(window.SIGLAS||[]).filter(casa);
      total=lista2.length;
      html='<div class="sigla-grade">'+lista2.map(cartaoSigla).join("")+'</div>';
    }
    conta.textContent=total+" de "+(window.SIGLAS||[]).length+" siglas";
    grade.innerHTML=html||'<p>Nenhuma sigla encontrada para essa busca.</p>';
  }
  input.addEventListener("input",render);
  var chips=document.getElementById("chipsSigla");
  if(chips)chips.addEventListener("click",function(e){
    var b=e.target.closest?e.target.closest(".chip"):null;
    if(!b)return;
    grupoAtivo=b.getAttribute("data-grupo");
    chips.querySelectorAll(".chip").forEach(function(c){c.classList.toggle("ativo",c===b);});
    render();
  });
  render();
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
      var msg=pct>=80?"Excelente — você está pronto para a entrevista.":pct>=50?"Bom caminho. Revise as NRs dos temas que errou e tente de novo.":"Sem desanimar: volte às NRs resumidas e ao Aulão, depois refaça o quiz.";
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


/* ---------- comentários (giscus) ---------- */
function blocoComentarios(termo){
  return '<section class="comentarios"><h2>💬 Comentários</h2><div class="giscus" data-termo="'+esc(termo)+'"></div></section>';
}
function montarComentarios(){
  document.querySelectorAll('.giscus[data-termo]').forEach(function(el){
    if(el.dataset.montado)return; el.dataset.montado='1';
    var sc=document.createElement('script');
    sc.src='https://giscus.app/client.js';
    sc.setAttribute('data-repo','zambria/espaco-sst');
    sc.setAttribute('data-repo-id','R_kgDOWRu1fw');
    sc.setAttribute('data-category','Comentários');
    sc.setAttribute('data-category-id','DIC_kwDOWRu1f84DNXQK');
    sc.setAttribute('data-mapping','specific');
    sc.setAttribute('data-term',el.dataset.termo);
    sc.setAttribute('data-strict','1');
    sc.setAttribute('data-reactions-enabled','1');
    sc.setAttribute('data-emit-metadata','0');
    sc.setAttribute('data-input-position','bottom');
    sc.setAttribute('data-theme','preferred_color_scheme');
    sc.setAttribute('data-lang','pt');
    sc.setAttribute('crossorigin','anonymous');
    sc.async=true;
    el.appendChild(sc);
  });
}

var cacheAudioLongo={};
function carregarAudioLongo(partes){
  var chave=partes.join(",");
  if(!cacheAudioLongo[chave]){
    cacheAudioLongo[chave]=Promise.all(partes.map(function(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u);return r.text();});}))
    .then(function(textos){
      var b64=textos.join("").replace(/\s+/g,"");
      var bin=atob(b64);var bytes=new Uint8Array(bin.length);
      for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes],{type:"audio/ogg; codecs=opus"}));
    })
    .catch(function(e){delete cacheAudioLongo[chave];throw e;});
  }
  return cacheAudioLongo[chave];
}
function playerLongo(ep){
  return '<div class="player-longo"><button type="button" class="botao ouvir-longo" data-partes="'+esc((ep.partes||[]).join(","))+'">▶ Ouvir episódio ('+esc(ep.duracao)+')</button></div>';
}
function ligarPlayersLongos(){
  Array.prototype.forEach.call(document.querySelectorAll(".ouvir-longo"),function(btn){
    btn.addEventListener("click",function(){
      var partes=btn.dataset.partes.split(",").filter(Boolean);
      btn.disabled=true;btn.textContent="Carregando episódio…";
      carregarAudioLongo(partes)
      .then(function(url){
        var audio=document.createElement("audio");
        audio.controls=true;audio.src=url;audio.style.width="100%";
        btn.parentNode.replaceChild(audio,btn);
        audio.play();
      })
      .catch(function(){btn.disabled=false;btn.textContent="Não carregou — tocar para tentar de novo";});
    });
  });
}

/* ---------- playlist: todos os podcasts longos em sequência ---------- */
function episodiosLongos(){
  var lista=[];
  (window.PODCAST_SERIES||[]).forEach(function(serie){
    serie.episodios.slice().reverse().forEach(function(ep){
      lista.push({serie:serie.serie,titulo:ep.titulo,duracao:ep.duracao,data:ep.data,descricao:ep.descricao,partes:ep.partes||[]});
    });
  });
  return lista;
}
function paginaPlaylist(){
  titulo("Playlist de podcasts do Espaço SST");
  var lista=episodiosLongos();
  main.innerHTML='<h1>▶️ Playlist — podcasts longos</h1>'+
  '<p class="lead">Todos os episódios longos do Espaço SST numa fila só: aperte o play e ouça um atrás do outro, no automático. Se preferir, toque em qualquer episódio da lista para começar por ele.</p>'+
  '<div class="cartao playlist-player" id="playlistPlayer">'+
  '<p class="meta" id="playlistSerie">Pronto para tocar</p>'+
  '<h2 id="playlistTitulo" style="margin:.2em 0">'+esc(lista.length?lista[0].titulo:"")+'</h2>'+
  '<audio id="playlistAudio" controls preload="none" style="width:100%"></audio>'+
  '<div class="playlist-botoes">'+
  '<button type="button" class="botao secundario" id="playlistAnterior">⏮ Anterior</button>'+
  '<button type="button" class="botao" id="playlistPlay">▶ Tocar tudo</button>'+
  '<button type="button" class="botao secundario" id="playlistProxima">Próxima ⏭</button>'+
  '</div>'+
  '<p class="meta" id="playlistEstado">'+lista.length+' episódios na fila, do primeiro ao mais recente.</p>'+
  '</div>'+
  '<ol class="playlist-lista">'+
  lista.map(function(ep,i){
    return '<li><button type="button" class="playlist-item" data-i="'+i+'">'+
    '<span class="playlist-num">'+(i+1)+'</span>'+
    '<span class="playlist-info"><strong>'+esc(ep.titulo)+'</strong>'+
    '<small>'+esc(ep.serie)+' · '+esc(ep.duracao)+' · '+dataBR(ep.data)+'</small></span>'+
    '<span class="playlist-icone" aria-hidden="true">▶</span></button></li>';
  }).join("")+'</ol>';
  var audio=document.getElementById("playlistAudio");
  var atual=-1,carregando=false;
  function marcar(){
    Array.prototype.forEach.call(document.querySelectorAll(".playlist-item"),function(el,i){
      el.classList.toggle("tocando",i===atual);
      if(i===atual)el.setAttribute("aria-current","true");else el.removeAttribute("aria-current");
      el.querySelector(".playlist-icone").textContent=i===atual?(audio.paused?"▶":"⏸"):"▶";
    });
    document.getElementById("playlistAnterior").disabled=atual<=0;
    document.getElementById("playlistProxima").disabled=atual<0||atual>=lista.length-1;
    document.getElementById("playlistPlay").textContent=atual<0?"▶ Tocar tudo":(audio.paused?"▶ Continuar":"⏸ Pausar");
  }
  function tocar(i){
    if(i<0||i>=lista.length||carregando)return;
    atual=i;carregando=true;
    var ep=lista[i];
    document.getElementById("playlistSerie").textContent=ep.serie+" · episódio "+(i+1)+" de "+lista.length+" · "+ep.duracao;
    document.getElementById("playlistTitulo").textContent=ep.titulo;
    document.getElementById("playlistEstado").textContent="Carregando episódio…";
    marcar();
    carregarAudioLongo(ep.partes).then(function(url){
      carregando=false;
      if(atual!==i)return;
      audio.src=url;
      document.getElementById("playlistEstado").textContent="Tocando agora. Ao terminar, o próximo entra sozinho.";
      audio.play();
      marcar();
      if(i+1<lista.length)carregarAudioLongo(lista[i+1].partes).catch(function(){});
    }).catch(function(){
      carregando=false;
      document.getElementById("playlistEstado").textContent="Não carregou — toque no episódio para tentar de novo.";
      marcar();
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll(".playlist-item"),function(el){
    el.addEventListener("click",function(){
      var i=Number(el.dataset.i);
      if(i===atual&&audio.src){if(audio.paused)audio.play();else audio.pause();marcar();}
      else tocar(i);
    });
  });
  document.getElementById("playlistPlay").addEventListener("click",function(){
    if(atual<0)tocar(0);
    else if(audio.paused)audio.play();
    else audio.pause();
    marcar();
  });
  document.getElementById("playlistAnterior").addEventListener("click",function(){tocar(atual-1);});
  document.getElementById("playlistProxima").addEventListener("click",function(){tocar(atual+1);});
  audio.addEventListener("ended",function(){
    if(atual+1<lista.length)tocar(atual+1);
    else{document.getElementById("playlistEstado").textContent="Fim da playlist. Obrigado por ouvir!";marcar();}
  });
  audio.addEventListener("play",marcar);
  audio.addEventListener("pause",marcar);
  marcar();
}
function paginaPodcast(){
  titulo("Podcasts do Espaço SST");
  var eps=window.PODCAST.episodios||[];
  var series=(window.PODCAST_SERIES||[]).map(function(serie){
    return '<h2>🎙️ '+esc(serie.serie)+'</h2><p class="lead">'+esc(serie.descricao)+'</p>'+
    serie.episodios.map(function(ep){
      return '<article class="cartao episodio"><span class="nr-num">'+esc(serie.serie)+'</span><h3 style="margin-top:.4em">'+esc(ep.titulo)+'</h3>'+
      '<p class="meta">'+esc(ep.duracao)+' · publicado em '+dataBR(ep.data)+'</p><p>'+esc(ep.descricao)+'</p>'+playerLongo(ep)+'</article>';
    }).join("");
  }).join("");
  main.innerHTML='<h1>🎧 Podcasts do Espaço SST</h1>'+
  '<div class="cartao dupla"><img src="img/rafael-e-marina.svg" alt="Rafael e Marina, apresentadores dos podcasts do Espaço SST" loading="lazy">'+
  '<p><strong>Rafael e Marina</strong> apresentam os podcasts da casa. Os dois são entusiastas e comentaristas de Segurança e Saúde no Trabalho — estudam e pesquisam o assunto para conversar sobre ele, sem serem formados na área. O conteúdo é de estudo e divulgação e não substitui profissionais habilitados nem o texto oficial das normas.</p></div>'+
  series+
  '<p><a class="botao" href="#/playlist">▶️ Ouvir todos os longos em sequência — Playlist</a></p>'+
  '<h2>🎧 '+esc(window.PODCAST.serie)+'</h2><p class="lead">'+esc(window.PODCAST.descricao)+'</p>'+
  eps.map(function(ep){
    var temResumo=(window.NRS||[]).some(function(nr){return nr.n===ep.nr;});
    return '<article class="cartao episodio"><span class="nr-num">NR-'+ep.nr+(ep.revogada?' · revogada':'')+'</span><h2 style="margin-top:.4em">'+esc(ep.titulo)+'</h2>'+
    '<p class="meta">'+esc(ep.duracao)+' · publicado em '+dataBR(ep.data)+(temResumo?' · <a href="#/nr/'+ep.nr+'">Resumo da NR-'+ep.nr+'</a>':' · episódio histórico: norma revogada, sem resumo vigente')+'</p>'+
    '<audio controls preload="metadata" src="'+esc(ep.arquivo)+'"></audio>'+
    '<h3>Neste episódio</h3><ul class="pontos">'+ep.topicos.map(function(t){return "<li>"+esc(t)+"</li>";}).join("")+'</ul>'+
    '<h3>Perguntas de revisão</h3><ol class="pontos">'+ep.perguntas.map(function(t){return "<li>"+esc(t)+"</li>";}).join("")+'</ol><details class="comentarios-ep"><summary>💬 Comentários deste episódio</summary><div class="giscus" data-termo="podcast-nr-'+ep.nr+'"></div></details></article>';
  }).join("")+
  ((window.NRS||[]).some(function(nr){return !episodioDaNR(nr.n);})?'<h2>Próximos episódios</h2><p class="contagem">Um episódio para cada NR vigente. Os próximos estão em produção:</p>':'<h2>Série completa</h2><p class="contagem">Os 38 episódios estão no ar: as 36 NRs vigentes e as 2 revogadas (NR-2 e NR-27), com o motivo de cada revogação.</p>')+
  '<div class="nr-grade">'+(window.NRS||[]).filter(function(nr){return !episodioDaNR(nr.n);}).map(function(nr){
    return '<div class="cartao em-breve"><span class="nr-num">NR-'+nr.n+'</span><h3>'+esc(nr.titulo)+'</h3><p>Episódio em breve.</p></div>';
  }).join("")+'</div>';
  ligarPlayersLongos();
}

/* ---------- aulão ---------- */
function mdInline(s){
  return esc(s)
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<em>$2</em>")
    .replace(/`([^`]+)`/g,"<code>$1</code>");
}
function mdParaHtml(md){
  var linhas=String(md||"").split("\n"),html="",i=0;
  function ehTabela(l){return /^\s*\|.*\|\s*$/.test(l);}
  function celulas(l){return l.trim().replace(/^\||\|$/g,"").split("|").map(function(c){return c.trim();});}
  while(i<linhas.length){
    var l=linhas[i];
    if(!l.trim()){i++;continue;}
    if(/^###\s/.test(l)){html+="<h3>"+mdInline(l.replace(/^###\s/,""))+"</h3>";i++;continue;}
    if(/^##\s/.test(l)){html+="<h2>"+mdInline(l.replace(/^##\s/,""))+"</h2>";i++;continue;}
    if(/^#\s/.test(l)){html+="<h2>"+mdInline(l.replace(/^#\s/,""))+"</h2>";i++;continue;}
    if(/^\s*(-{3,}|\*{3,})\s*$/.test(l)){html+="<hr>";i++;continue;}
    if(ehTabela(l)&&i+1<linhas.length&&/^\s*\|[\s:|-]+\|\s*$/.test(linhas[i+1])){
      var cab=celulas(l);i+=2;var corpo="";
      while(i<linhas.length&&ehTabela(linhas[i])){
        corpo+="<tr>"+celulas(linhas[i]).map(function(c){return "<td>"+mdInline(c)+"</td>";}).join("")+"</tr>";i++;
      }
      html+="<table><thead><tr>"+cab.map(function(c){return "<th>"+mdInline(c)+"</th>";}).join("")+"</tr></thead><tbody>"+corpo+"</tbody></table>";
      continue;
    }
    if(/^\s*>\s?/.test(l)){
      var cit=[];
      while(i<linhas.length&&/^\s*>\s?/.test(linhas[i])){cit.push(linhas[i].replace(/^\s*>\s?/,""));i++;}
      html+="<blockquote>"+mdParaHtml(cit.join("\n"))+"</blockquote>";continue;
    }
    if(/^\*\*Resposta:\*\*/.test(l.trim())){
      var resp=[l.trim().replace(/^\*\*Resposta:\*\*\s*/,"")];i++;
      while(i<linhas.length&&linhas[i].trim()&&!/^\d+\.\s/.test(linhas[i].trim())&&!/^##\s/.test(linhas[i])){
        resp.push(linhas[i].trim());i++;
      }
      html+="<details><summary>Ver resposta</summary><p>"+mdInline(resp.join(" "))+"</p></details>";continue;
    }
    if(/^\s*[-*]\s+/.test(l)){
      var itens="";
      while(i<linhas.length&&/^\s*[-*]\s+/.test(linhas[i])){
        itens+="<li>"+mdInline(linhas[i].replace(/^\s*[-*]\s+/,""))+"</li>";i++;
      }
      html+="<ul class=\"pontos\">"+itens+"</ul>";continue;
    }
    if(/^\s*\d+\.\s+/.test(l)){
      var itensN="";
      while(i<linhas.length&&/^\s*\d+\.\s+/.test(linhas[i])){
        itensN+="<li>"+mdInline(linhas[i].replace(/^\s*\d+\.\s+/,""))+"</li>";i++;
        if(i<linhas.length&&/^\*\*Resposta:\*\*/.test(linhas[i].trim()))break;
      }
      html+="<ol class=\"pontos\">"+itensN+"</ol>";continue;
    }
    var par=[l.trim()];i++;
    while(i<linhas.length&&linhas[i].trim()&&!/^#{2,3}\s/.test(linhas[i])&&!/^\s*[-*]\s+/.test(linhas[i])&&!/^\s*\d+\.\s+/.test(linhas[i])&&!ehTabela(linhas[i])&&!/^\s*>/.test(linhas[i])&&!/^\*\*Resposta:\*\*/.test(linhas[i].trim())){
      par.push(linhas[i].trim());i++;
    }
    html+="<p>"+mdInline(par.join(" "))+"</p>";
  }
  return html;
}
function paginaAulao(){
  titulo("Aulão SST");
  var dados=window.AULAO||{aulas:[]};
  var aulas=dados.aulas||[];
  var prontas=aulas.filter(function(a){return !a.emBreve;}).length;
  var modulos=[];
  aulas.forEach(function(a){if(modulos.indexOf(a.modulo)<0)modulos.push(a.modulo);});
  main.innerHTML='<h1>🎓 Aulão SST</h1><p class="lead">'+esc(dados.descricao||"")+'</p>'+
  '<p class="contagem">'+prontas+' de '+aulas.length+' aulas no ar · siga a ordem dos módulos ou pule direto para a matéria que você precisa.</p>'+
  modulos.map(function(mod){
    return '<h2 class="modulo-titulo">'+esc(mod)+'</h2><div class="grade">'+
    aulas.filter(function(a){return a.modulo===mod;}).map(function(a){
      if(a.emBreve)return '<div class="cartao em-breve"><h3>'+esc(a.titulo)+'</h3><p>Aula em breve.</p></div>';
      return '<a class="cartao" href="#/aula/'+esc(a.slug)+'"><h3>'+esc(a.titulo)+'</h3><p>'+esc(a.resumo)+'</p>'+
      '<p class="meta">⏱ '+a.tempo+' min de leitura'+(a.nrs&&a.nrs.length?' · '+esc(a.nrs.join(", ")):"")+'</p><p><strong>Começar a aula →</strong></p></a>';
    }).join("")+'</div>';
  }).join("");
}
function paginaAula(slug){
  var aulas=(window.AULAO&&window.AULAO.aulas)||[];
  var aula=aulas.filter(function(a){return a.slug===slug&&!a.emBreve;})[0];
  if(!aula){paginaNaoEncontrada();return;}
  titulo(aula.titulo+" — Aulão SST");
  var idx=aulas.indexOf(aula);
  var ant=null,prox=null;
  for(var i=idx-1;i>=0;i--){if(!aulas[i].emBreve){ant=aulas[i];break;}}
  for(var j=idx+1;j<aulas.length;j++){if(!aulas[j].emBreve){prox=aulas[j];break;}}
  main.innerHTML='<p><a href="#/aulao">← Todas as aulas do Aulão</a></p>'+
  '<span class="nr-num">'+esc(aula.modulo)+'</span><h1>'+esc(aula.titulo)+'</h1>'+
  '<p class="lead">'+esc(aula.resumo)+'</p>'+
  '<p class="meta">⏱ '+aula.tempo+' min de leitura'+(aula.nrs&&aula.nrs.length?' · Normas relacionadas: '+esc(aula.nrs.join(", ")):"")+'</p>'+
  '<article class="aula-corpo">'+mdParaHtml(aula.corpo)+'</article>'+
  '<p>'+(ant?'<a href="#/aula/'+esc(ant.slug)+'">← Aula anterior: '+esc(ant.titulo)+'</a><br>':"")+
  (prox?'<a href="#/aula/'+esc(prox.slug)+'">Próxima aula: '+esc(prox.titulo)+' →</a>':"")+'</p>';
}

function paginaPosts(){
  titulo("Posts");
  main.innerHTML='<h1>Posts</h1><p class="lead">Atualizações das normas e temas práticos de SST, em texto curto e direto.</p>'+
  (window.POSTS||[]).map(cartaoPost).join("");
}

function cartaoNoticia(n){
  return '<article class="cartao noticia"><p class="post-meta">'+dataBR(n.data)+' · '+esc(n.categoria||"SST")+'</p>'+
  '<h3><a href="'+esc(n.url)+'" target="_blank" rel="noopener">'+esc(n.titulo)+'</a></h3><p>'+esc(n.resumo)+'</p>'+
  '<p class="meta">Fonte: <a href="'+esc(n.url)+'" target="_blank" rel="noopener">'+esc(n.fonte)+' ↗</a></p></article>';
}

function grupoNoticia(n){
  var c=norm(n.categoria||"");
  if(/portaria|nr|fundacentro/.test(c))return "Portarias e NRs";
  if(/fiscaliza/.test(c))return "Fiscalização e resgates";
  if(/acidente/.test(c))return "Acidentes";
  return "Debates e decisões";
}
function paginaNoticias(){
  titulo("Notícias de SST");
  var todas=window.NOTICIAS||[];
  var grupoAtivo="todos";
  var grupos=["Portarias e NRs","Fiscalização e resgates","Acidentes","Debates e decisões"];
  main.innerHTML='<h1>Notícias de SST</h1><p class="lead">Portarias do Ministério do Trabalho e Emprego, alterações das Normas Regulamentadoras, fiscalização, Fundacentro e os debates que mexem com a área — sempre com link para a fonte.</p>'+
  '<h2>Fontes oficiais</h2><p>'+
  '<a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/areas-de-atuacao/seguranca-e-saude-no-trabalho" target="_blank" rel="noopener">gov.br/MTE</a> · '+
  '<a href="https://www.in.gov.br" target="_blank" rel="noopener">Diário Oficial da União</a> · '+
  '<a href="https://www.gov.br/fundacentro/pt-br" target="_blank" rel="noopener">Fundacentro</a> · '+
  '<a href="https://mpt.mp.br" target="_blank" rel="noopener">MPT</a> · '+
  '<a href="https://protecao.com.br" target="_blank" rel="noopener">Revista Proteção</a> · '+
  '<a href="https://www.anamt.org.br" target="_blank" rel="noopener">ANAMT</a> · '+
  '<a href="https://abho.org.br" target="_blank" rel="noopener">ABHO</a> · '+
  '<a href="https://www.ilo.org/pt-pt/regions-and-countries/latin-america-and-caribbean/brasil" target="_blank" rel="noopener">OIT Brasil</a></p>'+
  '<div id="noticiasCorpo"></div>'+
  '<p class="meta">Resumo de estudo a partir das fontes citadas. Para decisão e cumprimento, vale sempre o texto oficial publicado no Diário Oficial da União e nos canais do MTE.</p>';
  var corpo=document.getElementById("noticiasCorpo");
  function render(){
    if(!todas.length){corpo.innerHTML='<p>Nenhuma notícia publicada ainda.</p>';return;}
    var hoje=new Date();var isoHoje=hoje.getFullYear()+"-"+String(hoje.getMonth()+1).padStart(2,"0")+"-"+String(hoje.getDate()).padStart(2,"0");
    var destaque=todas[0];
    var html='<h2>'+(destaque.data===isoHoje?"⭐ Notícia do dia":"⭐ Em destaque")+'</h2>'+
      '<div class="noticia-destaque">'+cartaoNoticia(destaque)+'</div>'+
      '<div class="chips" id="chipsNoticia" role="group" aria-label="Grupos de notícias">'+
      '<button type="button" class="chip'+(grupoAtivo==="todos"?" ativo":"")+'" data-grupo="todos">Todas</button>'+
      grupos.map(function(g){return '<button type="button" class="chip'+(grupoAtivo===g?" ativo":"")+'" data-grupo="'+esc(g)+'">'+esc(g)+'</button>';}).join("")+'</div>';
    grupos.forEach(function(g){
      if(grupoAtivo!=="todos"&&grupoAtivo!==g)return;
      var lista=todas.filter(function(n){return grupoNoticia(n)===g;});
      if(!lista.length)return;
      html+='<h2>'+esc(g)+'</h2>'+lista.map(cartaoNoticia).join("");
    });
    corpo.innerHTML=html;
    var chips=document.getElementById("chipsNoticia");
    chips.addEventListener("click",function(e){
      var b=e.target.closest?e.target.closest(".chip"):null;
      if(!b)return;
      grupoAtivo=b.getAttribute("data-grupo");
      render();
    });
  }
  render();
}

function cartaoEquipamento(e){
  return '<article class="cartao"><p class="post-meta">'+esc(e.categoria)+' · CA '+esc(e.ca)+'</p>'+
  '<h3><a href="'+esc(e.url)+'" target="_blank" rel="noopener">'+esc(e.nome)+'</a></h3><p>'+esc(e.uso)+'</p>'+
  '<p class="meta">'+esc(e.preco)+' · '+esc(e.distribuidor)+' · preço consultado em '+dataBR(e.consulta)+'</p>'+
  '<p><a href="'+esc(e.url)+'" target="_blank" rel="noopener">Ver no distribuidor ↗</a></p></article>';
}
function paginaEquipamentos(){
  titulo("Equipamentos de SST");
  var cats=[];
  (window.EQUIPAMENTOS||[]).forEach(function(e){if(cats.indexOf(e.categoria)<0)cats.push(e.categoria);});
  main.innerHTML='<h1>Equipamentos de SST</h1>'+
  '<p class="lead">Curadoria de EPIs para conhecer, comparar e entender para que serve cada um. <strong>O Espaço SST não vende estes produtos:</strong> o link leva ao site do distribuidor, que responde pela venda, entrega, nota fiscal e troca.</p>'+
  '<p>Antes de comprar, confira o <strong>CA (Certificado de Aprovação)</strong> e a especificação na página do distribuidor e se o equipamento é o indicado para o risco da atividade. EPI certo depende da avaliação do risco — esta página é material de estudo e não substitui profissional habilitado nem o PGR da empresa. Preços consultados em 15/12/2026 e sujeitos a mudança.</p>'+
  '<h2>Consultar CA de EPI</h2>'+
  '<p>Digite o número do CA ou o nome do equipamento para buscar entre os '+(window.EQUIPAMENTOS||[]).length+' EPIs curados nesta página. Para validade, fabricante e situação oficial de qualquer CA, consulte a base oficial do governo:</p>'+
  '<label class="contagem" for="buscaCA">Número do CA ou nome do equipamento</label><br>'+
  '<input class="busca" id="buscaCA" type="search" inputmode="numeric" placeholder="Ex.: 46932, luva, capacete…" autocomplete="off">'+
  '<p><a class="botao secundario" href="http://caepi.mte.gov.br/internet/ConsultaCAInternet.aspx" target="_blank" rel="noopener">Base oficial de CA do MTE (CAEPI) ↗</a></p>'+
  '<p class="contagem" id="contaCA"></p><div id="resultadoCA"></div>'+
  '<div id="listaEquipamentos"></div>';
  var input=document.getElementById("buscaCA"),res=document.getElementById("resultadoCA"),conta=document.getElementById("contaCA");
  function renderBusca(){
    var q=norm(input.value.trim());
    if(!q){res.innerHTML="";conta.textContent="";return;}
    var lista=(window.EQUIPAMENTOS||[]).filter(function(e){
      return norm(e.ca+" "+e.nome+" "+e.categoria).indexOf(q)>-1;
    });
    conta.textContent=lista.length?lista.length+" equipamento(s) encontrado(s) na curadoria":"Nenhum CA encontrado na curadoria — confira na base oficial do MTE pelo botão acima.";
    res.innerHTML=lista.length?'<div class="grade">'+lista.map(cartaoEquipamento).join("")+'</div>':"";
  }
  input.addEventListener("input",renderBusca);
  document.getElementById("listaEquipamentos").innerHTML=
    cats.map(function(c){return '<h2>'+esc(c)+'</h2><div class="grade">'+(window.EQUIPAMENTOS||[]).filter(function(e){return e.categoria===c;}).map(cartaoEquipamento).join("")+'</div>';}).join("");
}

document.addEventListener('toggle',function(e){
  if(e.target.classList&&e.target.classList.contains('comentarios-ep')&&e.target.open)montarComentarios();
},true);

function paginaPost(slug){
  var post=(window.POSTS||[]).filter(function(p){return p.slug===slug;})[0];
  if(!post){paginaNaoEncontrada();return;}
  titulo(post.titulo);
  main.innerHTML='<p><a href="#/posts">← Todos os posts</a></p>'+
  '<article class="post-corpo"><p class="post-meta">'+dataBR(post.data)+' · por Érico Vinícius</p>'+
  '<h1>'+esc(post.titulo)+'</h1>'+
  (post.imagem?'<img class="post-img" src="'+esc(post.imagem)+'" alt="Imagem ilustrativa do post: '+esc(post.titulo)+'">':"")+
  post.corpo.map(function(par){return "<p>"+esc(par)+"</p>";}).join("")+
  '<p class="tags">'+esc((post.tags||[]).map(function(t){return "#"+t.replace(/\s+/g,"");}).join(" "))+'</p></article>'+
  blocoComentarios('post-'+post.slug);
  montarComentarios();
}

function paginaSobre(){
  titulo("Sobre");
  main.innerHTML='<h1>Sobre o Espaço SST</h1>'+
  '<p class="lead">O Espaço SST nasceu de uma necessidade simples: estudar Segurança e Saúde no Trabalho sem se perder no juridiquês — e sem depender de material solto pela internet.</p>'+
  '<p>Quem escreve é <strong>Érico Vinícius</strong>, estudante do curso superior de tecnologia em Segurança do Trabalho na Anhanguera, em Brasília. A ideia é transformar o próprio estudo em conteúdo útil: cada norma resumida, cada sigla explicada, cada aula e cada post diário são parte da preparação para atuar na área — e ficam aqui, abertos, para quem estiver no mesmo caminho.</p>'+
  '<p>Aqui você encontra o <a href="#/aulao">Aulão SST</a>, com aulas completas das matérias da área, as 36 Normas Regulamentadoras vigentes resumidas, um glossário de siglas, quiz com explicações, simulações de situações reais dentro da empresa e posts diários sobre atualizações e prática de SST.</p>'+
  '<p>Um aviso importante: este é um material de estudo. Os resumos ajudam a entender e revisar, mas não substituem o texto oficial das normas, publicado pelo <a href="'+OFICIAL+'" target="_blank" rel="noopener">Ministério do Trabalho e Emprego</a>. Na dúvida, vale sempre a norma oficial.</p>'+
  '<p><a class="botao" href="https://www.linkedin.com/in/erico-vinicius-b75bb9a4" target="_blank" rel="noopener">Érico Vinícius no LinkedIn ↗</a></p>';
}

function paginaNaoEncontrada(){
  titulo("Página não encontrada");
  main.innerHTML='<h1>Página não encontrada</h1><p class="lead">O endereço que você acessou não existe neste espaço. Que tal começar pelas NRs ou pelo Aulão?</p>'+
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
    a.classList.toggle("ativo",a.getAttribute("href")==="#/"+(partes[0]||"")||(partes[0]==="nr"&&a.getAttribute("href")==="#/nrs")||(partes[0]==="simulacao"&&a.getAttribute("href")==="#/simulacoes")||(partes[0]==="post"&&a.getAttribute("href")==="#/posts")||(partes[0]==="aula"&&a.getAttribute("href")==="#/aulao")||(["calculadoras","calendario","comparador","checklists","dds"].indexOf(partes[0])>-1&&a.getAttribute("href")==="#/ferramentas"));
  });
  if(!partes.length)paginaInicio();
  else if(partes[0]==="nrs")paginaNRs();
  else if(partes[0]==="nr")paginaNR(Number(partes[1]));
  else if(partes[0]==="siglas")paginaSiglas();
  else if(partes[0]==="quiz")paginaQuiz();
  else if(partes[0]==="simulacoes")paginaSimulacoes();
  else if(partes[0]==="simulacao")paginaSimulacao(partes[1]);
  else if(partes[0]==="podcast")paginaPodcast();
  else if(partes[0]==="playlist")paginaPlaylist();
  else if(partes[0]==="aulao")paginaAulao();
  else if(partes[0]==="aula")paginaAula(partes[1]);
  else if(partes[0]==="posts")paginaPosts();
  else if(partes[0]==="noticias")paginaNoticias();
  else if(partes[0]==="equipamentos")paginaEquipamentos();
  else if(partes[0]==="post")paginaPost(partes[1]);
  else if(partes[0]==="sobre")paginaSobre();
  else if(partes[0]==="busca"&&window.MELHORIAS&&MELHORIAS.paginaBusca)MELHORIAS.paginaBusca(decodeURIComponent(partes.slice(1).join("/")||""));
  else if(partes[0]==="ferramentas"&&window.PAGINAS_FERRAMENTAS)PAGINAS_FERRAMENTAS.paginaFerramentas();
  else if(partes[0]==="calculadoras"&&window.PAGINAS_FERRAMENTAS)PAGINAS_FERRAMENTAS.paginaCalculadoras();
  else if(partes[0]==="calendario"&&window.PAGINAS_FERRAMENTAS)PAGINAS_FERRAMENTAS.paginaCalendario();
  else if(partes[0]==="comparador"&&window.PAGINAS_FERRAMENTAS)PAGINAS_FERRAMENTAS.paginaComparador();
  else if(partes[0]==="checklists"&&window.PAGINAS_FERRAMENTAS)PAGINAS_FERRAMENTAS.paginaChecklists();
  else if(partes[0]==="dds"&&window.PAGINAS_FERRAMENTAS)PAGINAS_FERRAMENTAS.paginaDDS();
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
