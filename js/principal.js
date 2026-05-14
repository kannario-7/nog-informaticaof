/* ============================================= */
/* PRINCIPAL.JS - Funções principais do site      */
/* ============================================= */
/* Loader, navbar, scroll, menu mobile,            */
/* contadores, lightbox e formulário               */
/* ============================================= */

// =============================================
// 1. LOADER - Tela de carregamento
// =============================================
// O loader aparece por 1.5 segundos e depois some
// Para alterar o tempo, mude o 1500 (em milissegundos)

window.addEventListener('load', function () {
  var loader = document.getElementById('loader');
  if (loader) {
    setTimeout(function () {
      loader.classList.add('escondido');
    }, 1500); // 1500ms = 1.5 segundos
  }
});


// =============================================
// 2. NAVBAR - Efeito ao rolar a página
// =============================================
// Quando rola mais de 50px, a navbar ganha fundo escuro

var navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
});


// =============================================
// 3. MENU MOBILE - Botão hambúrguer
// =============================================
// Abre e fecha o menu no celular

var mobileToggle = document.getElementById('mobile-toggle');
var navbarLinks = document.getElementById('navbar-links');

if (mobileToggle && navbarLinks) {
  mobileToggle.addEventListener('click', function () {
    navbarLinks.classList.toggle('aberto');
  });
}


// =============================================
// 4. SCROLL SUAVE - Links de navegação
// =============================================
// Ao clicar em um link da navbar, rola suavemente
// até a seção correspondente

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var destino = document.querySelector(this.getAttribute('href'));
    if (destino) {
      e.preventDefault();
      // Fecha o menu mobile se estiver aberto
      if (navbarLinks) navbarLinks.classList.remove('aberto');
      // Rola suavemente até a seção
      destino.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// =============================================
// 5. ANIMAÇÃO DE SCROLL - Elementos que aparecem
// =============================================
// Elementos com classe "animar-scroll" ficam invisíveis
// e aparecem quando entram na tela

var observador = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
      }
    });
  },
  {
    threshold: 0.1,    // Aparece quando 10% do elemento está visível
    rootMargin: '0px 0px -50px 0px'
  }
);

// Observa todos os elementos com a classe "animar-scroll"
document.querySelectorAll('.animar-scroll').forEach(function (el) {
  observador.observe(el);
});


// =============================================
// 6. CONTADORES ANIMADOS - Números que sobem
// =============================================
// Os números nos diferenciais animam de 0 até o valor
// O valor final é definido no atributo data-alvo no HTML

var contadoresAnimados = false; // Controle para animar apenas uma vez

var observadorContadores = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting && !contadoresAnimados) {
        contadoresAnimados = true;
        iniciarContadores();
      }
    });
  },
  { threshold: 0.3 }
);

// Observa a seção de diferenciais
var secaoDiferenciais = document.getElementById('diferenciais');
if (secaoDiferenciais) {
  observadorContadores.observe(secaoDiferenciais);
}

// Função que anima cada contador
function iniciarContadores() {
  var contadores = document.querySelectorAll('.dif-numero');

  contadores.forEach(function (contador) {
    var alvo = parseInt(contador.getAttribute('data-alvo')) || 0;
    var duracao = 2000;   // Duração da animação em ms (2 segundos)
    var inicio = Date.now();

    var timer = setInterval(function () {
      var tempo = Date.now() - inicio;
      var progresso = Math.min(tempo / duracao, 1);

      // Easing: desacelera no final para efeito mais suave
      var eased = 1 - Math.pow(1 - progresso, 3);
      contador.textContent = Math.floor(eased * alvo);

      if (progresso >= 1) {
        clearInterval(timer);
        contador.textContent = alvo; // Garante o número exato
      }
    }, 16); // ~60fps
  });
}


// =============================================
// 7. LIGHTBOX - Visualizador de imagens
// =============================================
// Abre uma imagem grande ao clicar na galeria

var lightbox = document.getElementById('lightbox');
var lightboxImg = document.getElementById('lightbox-img');
var indiceAtual = 0;

// Pega todas as imagens da galeria
var imagensGaleria = [];
document.querySelectorAll('.galeria-item img').forEach(function (img) {
  imagensGaleria.push(img.src);
});

// Abre o lightbox na imagem clicada
function abrirLightbox(indice) {
  indiceAtual = indice;
  if (lightbox && lightboxImg && imagensGaleria[indice]) {
    lightboxImg.src = imagensGaleria[indice];
    lightbox.classList.add('aberto');
    document.body.style.overflow = 'hidden'; // Impede scroll
  }
}

// Fecha o lightbox
function fecharLightbox() {
  if (lightbox) {
    lightbox.classList.remove('aberto');
    document.body.style.overflow = ''; // Libera scroll
  }
}

// Navega entre imagens (anterior/próximo)
function navegarLightbox(direcao) {
  indiceAtual += direcao;
  // Volta ao início/fim se passar dos limites
  if (indiceAtual < 0) indiceAtual = imagensGaleria.length - 1;
  if (indiceAtual >= imagensGaleria.length) indiceAtual = 0;
  if (lightboxImg) lightboxImg.src = imagensGaleria[indiceAtual];
}

// Fecha com tecla ESC, navega com setas
document.addEventListener('keydown', function (e) {
  if (!lightbox || !lightbox.classList.contains('aberto')) return;
  if (e.key === 'Escape') fecharLightbox();
  if (e.key === 'ArrowLeft') navegarLightbox(-1);
  if (e.key === 'ArrowRight') navegarLightbox(1);
});


// =============================================
// 8. FORMULÁRIO - Envio via WhatsApp
// =============================================
// Ao enviar o formulário, monta a mensagem e
// abre o WhatsApp com o texto preenchido
// ALTERE O NÚMERO DO WHATSAPP ABAIXO

var NUMERO_WHATSAPP = '5575997085846'; // ALTERE AQUI o número

var formulario = document.getElementById('formulario-contato');

if (formulario) {
  formulario.addEventListener('submit', function (e) {
    e.preventDefault(); // Impede o envio padrão

    // Pega os valores dos campos
    var nome = document.getElementById('form-nome').value;
    var email = document.getElementById('form-email').value;
    var telefone = document.getElementById('form-telefone').value;
    var mensagem = document.getElementById('form-mensagem').value;

    // Monta a mensagem para o WhatsApp
    var texto =
      '*Nova mensagem do site NogDados*%0A%0A' +
      '*Nome:* ' + encodeURIComponent(nome) + '%0A' +
      '*E-mail:* ' + encodeURIComponent(email) + '%0A' +
      '*Telefone:* ' + encodeURIComponent(telefone) + '%0A' +
      '*Mensagem:* ' + encodeURIComponent(mensagem);

    // Abre o WhatsApp com a mensagem
    window.open('https://wa.me/' + NUMERO_WHATSAPP + '?text=' + texto, '_blank');

    // Limpa o formulário
    formulario.reset();
  });
}
