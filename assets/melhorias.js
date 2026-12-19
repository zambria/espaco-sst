/* Espaço SST — melhorias: busca global, NR do dia, glossário vivo,
   downloads, faixa rolante e impressão.
   Depende apenas dos dados globais do site (NRS, SIGLAS, NOTICIAS,
   POSTS, EQUIPAMENTOS, PODCAST). window.FERRAMENTAS é opcional:
   sem ele, tudo abaixo continua funcionando. */
(function () {
  "use strict";

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function dataBR(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return String(iso || "");
    return p[2] + "/" + p[1] + "/" + p[0];
  }
  function lista(v) { return Array.isArray(v) ? v : []; }
  function truncar(s, max) {
    s = String(s || "").trim();
    if (s.length <= max) return s;
    var corte = s.slice(0, max);
    var espaco = corte.lastIndexOf(" ");
    return (espaco > 60 ? corte.slice(0, espaco) : corte).replace(/[,;:.\s]+$/, "") + "…";
  }
  function ferramentas() {
    return (typeof window !== "undefined" && window.FERRAMENTAS) || {};
  }

  /* ---------------- NR do dia ---------------- */
  function nrDoDia(data) {
    var nrs = lista(window.NRS);
    if (!nrs.length) return null;
    var d = data instanceof Date ? data : new Date();
    /* mesmo resultado o dia todo, muda à meia-noite local */
    var chave = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
    var h = chave;
    h = (h ^ (h << 13)) >>> 0; h = (h ^ (h >> 17)) >>> 0; h = (h ^ (h << 5)) >>> 0;
    return nrs[h % nrs.length];
  }
  function episodioDaNR(n) {
    var eps = lista(window.PODCAST && window.PODCAST.episodios);
    for (var i = 0; i < eps.length; i++) if (eps[i].nr === n) return eps[i];
    return null;
  }
  function cartaoNRDoDia() {
    var nr = nrDoDia();
    if (!nr) return "";
    var ep = episodioDaNR(nr.n);
    return '<article class="cartao nr-do-dia" aria-label="NR do dia">' +
      '<p class="nr-do-dia-selo"><span aria-hidden="true">📅</span> NR do dia</p>' +
      '<span class="nr-num">NR-' + esc(nr.n) + "</span>" +
      "<h3>" + esc(nr.titulo) + "</h3>" +
      "<p>" + esc(truncar(nr.resumo, 220)) + "</p>" +
      '<p class="nr-do-dia-acoes"><a class="botao" href="#/nr/' + esc(nr.n) + '">Ler o resumo da NR-' + esc(nr.n) + "</a>" +
      (ep ? ' <a class="botao secundario" href="#/podcast">🎧 Ouvir o episódio</a>' : "") +
      "</p></article>";
  }

  /* ---------------- busca global ---------------- */
  function pontuar(termos, titulo, corpo) {
    var t = norm(titulo), c = norm(corpo), pontos = 0;
    for (var i = 0; i < termos.length; i++) {
      if (t.indexOf(termos[i]) > -1) pontos += 3;
      else if (c.indexOf(termos[i]) > -1) pontos += 1;
      else return -1; /* todos os termos precisam aparecer */
    }
    return pontos;
  }
  function buscaGlobal(termo) {
    var termos = norm(termo).trim().split(/\s+/).filter(Boolean);
    if (!termos.length) return [];
    var achados = [];
    function add(tipo, titulo, descricao, href, corpo, externo) {
      var p = pontuar(termos, titulo, (descricao || "") + " " + (corpo || ""));
      if (p < 0) return;
      achados.push({
        tipo: tipo, titulo: String(titulo || ""), descricao: truncar(descricao, 200),
        href: href, externo: !!externo, _pontos: p
      });
    }
    lista(window.NRS).forEach(function (nr) {
      add("NRs", "NR-" + nr.n + " — " + nr.titulo, nr.resumo, "#/nr/" + nr.n,
        "nr " + nr.n + " nr-" + nr.n + " " + lista(nr.pontos).join(" ") + " " + (nr.pegadinha || ""));
    });
    lista(window.SIGLAS).forEach(function (s) {
      add("Siglas", s.s + " — " + s.nome, s.desc, "#/siglas", s.s);
    });
    lista(window.NOTICIAS).forEach(function (n) {
      add("Notícias", n.titulo, n.resumo, n.url || "#/noticias",
        (n.categoria || "") + " " + (n.fonte || "") + " " + dataBR(n.data), !!n.url);
    });
    lista(window.POSTS).forEach(function (p) {
      add("Posts", p.titulo, p.resumo, "#/post/" + p.slug,
        lista(p.tags).join(" ") + " " + lista(p.corpo).join(" "));
    });
    lista(window.EQUIPAMENTOS).forEach(function (e) {
      add("Equipamentos", e.nome,
        (e.uso || "") + (e.ca ? " CA " + e.ca + "." : ""),
        e.url || "#/equipamentos",
        (e.categoria || "") + " ca " + (e.ca || "") + " " + (e.distribuidor || ""), !!e.url);
    });
    /* ferramentas, quando os dados existirem */
    var f = ferramentas();
    lista(f.checklists).forEach(function (c) {
      add("Checklists", c.titulo || c.nome, c.descricao || "", "#/checklists",
        lista(c.itens || c.passos).map(textoItem).join(" "));
    });
    lista(f.dds).forEach(function (d) {
      add("DDS", d.titulo || d.tema || d.nome, d.objetivo || d.descricao || "", "#/dds",
        lista(d.roteiro || d.passos).map(textoItem).join(" "));
    });
    achados.sort(function (a, b) { return b._pontos - a._pontos; });
    achados.forEach(function (a) { delete a._pontos; });
    return achados;
  }

  var ATALHOS = [
    { rotulo: "Trabalho em altura", href: "#/busca/altura" },
    { rotulo: "EPI", href: "#/busca/EPI" },
    { rotulo: "PGR", href: "#/busca/PGR" },
    { rotulo: "CIPA", href: "#/busca/CIPA" },
    { rotulo: "Todas as NRs", href: "#/nrs" },
    { rotulo: "Glossário de siglas", href: "#/siglas" },
    { rotulo: "Notícias de SST", href: "#/noticias" },
    { rotulo: "Equipamentos", href: "#/equipamentos" }
  ];

  function paginaBusca(termo) {
    var main = document.getElementById("conteudo");
    if (!main) return;
    termo = String(termo == null ? "" : termo).trim();
    document.title = (termo ? "Busca: " + termo : "Busca") + " | Espaço SST — SST na prática";
    var resultados = termo ? buscaGlobal(termo) : [];
    var ordem = ["NRs", "Siglas", "Notícias", "Posts", "Equipamentos", "Checklists", "DDS"];
    var grupos = "";
    ordem.forEach(function (tipo) {
      var doTipo = resultados.filter(function (r) { return r.tipo === tipo; });
      if (!doTipo.length) return;
      grupos += '<section class="grupo-busca" aria-label="Resultados em ' + esc(tipo) + '">' +
        "<h2>" + esc(tipo) + ' <span class="contagem">(' + doTipo.length + ")</span></h2>" +
        doTipo.map(function (r) {
          var attrs = r.externo ? ' target="_blank" rel="noopener"' : "";
          return '<article class="cartao resultado-busca"><h3><a href="' + esc(r.href) + '"' + attrs + ">" +
            esc(r.titulo) + (r.externo ? ' <span aria-hidden="true">↗</span>' : "") + "</a></h3>" +
            (r.descricao ? "<p>" + esc(r.descricao) + "</p>" : "") + "</article>";
        }).join("") + "</section>";
    });
    main.innerHTML =
      "<h1>Busca no Espaço SST</h1>" +
      '<form class="busca-pagina" id="formBuscaPagina" role="search">' +
      '<label class="contagem" for="campoBuscaPagina">Buscar em NRs, siglas, notícias, posts e equipamentos</label>' +
      '<div class="busca-pagina-linha"><input class="busca" id="campoBuscaPagina" type="search" name="q" ' +
      'value="' + esc(termo) + '" placeholder="Ex.: altura, PGR, luva, fiscalização…" autocomplete="off">' +
      '<button class="botao" type="submit">Buscar</button></div></form>' +
      (termo
        ? '<p class="contagem" role="status">' + resultados.length +
          (resultados.length === 1 ? " resultado" : " resultados") +
          " para “" + esc(termo) + "”</p>" +
          (grupos || '<div class="cartao"><h2>Nada encontrado</h2><p>Tente outra palavra, sem acento mesmo, ou navegue pelos atalhos abaixo.</p></div>' +
            atalhosHtml())
        : '<p class="lead">Digite um tema, uma sigla ou o número de uma norma. Ou comece por um atalho:</p>' + atalhosHtml());
    var form = document.getElementById("formBuscaPagina");
    if (form) form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = document.getElementById("campoBuscaPagina").value.trim();
      location.hash = q ? "#/busca/" + encodeURIComponent(q) : "#/busca";
    });
    var campo = document.getElementById("campoBuscaPagina");
    if (campo && !termo) campo.focus();
    ligarGlossario(main);
  }
  function atalhosHtml() {
    return '<div class="chips atalhos-busca" aria-label="Atalhos de busca">' +
      ATALHOS.map(function (a) {
        return '<a class="chip" href="' + esc(a.href) + '">' + esc(a.rotulo) + "</a>";
      }).join("") + "</div>";
  }

  function montarBuscaTopo() {
    var topo = document.querySelector(".topo-in");
    if (!topo || topo.querySelector(".busca-global")) return;
    var form = document.createElement("form");
    form.className = "busca-global";
    form.setAttribute("role", "search");
    form.innerHTML =
      '<label class="busca-global-rotulo" for="campoBuscaGlobal">Buscar no site</label>' +
      '<input id="campoBuscaGlobal" type="search" name="q" placeholder="Buscar NR, sigla, tema…" autocomplete="off" aria-label="Buscar no Espaço SST">' +
      '<button type="submit" aria-label="Buscar">🔍</button>';
    var menu = topo.querySelector(".menu");
    if (menu) topo.insertBefore(form, menu); else topo.appendChild(form);
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = form.querySelector("input").value.trim();
      location.hash = q ? "#/busca/" + encodeURIComponent(q) : "#/busca";
    });
  }

  /* ---------------- glossário vivo ---------------- */
  /* siglas curtas/ambíguas nunca viram botão no meio do texto */
  var SIGLAS_FORA = { NR: 1, PT: 1, OS: 1, GR: 1, LT: 1, CA: 1, SST: 1 };
  var mapaSiglas = null;
  function siglasSeguras() {
    if (mapaSiglas && Object.keys(mapaSiglas).length) return mapaSiglas;
    mapaSiglas = {};
    lista(window.SIGLAS).forEach(function (s) {
      var chave = String(s.s || "").trim();
      if (chave.length < 3 || SIGLAS_FORA[chave]) return;
      if (!/^[A-ZÀ-Þ][A-ZÀ-Þ0-9]*$/.test(chave)) return;
      mapaSiglas[chave] = s;
    });
    return mapaSiglas;
  }
  function escaparRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function glossarioVivo(htmlOuTexto, jaEscapado) {
    var mapa = siglasSeguras();
    var chaves = Object.keys(mapa).sort(function (a, b) { return b.length - a.length; });
    var texto = String(htmlOuTexto == null ? "" : htmlOuTexto);
    if (!jaEscapado) texto = esc(texto);
    if (!chaves.length) return texto;
    var padrao = new RegExp(
      "(^|[^0-9A-Za-zÀ-ÖØ-öø-ÿ])(" + chaves.map(escaparRegex).join("|") + ")(?![0-9A-Za-zÀ-ÖØ-öø-ÿ])", "g");
    /* só mexe no texto fora de tags e fora de links/botões/código */
    var partes = texto.split(/(<[^>]+>)/g), profundidade = 0;
    return partes.map(function (parte) {
      if (parte.charAt(0) === "<") {
        if (/^<\s*(a|button|code|pre|script|style)[\s>]/i.test(parte)) profundidade++;
        else if (/^<\s*\/\s*(a|button|code|pre|script|style)\s*>/i.test(parte) && profundidade > 0) profundidade--;
        return parte;
      }
      if (profundidade > 0 || !parte) return parte;
      return parte.replace(padrao, function (tudo, antes, sigla) {
        return antes + '<button type="button" class="termo" data-sigla="' + esc(sigla) +
          '" aria-expanded="false" aria-label="' + esc(sigla) + ": " +
          esc(mapa[sigla].nome || "") + ' — ver significado">' + esc(sigla) + "</button>";
      });
    }).join("");
  }

  var popover = null, botaoAberto = null;
  function fecharGlossario(devolverFoco) {
    if (popover) { popover.remove(); popover = null; }
    if (botaoAberto) {
      botaoAberto.setAttribute("aria-expanded", "false");
      botaoAberto.removeAttribute("aria-describedby");
      if (devolverFoco) botaoAberto.focus();
      botaoAberto = null;
    }
    document.removeEventListener("keydown", teclaGlossario, true);
    document.removeEventListener("click", cliqueForaGlossario, true);
  }
  function teclaGlossario(ev) {
    if (ev.key === "Escape") { ev.stopPropagation(); fecharGlossario(true); }
  }
  function cliqueForaGlossario(ev) {
    if (popover && !popover.contains(ev.target) && ev.target !== botaoAberto) fecharGlossario(false);
  }
  function abrirGlossario(botao) {
    var sigla = botao.getAttribute("data-sigla");
    var dados = siglasSeguras()[sigla] ||
      lista(window.SIGLAS).filter(function (s) { return s.s === sigla; })[0];
    if (!dados) return;
    if (botaoAberto === botao) { fecharGlossario(true); return; }
    fecharGlossario(false);
    botaoAberto = botao;
    popover = document.createElement("div");
    popover.className = "glossario-popover";
    popover.id = "glossarioPopover";
    popover.setAttribute("role", "tooltip");
    popover.innerHTML =
      '<button type="button" class="glossario-fechar" aria-label="Fechar significado de ' + esc(sigla) + '">×</button>' +
      "<strong>" + esc(dados.s) + " — " + esc(dados.nome) + "</strong>" +
      "<p>" + esc(dados.desc) + "</p>" +
      '<p><a href="#/siglas">Ver o glossário completo →</a></p>';
    document.body.appendChild(popover);
    botao.setAttribute("aria-expanded", "true");
    botao.setAttribute("aria-describedby", "glossarioPopover");
    var r = botao.getBoundingClientRect();
    var largura = Math.min(320, window.innerWidth - 24);
    popover.style.width = largura + "px";
    var esquerda = Math.max(12, Math.min(r.left, window.innerWidth - largura - 12));
    popover.style.left = esquerda + "px";
    var altura = popover.offsetHeight;
    var topo = r.bottom + 8;
    if (topo + altura > window.innerHeight - 12 && r.top - altura - 8 > 12) topo = r.top - altura - 8;
    popover.style.top = topo + "px";
    popover.querySelector(".glossario-fechar").addEventListener("click", function () { fecharGlossario(true); });
    popover.querySelector("a").addEventListener("click", function () { fecharGlossario(false); });
    document.addEventListener("keydown", teclaGlossario, true);
    setTimeout(function () { document.addEventListener("click", cliqueForaGlossario, true); }, 0);
  }
  function ligarGlossario(raiz) {
    var alvo = raiz || document;
    if (alvo.__glossarioLigado) return;
    alvo.__glossarioLigado = true;
    alvo.addEventListener("click", function (ev) {
      var botao = ev.target.closest ? ev.target.closest("button.termo[data-sigla]") : null;
      if (botao) abrirGlossario(botao);
    });
  }

  /* ---------------- download e textos ---------------- */
  function baixarArquivo(nome, conteudo, tipo) {
    var blob = new Blob([String(conteudo == null ? "" : conteudo)],
      { type: tipo || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = nome || "arquivo.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    return true;
  }
  function textoItem(item) {
    if (item == null) return "";
    if (typeof item === "string") return item;
    return String(item.texto || item.item || item.descricao || item.titulo || "");
  }
  function linhasItens(itens, marcador) {
    return lista(itens).map(function (item, i) {
      var t = textoItem(item);
      var extra = item && typeof item === "object" && item.detalhe ? " — " + item.detalhe : "";
      return (marcador === "numero" ? (i + 1) + ". " : "[ ] ") + t + extra;
    }).filter(function (l) { return l.replace(/^\[ \] |^\d+\. /, "").trim(); });
  }
  function cabecalhoTexto(titulo, subtitulo) {
    var linhas = ["ESPAÇO SST — SST na prática", titulo];
    if (subtitulo) linhas.push(subtitulo);
    linhas.push("Gerado em " + new Date().toLocaleDateString("pt-BR"), "");
    return linhas;
  }
  function rodapeTexto() {
    return ["", "Material de estudo do Espaço SST. Não substitui o texto oficial",
      "das Normas Regulamentadoras nem a avaliação de profissional habilitado."];
  }
  function textoChecklist(c) {
    c = c || {};
    var linhas = cabecalhoTexto("Checklist: " + (c.titulo || c.nome || "sem título"),
      c.descricao || c.subtitulo || "");
    if (c.norma) linhas.push("Norma relacionada: " + c.norma, "");
    if (c.quandoUsar) linhas.push("Quando usar: " + c.quandoUsar, "");
    linhas = linhas.concat(linhasItens(c.itens || c.passos || c.lista, "caixa"));
    if (c.observacao) linhas.push("", "Observação: " + c.observacao);
    linhas.push("", "Responsável: ______________________  Data: ____/____/________");
    return linhas.concat(rodapeTexto()).join("\n") + "\n";
  }
  function textoDDS(d) {
    d = d || {};
    var linhas = cabecalhoTexto("DDS — Diálogo Diário de Segurança",
      d.titulo || d.tema || d.nome || "");
    if (d.duracao) linhas.push("Duração sugerida: " + d.duracao);
    if (d.norma) linhas.push("Norma relacionada: " + d.norma);
    if (d.objetivo || d.descricao) linhas.push("", "Objetivo: " + (d.objetivo || d.descricao));
    var roteiro = linhasItens(d.roteiro || d.passos || d.itens, "numero");
    if (roteiro.length) { linhas.push("", "Roteiro:"); linhas = linhas.concat(roteiro); }
    var perguntas = linhasItens(d.perguntas, "numero");
    if (perguntas.length) { linhas.push("", "Perguntas para a equipe:"); linhas = linhas.concat(perguntas); }
    if (d.fechamento) linhas.push("", "Fechamento: " + d.fechamento);
    linhas.push("", "Conduzido por: ______________________  Data: ____/____/________",
      "Participantes: ______________________________________________");
    return linhas.concat(rodapeTexto()).join("\n") + "\n";
  }

  /* ---------------- faixa rolante ---------------- */
  var CHAVE_FAIXA = "espaco-sst-faixa-fechada";
  function itensFaixa() {
    var itens = [];
    lista(window.NOTICIAS).slice(0, 6).forEach(function (n) {
      if (n.titulo && n.url) itens.push({
        rotulo: "Notícia", texto: n.titulo, href: n.url, externo: true
      });
    });
    var nr = nrDoDia();
    if (nr) itens.push({
      rotulo: "NR do dia",
      texto: "NR-" + nr.n + " — " + nr.titulo, href: "#/nr/" + nr.n
    });
    itens.push(
      { rotulo: "Ferramenta", texto: "Calculadoras de SST: SESMT, CIPA e taxas", href: "#/calculadoras" },
      { rotulo: "Ferramenta", texto: "Checklists prontos para baixar e usar", href: "#/checklists" },
      { rotulo: "DDS", texto: "Temas de Diálogo Diário de Segurança", href: "#/dds" },
      { rotulo: "Glossário", texto: "Siglas de SST explicadas em uma frase", href: "#/siglas" }
    );
    return itens;
  }
  function montarFaixaRolante() {
    if (document.querySelector(".faixa-rolante")) return;
    var fechada = false;
    try { fechada = sessionStorage.getItem(CHAVE_FAIXA) === "1"; } catch (e) { /* sem storage */ }

    var reabrir = document.createElement("button");
    reabrir.type = "button";
    reabrir.className = "faixa-reabrir";
    reabrir.textContent = "🗞️ Manchetes";
    reabrir.setAttribute("aria-label", "Mostrar a faixa de manchetes");
    reabrir.hidden = !fechada;

    var faixa = document.createElement("div");
    faixa.className = "faixa-rolante";
    faixa.setAttribute("role", "region");
    faixa.setAttribute("aria-label", "Manchetes e chamadas do Espaço SST");
    faixa.hidden = fechada;

    var itens = itensFaixa();
    function sequencia(oculta) {
      return '<div class="faixa-sequencia"' + (oculta ? ' aria-hidden="true"' : "") + ">" +
        itens.map(function (item) {
          var attrs = item.externo ? ' target="_blank" rel="noopener"' : "";
          var tab = oculta ? ' tabindex="-1"' : "";
          return '<a class="faixa-item" href="' + esc(item.href) + '"' + attrs + tab + ">" +
            '<span class="faixa-rotulo">' + esc(item.rotulo) + "</span> " + esc(item.texto) + "</a>" +
            '<span class="faixa-separador" aria-hidden="true">•</span>';
        }).join("") + "</div>";
    }
    faixa.innerHTML =
      '<span class="faixa-selo" aria-hidden="true">Espaço SST</span>' +
      '<div class="faixa-janela"><div class="faixa-trilha">' + sequencia(false) + sequencia(true) + "</div></div>" +
      '<button type="button" class="faixa-fechar" aria-label="Fechar a faixa de manchetes">×</button>';

    document.body.appendChild(faixa);
    document.body.appendChild(reabrir);
    document.body.classList.toggle("faixa-aberta", !fechada);

    faixa.querySelector(".faixa-fechar").addEventListener("click", function () {
      faixa.hidden = true;
      reabrir.hidden = false;
      document.body.classList.remove("faixa-aberta");
      try { sessionStorage.setItem(CHAVE_FAIXA, "1"); } catch (e) { /* sem storage */ }
      reabrir.focus();
    });
    reabrir.addEventListener("click", function () {
      faixa.hidden = false;
      reabrir.hidden = true;
      document.body.classList.add("faixa-aberta");
      try { sessionStorage.removeItem(CHAVE_FAIXA); } catch (e) { /* sem storage */ }
      faixa.querySelector(".faixa-fechar").focus();
    });
    /* toque pausa a rolagem enquanto o dedo está na faixa */
    faixa.addEventListener("touchstart", function () { faixa.classList.add("pausada"); }, { passive: true });
    faixa.addEventListener("touchend", function () { faixa.classList.remove("pausada"); }, { passive: true });
  }

  /* ---------------- impressão ---------------- */
  function imprimir() { window.print(); }

  window.MELHORIAS = {
    esc: esc, norm: norm, dataBR: dataBR,
    nrDoDia: nrDoDia, cartaoNRDoDia: cartaoNRDoDia,
    buscaGlobal: buscaGlobal, paginaBusca: paginaBusca,
    montarBuscaTopo: montarBuscaTopo,
    glossarioVivo: glossarioVivo, ligarGlossario: ligarGlossario,
    baixarArquivo: baixarArquivo,
    textoChecklist: textoChecklist, textoDDS: textoDDS,
    montarFaixaRolante: montarFaixaRolante,
    imprimir: imprimir
  };

  function iniciar() {
    montarBuscaTopo();
    montarFaixaRolante();
    ligarGlossario(document);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
