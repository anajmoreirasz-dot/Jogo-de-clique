let pontos = 0;
let tempo = 10;
let jogoAtivo = false;
let intervalo;

// PEGAR ELEMENTOS
const inicio = document.getElementById("inicio");
const jogo = document.getElementById("jogo");
const botao = document.getElementById("botao");

const pontosEl = document.getElementById("pontos");
const tempoEl = document.getElementById("tempo");
const recordeInicioEl = document.getElementById("recordeInicio");

// RECORDES
let recorde = localStorage.getItem("recorde") || 0;
recordeInicioEl.textContent = recorde;

// INICIAR JOGO
function iniciarJogo() {
  pontos = 0;
  tempo = 10;
  jogoAtivo = true;

  pontosEl.textContent = pontos;
  tempoEl.textContent = tempo;

  inicio.classList.add("hidden");
  jogo.classList.remove("hidden");
  botao.disabled = false;

  intervalo = setInterval(contadorTempo, 1000);
}

// CONTADOR
function contadorTempo() {
  tempo--;
  tempoEl.textContent = tempo;

  if (tempo === 0) {
    finalizarJogo();
  }
}

// CLIQUES
botao.addEventListener("click", () => {
  if (jogoAtivo) {
    pontos++;
    pontosEl.textContent = pontos;
  }
});

// FIM DO JOGO
function finalizarJogo() {
  clearInterval(intervalo);
  jogoAtivo = false;
  botao.disabled = true;

  if (pontos > recorde) {
    recorde = pontos;
    localStorage.setItem("recorde", recorde);
    alert("🏆 NOVO RECORDE! Pontos: " + pontos);
  } else {
    alert("⏰ Fim de jogo! Pontos: " + pontos);
  }

  recordeInicioEl.textContent = recorde;

  jogo.classList.add("hidden");
  inicio.classList.remove("hidden");
}
