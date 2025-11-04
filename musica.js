const musica = document.getElementById("musica");
const botao = document.getElementById("botao-musica");
let tocando = false;

// Função para alternar play/pause
botao.addEventListener("click", () => {
  if (!tocando) {
    musica.play();
    musica.muted = false;
    tocando = true;
    botao.textContent = "⏸️ Pausar Música";
  } else {
    musica.pause();
    tocando = false;
    botao.textContent = "🎵 Tocar Música";
  }
});

