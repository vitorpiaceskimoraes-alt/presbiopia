let tamanhoAtual = 125;

function alterarFonte(fator) {
  tamanhoAtual += fator * 10;

  if (tamanhoAtual >= 100 && tamanhoAtual <= 200) {
    document.body.style.fontSize = `${tamanhoAtual}%`;
  }
}

function alternarContraste() {
  document.body.classList.toggle('high-contrast');
}

let guiaAtiva = false;
const guia = document.getElementById('reading-guide');

function alternarGuiaLeitura() {
  guiaAtiva = !guiaAtiva;

  if (guia) {
    guia.style.display = guiaAtiva ? 'block' : 'none';
  }
}

document.addEventListener('mousemove', (e) => {
  if (guiaAtiva && guia) {
    guia.style.top = `${e.clientY - 18}px`;
  }
});

function lerPagina() {
  if (!('speechSynthesis' in window)) {
    alert('Seu navegador não suporta a leitura por voz.');
    return;
  }

  window.speechSynthesis.cancel();

  const textoMain = document.querySelector('main');
  if (!textoMain) {
    return;
  }

  const mensagem = new SpeechSynthesisUtterance(textoMain.innerText);
  mensagem.lang = 'pt-BR';
  mensagem.rate = 0.9;
  window.speechSynthesis.speak(mensagem);
}

document.querySelectorAll('.flashcard-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-target');
    const target = document.getElementById(targetId);

    if (!target) {
      return;
    }

    const isHidden = target.hidden;
    target.hidden = !isHidden;
    button.setAttribute('aria-expanded', String(isHidden));
    button.textContent = isHidden ? 'Ver menos' : 'Ver mais';
  });
});
