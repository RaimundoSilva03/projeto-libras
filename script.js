// Carrega a API oficial do YouTube uma única vez
if (!window.YT && !document.getElementById("youtube-iframe-api")) {
  const tag = document.createElement("script");
  tag.id = "youtube-iframe-api";
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
}

// Máscaras reutilizáveis do quiz (valores em % do tamanho do player).
// topo / base = faixas de cima / de baixo
// retangulos = áreas livres { x, y, w, h } (x e y = canto superior esquerdo)
const MASCARAS = {
  // Moça de branco: etiqueta amarela com o nome do sinal, canto superior esquerdo
  padraoBranco: { topo: 16, retangulos: [{ x: 3, y: 15, w: 45, h: 11 }] },
  // Moça de preto (Débora Libras): título no topo e legenda na parte de baixo
  padraoPreto: { topo: 17, retangulos: [{ x: 28, y: 73, w: 44, h: 12 }] }
};

const dadosCategorias = {
  cores: {
    titulo: "CORES",
    vertical: true, // vídeos Shorts: usa o quadro vertical
    // Tarjas que escondem título/legendas do vídeo no quiz (% da altura do player).
    // topo = faixa de cima | base = faixa de baixo. Ajuste se o texto aparecer.
    mascaraQuiz: { topo: 37, base: 12 },
    itens: [
      { nome: "Azul", corHex: "#2563eb", youtubeId: "f8z8XK7HPbQ", inicio: 10, fim: 13 },
      { nome: "Amarelo", corHex: "#facc15", youtubeId: "f8z8XK7HPbQ", inicio: 7, fim: 8.7 },
      { nome: "Vermelho", corHex: "#ef4444", youtubeId: "f8z8XK7HPbQ", inicio: 15, fim: 18.5 },
      { nome: "Verde", corHex: "#22c55e", youtubeId: "f8z8XK7HPbQ", inicio: 25, fim: 27.6 },
      { nome: "Laranja", corHex: "#f97316", youtubeId: "f8z8XK7HPbQ", inicio: 30, fim: 32.6 },
      { nome: "Roxo", corHex: "#9333ea", youtubeId: "f8z8XK7HPbQ", inicio: 34, fim: 37.6 },
      { nome: "Rosa", corHex: "#ec4899", youtubeId: "f8z8XK7HPbQ", inicio: 44, fim: 46.6 },
      { nome: "Preto", corHex: "#1e293b", youtubeId: "f8z8XK7HPbQ", inicio: 20, fim: 23 },
      { nome: "Branco", corHex: "#ffffff", youtubeId: "f8z8XK7HPbQ", inicio: 49, fim: 51.3 },
      { nome: "Marrom", corHex: "#78350f", youtubeId: "f8z8XK7HPbQ", inicio: 53, fim: 56.1 }
    ]
  },
  animais: {
    titulo: "ANIMAIS",
    itens: [
      { nome: "Cachorro", arquivo: "cachorro", emoji: "🐶", youtubeId: "", inicio: 0, fim: 0 },
      { nome: "Gato", arquivo: "gato", emoji: "🐱", youtubeId: "", inicio: 0, fim: 0 },
      { nome: "Leão", arquivo: "leao", emoji: "🦁", youtubeId: "", inicio: 0, fim: 0 },
      { nome: "Coelho", arquivo: "coelho", emoji: "🐰", youtubeId: "", inicio: 0, fim: 0 },
      { nome: "Peixe", arquivo: "peixe", emoji: "🐟", youtubeId: "", inicio: 0, fim: 0 },
       { nome: "Cavalo", arquivo: "cavalo", emoji: "🐟", youtubeId: "", inicio: 0, fim: 0 }
    ]
  },
  frutas: {
    titulo: "FRUTAS",
    itens: [
      { nome: "Maçã", arquivo: "maca", emoji: "🍎", youtubeId: "", inicio: 0, fim: 0 },
      { nome: "Banana", arquivo: "banana", emoji: "🍌", youtubeId: "", inicio: 0, fim: 0 },
      { nome: "Uva", arquivo: "uva", emoji: "🍇", youtubeId: "", inicio: 0, fim: 0 },
       { nome: "Laranja", arquivo: "laranja", emoji: "🍇", youtubeId: "", inicio: 0, fim: 0 }
    ]
  },
  familia: {
    titulo: "FAMÍLIA",
    mascaraQuiz: MASCARAS.padraoBranco,
    itens: [
      { nome: "Família", arquivo: "familia", emoji: "👨‍👩‍👧‍👦", youtubeId: "2oq3tTjGLeY", vertical: true, inicio: 6, fim: 13 },
      { nome: "Pai", arquivo: "pai", emoji: "👨", youtubeId: "FJWhuzlgRwc", vertical: true, inicio: 7, fim: 11 }, // dando erro
      { nome: "Mãe", arquivo: "mae", emoji: "👩", youtubeId: "rq4rWKPQC4k", vertical: true, inicio: 5, fim: 9 },
      { nome: "Irmão", arquivo: "irmao", emoji: "👦", youtubeId: "wy3GBhsB75E", vertical: true, inicio: 10.1, fim: 11.6, mascaraQuiz: MASCARAS.padraoPreto },
      { nome: "Irmã", arquivo: "irma", emoji: "👧", youtubeId: "wy3GBhsB75E", vertical: true, inicio: 7.9, fim: 9.5, mascaraQuiz: MASCARAS.padraoPreto },
      { nome: "Tio", arquivo: "tio", emoji: "👨", youtubeId: "iU1zAoByRXQ", vertical: true, inicio: 6, fim: 13 },
      { nome: "Tia", arquivo: "tia", emoji: "👩", youtubeId: "Ovc2E7f2wU8", vertical: true, inicio: 6, fim: 13 },
      { nome: "Filho", arquivo: "filho", emoji: "👦", youtubeId: "wy3GBhsB75E", vertical: true, inicio: 15.5, fim: 16.7, mascaraQuiz: MASCARAS.padraoPreto },
      { nome: "Filha", arquivo: "filha", emoji: "👧", youtubeId: "wy3GBhsB75E", vertical: true, inicio: 16.7, fim: 18.2, mascaraQuiz: MASCARAS.padraoPreto },
      { nome: "Prima", arquivo: "prima", emoji: "👧", youtubeId: "D5qVzV9qLJo", vertical: true, inicio: 5, fim: 11 },
      { nome: "Primo", arquivo: "primo", emoji: "👦", youtubeId: "Cd0ZEwKbHj0", vertical: true, inicio: 8, fim: 13 },
      { nome: "Avô", arquivo: "avo_m", emoji: "👴", youtubeId: "pkPi6gJjIyQ", vertical: true, inicio: 7, fim: 14 }, // dando erro
      { nome: "Avó", arquivo: "avo_f", emoji: "👵", youtubeId: "CPA34gdKzbI", vertical: true, inicio: 5.8, fim: 7, mascaraQuiz: MASCARAS.padraoPreto }
    ]
  }
};

// Aviso no console (F12) se algum ID do YouTube estiver digitado errado
Object.entries(dadosCategorias).forEach(([cat, c]) => c.itens.forEach(i => {
  if (i.youtubeId && !/^[\w-]{11}$/.test(i.youtubeId)) {
    console.warn(`ID do YouTube inválido em ${cat} / ${i.nome}: "${i.youtubeId}" (deve ter 11 caracteres)`);
  }
}));

let categoriaAtual = "cores";
let indiceItemAtual = 0;
let estrelas = 0;
let respostaCorretaAtual = null;
let bloqueadoQuiz = false;

// Estado do quiz
const RODADAS_POR_PARTIDA = 5;
const OPCOES_POR_RODADA = 4;
let filaQuiz = [];
let rodadaAtual = 0;
let errouNestaRodada = false;
let timeoutProximaRodada = null;
let idPartida = 0;

let ytPlayerAtual = null;
let videoIdCarregado = "";
let monitorTempoYt = null;
let contadorPlayer = 0; // invalida callbacks de players antigos

function destruirPlayerAtual() {
  contadorPlayer++;
  if (ytPlayerAtual && typeof ytPlayerAtual.destroy === "function") {
    try { ytPlayerAtual.destroy(); } catch (e) {}
  }
  ytPlayerAtual = null;
  videoIdCarregado = "";
}

// --- NAVEGAÇÃO ENTRE TELAS ---
function mostrarTela(idTela) {
  document.querySelectorAll(".tela").forEach(tela => tela.classList.remove("ativa"));
  document.getElementById(idTela).classList.add("ativa");
}

function voltarMenu() {
  limparVideos();
  mostrarTela("tela-menu");
}

function voltarAprender() {
  limparVideos();
  mostrarTela("tela-aprender");
  selecionarItem(indiceItemAtual);
}

function limparVideos() {
  idPartida++;
  clearInterval(monitorTempoYt);
  clearTimeout(timeoutProximaRodada);
  destruirPlayerAtual();
  document.getElementById("container-video").innerHTML = "";
  document.getElementById("quiz-video-box").innerHTML = "";
}

// --- MODO APRENDER ---
function abrirCategoria(categoria) {
  limparVideos();
  categoriaAtual = categoria;
  indiceItemAtual = 0;

  const dados = dadosCategorias[categoria];
  document.getElementById("titulo-categoria-atual").textContent = dados.titulo;

  const listaItens = document.getElementById("lista-itens");
  listaItens.innerHTML = "";

  dados.itens.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.className = "btn-item";
    btn.textContent = item.nome;
    btn.onclick = () => selecionarItem(index);
    listaItens.appendChild(btn);
  });

  mostrarTela("tela-aprender");
  selecionarItem(0);
}

function selecionarItem(index) {
  indiceItemAtual = index;
  const dados = dadosCategorias[categoriaAtual];
  const item = dados.itens[index];

  const botoes = document.querySelectorAll("#lista-itens .btn-item");
  botoes.forEach((btn, i) => {
    btn.classList.toggle("selecionado", i === index);
  });

  document.getElementById("palavra-texto").textContent = item.nome.toUpperCase();

  const visualConceito = document.getElementById("visual-conceito");
  if (item.corHex) {
    visualConceito.innerHTML = `<div style="width:150px; height:150px; border-radius:50%; background:${item.corHex}; border:4px solid #cbd5e1; box-shadow: 0 6px 14px rgba(0,0,0,0.12);"></div>`;
  } else {
    visualConceito.innerHTML = `<img src="midia/${categoriaAtual}/${item.arquivo}.png" alt="${item.nome}" onerror="this.outerHTML='<span>${item.emoji}</span>'">`;
  }

  renderizarVideoLibras("container-video", item);
}

// --- PLAYER HÍBRIDO (LOCAL .MP4 + YOUTUBE) ---
function renderizarVideoLibras(containerId, item) {
  const container = document.getElementById(containerId);
  clearInterval(monitorTempoYt);

  // Quadro vertical (Shorts): definido na categoria ou no próprio item
  const ehVertical = item.vertical || dadosCategorias[categoriaAtual].vertical;
  container.classList.toggle("vertical", Boolean(ehVertical));

  // MODO 1: VÍDEO LOCAL (midia/<categoria>/<arquivo>.mp4) QUANDO NÃO HOUVER youtubeId
  if (!item.youtubeId) {
    destruirPlayerAtual();

    const caminhoVideo = caminhoVideoLocal(categoriaAtual, item);
    container.style.flexDirection = "column";
    container.innerHTML = `
      <div style="width: 100%; flex: 1; position: relative; overflow: hidden; background: #000;">
        <video id="${containerId}-local-video" src="${caminhoVideo}" autoplay muted playsinline style="width:100%; height:100%; object-fit:cover;"></video>
      </div>
      <button type="button" id="${containerId}-btn-repetir" style="width:100%; padding:10px; background:#6d28d9; color:white; border:none; font-weight:bold; cursor:pointer; font-size:1rem;">
        🔄 Repetir Sinal
      </button>`;

    const videoEl = document.getElementById(`${containerId}-local-video`);
    const areaVideo = videoEl.parentElement;

    // Arquivo ausente, nome diferente ou codec não suportado: avisa no console e na tela
    videoEl.onerror = () => {
      console.warn(`Vídeo não carregou: ${caminhoVideo}`);
      areaVideo.innerHTML = `<p style="color:#fff; padding:24px; text-align:center;">🤟 Vídeo do sinal <strong>"${item.nome}"</strong> em breve!</p>`;
    };

    document.getElementById(`${containerId}-btn-repetir`).onclick = () => {
      videoEl.currentTime = 0;
      const tentativa = videoEl.play();
      if (tentativa) tentativa.catch(() => {});
    };
    return;
  }

  // MODO 2: YOUTUBE (Ex: Cores - Sem engasgo na primeira abertura)
  const playerDivId = `${containerId}-yt-player`;

  if (ytPlayerAtual && videoIdCarregado === item.youtubeId && document.getElementById(playerDivId)) {
    const btnRepetir = document.getElementById(`${containerId}-btn-repetir`);
    if (btnRepetir) {
      btnRepetir.onclick = () => tocarTrechoPreciso(item.inicio, item.fim);
    }
    tocarTrechoPreciso(item.inicio, item.fim);
    return;
  }

  destruirPlayerAtual();
  const meuPlayer = contadorPlayer;
  videoIdCarregado = item.youtubeId;
  container.style.flexDirection = "column";
  container.innerHTML = `
    <div style="width: 100%; flex: 1; position: relative; overflow: hidden;">
      <div id="${playerDivId}" style="width: 100%; height: 100%;"></div>
    </div>
    <button type="button" id="${containerId}-btn-repetir" style="width:100%; padding:10px; background:#6d28d9; color:white; border:none; font-weight:bold; cursor:pointer; font-size:1rem;">
      🔄 Repetir Sinal
    </button>`;

  document.getElementById(`${containerId}-btn-repetir`).onclick = () => {
    tocarTrechoPreciso(item.inicio, item.fim);
  };

  const criarPlayer = () => {
    if (meuPlayer !== contadorPlayer || !document.getElementById(playerDivId)) return;
    ytPlayerAtual = new YT.Player(playerDivId, {
      videoId: item.youtubeId,
      playerVars: {
        start: Math.floor(item.inicio || 0),
        autoplay: 1,
        mute: 1,
        rel: 0,
        modestbranding: 1,
        cc_load_policy: 0,
        iv_load_policy: 3,
        controls: 0,
        disablekb: 1,
        fs: 0,
        playsinline: 1
      },
      events: {
        onReady: (event) => {
          if (meuPlayer !== contadorPlayer) return; // player antigo
          // Controle do vídeo só pelo botão "Repetir Sinal":
          // tira o iframe da navegação por Tab (o clique é barrado no CSS)
          event.target.getIframe().setAttribute("tabindex", "-1");
          event.target.mute();
          event.target.playVideo();
          vigiarFimDoTrecho(item.inicio, item.fim);
        },
        onError: (event) => {
          if (meuPlayer !== contadorPlayer) return;
          console.warn(`YouTube não exibiu o vídeo "${item.youtubeId}" (erro ${event.data}) - item "${item.nome}"`);
          const area = document.getElementById(playerDivId)?.parentElement;
          if (area) {
            area.insertAdjacentHTML("beforeend",
              '<div style="position:absolute; inset:0; z-index:3; background:#1e293b; color:#fff; display:flex; align-items:center; justify-content:center; text-align:center; padding:20px;">😕 Não foi possível carregar este vídeo.</div>');
          }
          // No quiz, pula a pergunta cujo vídeo não carrega
          if (containerId === "quiz-video-box") setTimeout(() => pularPerguntaComErro(item), 1500);
        }
      }
    });
  };

  if (window.YT && window.YT.Player) {
    criarPlayer();
  } else {
    window.onYouTubeIframeAPIReady = criarPlayer;
  }
}

function vigiarFimDoTrecho(inicio, fim) {
  clearInterval(monitorTempoYt);
  let comecouATocar = false;

  monitorTempoYt = setInterval(() => {
    if (!ytPlayerAtual || typeof ytPlayerAtual.getPlayerState !== "function") {
      clearInterval(monitorTempoYt);
      return;
    }

    const estado = ytPlayerAtual.getPlayerState();
    const tempoAtual = ytPlayerAtual.getCurrentTime();

    if (estado === YT.PlayerState.PLAYING && tempoAtual >= inicio - 0.3) {
      comecouATocar = true;
    }

    if (comecouATocar && tempoAtual >= fim) {
      ytPlayerAtual.pauseVideo();
      clearInterval(monitorTempoYt);
    }
  }, 150);
}

function tocarTrechoPreciso(inicio, fim) {
  clearInterval(monitorTempoYt);
  if (!ytPlayerAtual || typeof ytPlayerAtual.seekTo !== "function") return;

  ytPlayerAtual.mute();
  ytPlayerAtual.seekTo(inicio, true);
  ytPlayerAtual.playVideo();
  vigiarFimDoTrecho(inicio, fim);
}

// --- MINI-JOGO (QUIZ) ---
function caminhoVideoLocal(categoria, item) {
  return `midia/${categoria}/${item.arquivo}.mp4`;
}

function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Só entram como "pergunta" os itens que realmente têm vídeo do sinal.
// Para .mp4 locais, testa se o arquivo existe e carrega, então o quiz
// se ajusta sozinho conforme os vídeos vão sendo adicionados.
const cacheVideoLocal = {};

function videoLocalExiste(caminho) {
  if (!cacheVideoLocal[caminho]) {
    cacheVideoLocal[caminho] = new Promise(resolve => {
      const teste = document.createElement("video");
      const fim = (resultado) => { teste.removeAttribute("src"); resolve(resultado); };
      teste.preload = "metadata";
      teste.onloadedmetadata = () => fim(true);
      teste.onerror = () => fim(false);
      setTimeout(() => fim(false), 8000);
      teste.src = caminho;
    });
  }
  return cacheVideoLocal[caminho];
}

async function itemTemVideo(item) {
  if (item.youtubeId) return true;
  return videoLocalExiste(caminhoVideoLocal(categoriaAtual, item));
}

// Tarjas sobre o player para esconder textos que entregam a resposta
// (título do vídeo, legendas). Config em dadosCategorias[...].mascaraQuiz
// ou, se preciso, por item em item.mascaraQuiz.
function aplicarMascaraQuiz(containerId, item) {
  const container = document.getElementById(containerId);
  const wrapper = container.firstElementChild;
  if (!wrapper || wrapper.tagName !== "DIV") return;

  wrapper.querySelectorAll(":scope > .mascara-quiz").forEach(m => m.remove());

  const cfg = item.mascaraQuiz || dadosCategorias[categoriaAtual].mascaraQuiz;
  if (!cfg) return;

  const mascara = document.createElement("div");
  mascara.className = "mascara-quiz";
  if (cfg.topo) {
    // O ❓ só cabe em faixas mais altas
    mascara.insertAdjacentHTML("beforeend",
      `<div class="mascara-faixa mascara-topo" style="height:${cfg.topo}%">${cfg.topo >= 25 ? "❓" : ""}</div>`);
  }
  if (cfg.base) {
    mascara.insertAdjacentHTML("beforeend",
      `<div class="mascara-faixa mascara-base" style="height:${cfg.base}%"></div>`);
  }
  (cfg.retangulos || []).forEach(r => {
    mascara.insertAdjacentHTML("beforeend",
      `<div class="mascara-faixa" style="left:${r.x}%; right:auto; top:${r.y}%; width:${r.w}%; height:${r.h}%; border-radius:6px;"></div>`);
  });
  wrapper.appendChild(mascara);
}

function revelarMascaraQuiz() {
  const mascara = document.querySelector("#quiz-video-box .mascara-quiz");
  if (mascara) mascara.classList.add("revelada");
}

function atualizarEstrelas() {
  document.getElementById("estrelas").textContent = estrelas;
}

function mostrarRodadaQuiz() {
  document.getElementById("quiz-rodada").hidden = false;
  document.getElementById("quiz-final").hidden = true;
}

function mostrarMensagemQuiz(html) {
  limparVideos();
  document.getElementById("quiz-rodada").hidden = true;
  const caixa = document.getElementById("quiz-final");
  caixa.innerHTML = html;
  caixa.hidden = false;
}

async function iniciarJogo() {
  limparVideos();
  const minhaPartida = idPartida;
  estrelas = 0;
  rodadaAtual = 0;
  atualizarEstrelas();
  mostrarTela("tela-jogo");

  const itens = dadosCategorias[categoriaAtual].itens;
  // Enquanto confere os vídeos, mostra um aviso de carregamento
  document.getElementById("quiz-rodada").hidden = true;
  const caixa = document.getElementById("quiz-final");
  caixa.innerHTML = '<div class="quiz-final-emoji">⏳</div><p>Preparando o quiz...</p>';
  caixa.hidden = false;

  const temVideo = await Promise.all(itens.map(itemTemVideo));
  if (minhaPartida !== idPartida) return; // a criança saiu da tela enquanto verificava
  const jogaveis = itens.filter((_, i) => temVideo[i]);

  if (jogaveis.length === 0 || itens.length < 2) {
    mostrarMensagemQuiz(`
      <div class="quiz-final-emoji">🚧</div>
      <h3>Os sinais deste tema ainda estão chegando!</h3>
      <p>Volte em breve para praticar.</p>
      <div class="botoes-final">
        <button class="btn-voltar" onclick="voltarAprender()">⬅ Voltar a Aprender</button>
      </div>`);
    return;
  }

  filaQuiz = embaralhar(jogaveis).slice(0, RODADAS_POR_PARTIDA);
  mostrarRodadaQuiz();
  proximaRodadaQuiz();
}

function proximaRodadaQuiz() {
  clearTimeout(timeoutProximaRodada);

  if (rodadaAtual >= filaQuiz.length) {
    mostrarFimDoQuiz();
    return;
  }

  bloqueadoQuiz = true; // só libera quando as opções da nova pergunta estiverem prontas
  errouNestaRodada = false;
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("quiz-progresso").textContent =
    `Pergunta ${rodadaAtual + 1} de ${filaQuiz.length}`;

  const itens = dadosCategorias[categoriaAtual].itens;
  respostaCorretaAtual = filaQuiz[rodadaAtual];

  // 1 correta + distratores da mesma categoria
  const distratores = embaralhar(itens.filter(i => i !== respostaCorretaAtual))
    .slice(0, OPCOES_POR_RODADA - 1);
  const opcoes = embaralhar([respostaCorretaAtual, ...distratores]);

  const gradeOpcoes = document.getElementById("quiz-opcoes");
  gradeOpcoes.innerHTML = "";

  opcoes.forEach(opcao => {
    const btn = document.createElement("button");
    btn.className = "opcao-quiz";

    let visualMini = "";
    if (opcao.corHex) {
      visualMini = `<div style="width:75px; height:75px; border-radius:50%; background:${opcao.corHex}; border:3px solid #cbd5e1;"></div>`;
    } else {
      visualMini = `<img src="midia/${categoriaAtual}/${opcao.arquivo}.png" alt="${opcao.nome}" style="width:85px; height:85px; object-fit:contain;" onerror="this.outerHTML='<span style=\\'font-size:3rem;\\'>${opcao.emoji}</span>'">`;
    }

    btn.innerHTML = `${visualMini}<span>${opcao.nome}</span>`;
    btn.onclick = () => verificarResposta(opcao, btn);
    gradeOpcoes.appendChild(btn);
  });
  bloqueadoQuiz = false;

  // Vídeo por último: se der erro, a pergunta continua respondível
  try {
    renderizarVideoLibras("quiz-video-box", respostaCorretaAtual);
    aplicarMascaraQuiz("quiz-video-box", respostaCorretaAtual);
  } catch (erro) {
    console.error("Erro ao carregar o vídeo da pergunta:", erro);
  }
}

// Vídeo da pergunta não carregou (ID errado, incorporação bloqueada...): pula para a próxima
function pularPerguntaComErro(item) {
  if (respostaCorretaAtual !== item || bloqueadoQuiz) return;
  filaQuiz.splice(rodadaAtual, 1);
  if (filaQuiz.length === 0) {
    mostrarMensagemQuiz(`
      <div class="quiz-final-emoji">🚧</div>
      <h3>Não foi possível carregar os vídeos agora.</h3>
      <div class="botoes-final">
        <button class="btn-voltar" onclick="voltarAprender()">⬅ Voltar a Aprender</button>
      </div>`);
    return;
  }
  proximaRodadaQuiz();
}

function verificarResposta(opcaoEscolhida, botaoClicado) {
  if (bloqueadoQuiz) return;
  const feedback = document.getElementById("quiz-feedback");

  if (opcaoEscolhida.nome === respostaCorretaAtual.nome) {
    bloqueadoQuiz = true;
    // Acertou: nenhuma opção pode mais ser clicada nesta pergunta
    document.querySelectorAll("#quiz-opcoes .opcao-quiz").forEach(b => { b.disabled = true; });
    revelarMascaraQuiz();
    botaoClicado.classList.add("correta");
    feedback.style.color = "#16a34a";

    // Estrela só se acertou de primeira
    if (!errouNestaRodada) {
      estrelas++;
      atualizarEstrelas();
      feedback.textContent = `🎉 Muito bem! Esse é o sinal de ${respostaCorretaAtual.nome}!`;
    } else {
      feedback.textContent = `👏 Isso! Esse é o sinal de ${respostaCorretaAtual.nome}!`;
    }

    rodadaAtual++;
    timeoutProximaRodada = setTimeout(proximaRodadaQuiz, 1800);
  } else {
    errouNestaRodada = true;
    botaoClicado.classList.add("errada");
    botaoClicado.disabled = true;
    feedback.style.color = "#dc2626";
    feedback.textContent = "❌ Quase lá! Veja o sinal de novo e tente outra opção.";

    // Reforço: repete o sinal automaticamente
    const btnRepetir = document.getElementById("quiz-video-box-btn-repetir");
    if (btnRepetir) btnRepetir.click();
  }
}

function mostrarFimDoQuiz() {
  const total = filaQuiz.length;
  const estrelasTexto = "⭐".repeat(estrelas) + "☆".repeat(total - estrelas);

  let mensagem;
  if (estrelas === total) mensagem = "Perfeito! Você acertou tudo de primeira! 🏆";
  else if (estrelas >= total / 2) mensagem = "Muito bem! Você está aprendendo os sinais! 🎉";
  else mensagem = "Bom começo! Vamos treinar mais um pouquinho? 💪";

  mostrarMensagemQuiz(`
    <div class="quiz-final-emoji">🎊</div>
    <h3>Parabéns!</h3>
    <p class="estrelas-final">${estrelasTexto}</p>
    <p>Você acertou <strong>${estrelas}</strong> de <strong>${total}</strong> sinais de primeira.</p>
    <p>${mensagem}</p>
    <div class="botoes-final">
      <button class="btn-jogar" onclick="iniciarJogo()">🔄 Jogar de novo</button>
      <button class="btn-voltar" onclick="voltarAprender()">⬅ Voltar a Aprender</button>
    </div>`);
}
