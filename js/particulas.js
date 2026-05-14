/* ============================================= */
/* PARTÍCULAS DE FUNDO - Efeito tecnológico       */
/* ============================================= */
/* Cria pontos que se movem no fundo do hero       */
/* Altere as configurações abaixo para mudar       */
/* a quantidade, tamanho, velocidade e cor         */
/* ============================================= */

(function () {
  // Pega o canvas (área de desenho) do HTML
  var canvas = document.getElementById('particulas-canvas');
  if (!canvas) return; // Se não encontrar, sai

  var ctx = canvas.getContext('2d');

  // --- CONFIGURAÇÕES DAS PARTÍCULAS ---
  var QUANTIDADE = 200;           // Número de partículas (aumente para mais pontos)
  var COR = 'rgba(29, 161, 242,'; // Cor base azul (não mude o formato)
  var VELOCIDADE_MAX = 0.8;      // Velocidade máxima de movimento
  var TAMANHO_MAX = 2;           // Tamanho máximo do ponto
  var DISTANCIA_LINHA = 200;     // Distância para desenhar linhas entre pontos

  var particulas = [];

  // Ajusta o canvas para ocupar a tela toda
  function ajustarTamanho() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  // Cria uma partícula com posição e velocidade aleatórias
  function criarParticula() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * VELOCIDADE_MAX,
      vy: (Math.random() - 0.5) * VELOCIDADE_MAX,
      raio: Math.random() * TAMANHO_MAX + 0.5,
      opacidade: Math.random() * 0.5 + 0.1
    };
  }

  // Inicializa todas as partículas
  function inicializar() {
    ajustarTamanho();
    particulas = [];
    for (var i = 0; i < QUANTIDADE; i++) {
      particulas.push(criarParticula());
    }
  }

  // Loop de animação - executa a cada frame
  function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Atualiza e desenha cada partícula
    for (var i = 0; i < particulas.length; i++) {
      var p = particulas[i];

      // Move a partícula
      p.x += p.vx;
      p.y += p.vy;

      // Se sair da tela, volta do outro lado
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      // Desenha o ponto
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.raio, 0, Math.PI * 2);
      ctx.fillStyle = COR + p.opacidade + ')';
      ctx.fill();

      // Desenha linhas entre partículas próximas
      for (var j = i + 1; j < particulas.length; j++) {
        var p2 = particulas[j];
        var dx = p.x - p2.x;
        var dy = p.y - p2.y;
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < DISTANCIA_LINHA) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = COR + (0.08 * (1 - dist / DISTANCIA_LINHA)) + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animar);
  }

  // Inicia tudo
  inicializar();
  animar();

  // Reajusta ao redimensionar a janela
  window.addEventListener('resize', function () {
    ajustarTamanho();
  });
})();
