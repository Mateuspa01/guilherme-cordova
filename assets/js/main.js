/* Guilherme Cordova — Landing page */
(function () {
  'use strict';

  /* =========================================================
     CONFIGURAÇÃO
     Coloque aqui o número do WhatsApp com DDI + DDD, só dígitos.
     Ex.: '5511999998888'
     ========================================================= */
  var WHATSAPP = '556596780369';

  function linkWhats(msg) {
    var base = WHATSAPP ? 'https://wa.me/' + WHATSAPP : 'https://wa.me/';
    return base + '?text=' + encodeURIComponent(msg);
  }

  function prepararLinkWhats(a) {
    a.href = linkWhats(a.getAttribute('data-wa'));
    a.target = '_blank';
    a.rel = 'noopener';
  }

  /* ---------- Dados ---------- */
  /* Condições de pagamento, mostradas em todas as modalidades */
  var CONDICOES = ['5% de desconto no Pix', '15% de desconto em dupla', 'Em até 6x no cartão sem juros'];

  var MODALIDADES = [
    {
      label: 'Consultoria online',
      desc: 'Treino individual para a sua rotina, com ajustes e suporte pelo WhatsApp, de onde você estiver. Cada protocolo de treino dura 2 meses, com o treino atualizado entre 4 e 10 semanas pelo app MFit Personal.',
      planos: [
        { nome: '1 protocolo', periodo: '2 meses de treino', preco: '300', sub: 'Pagamento único' },
        { nome: '3 protocolos', periodo: '6 meses de treino', preco: '700', economia: '200' },
        { nome: '10 protocolos', periodo: '20 meses de treino', preco: '1.900', economia: '1.100', melhor: true }
      ]
    },
    {
      label: 'Presencial 5x/semana',
      desc: 'Acompanhamento presencial com foco total em você, 5 vezes por semana. Aula individual ou em dupla, com foco em técnica, postura e execução, planejamento completo e avaliação física inclusa. Você tem direito a 1 aula experimental.',
      planos: [
        { nome: 'Mensal', periodo: '1 mês', preco: '850', sub: 'Pagamento mensal' },
        { nome: 'Trimestral', periodo: '3 meses', parcelas: 3, preco: '800', total: '2.400', economia: '150' },
        { nome: 'Anual', periodo: '12 meses', parcelas: 12, preco: '700', total: '8.400', economia: '1.800', melhor: true },
        { nome: 'Semestral', periodo: '6 meses', parcelas: 6, preco: '750', total: '4.500', economia: '600' }
      ]
    },
    {
      label: 'Presencial 3x/semana',
      desc: 'Acompanhamento presencial com foco total em você, 3 vezes por semana. Aula individual ou em dupla, com foco em técnica, postura e execução, planejamento completo e avaliação física inclusa. Você tem direito a 1 aula experimental.',
      planos: [
        { nome: 'Mensal', periodo: '1 mês', preco: '650', sub: 'Pagamento mensal' },
        { nome: 'Trimestral', periodo: '3 meses', parcelas: 3, preco: '600', total: '1.800', economia: '150' },
        { nome: 'Anual', periodo: '12 meses', parcelas: 12, preco: '500', total: '6.000', economia: '1.800', melhor: true },
        { nome: 'Semestral', periodo: '6 meses', parcelas: 6, preco: '550', total: '3.300', economia: '600' }
      ]
    }
  ];

  /* Antes e depois: cada aluno(a) tem as fotos de frente, perfil e costas,
     nessa ordem (a mesma dos botões de ângulo). Use null para um ângulo
     sem foto: o botão dele some para esse aluno. */
  var ALUNAS = [
    {
      pessoa: 'aluna',
      objetivo: 'Emagrecimento',
      angulos: [
        { alt: 'de frente', antes: 'assets/img/frente-antes.webp', depois: 'assets/img/frente-depois.webp' },
        { alt: 'de perfil', antes: 'assets/img/perfil-antes.webp', depois: 'assets/img/perfil-depois.webp' },
        { alt: 'de costas', antes: 'assets/img/costas-antes.webp', depois: 'assets/img/costas-depois.webp' }
      ]
    },
    {
      pessoa: 'aluna',
      objetivo: 'Emagrecimento',
      angulos: [
        { alt: 'de frente', antes: 'assets/img/aluna2-frente-antes.webp', depois: 'assets/img/aluna2-frente-depois.webp' },
        { alt: 'de perfil', antes: 'assets/img/aluna2-perfil-antes.webp', depois: 'assets/img/aluna2-perfil-depois.webp' },
        { alt: 'de costas', antes: 'assets/img/aluna2-costas-antes.webp', depois: 'assets/img/aluna2-costas-depois.webp' }
      ]
    },
    {
      pessoa: 'aluno',
      objetivo: 'Hipertrofia',
      angulos: [
        { alt: 'de frente', antes: 'assets/img/aluno3-frente-antes.webp', depois: 'assets/img/aluno3-frente-depois.webp' },
        { alt: 'de perfil', antes: 'assets/img/aluno3-perfil-antes.webp', depois: 'assets/img/aluno3-perfil-depois.webp' },
        { alt: 'de costas', antes: 'assets/img/aluno3-costas-antes.webp', depois: 'assets/img/aluno3-costas-depois.webp' }
      ]
    },
    {
      pessoa: 'aluno',
      objetivo: 'Hipertrofia',
      angulos: [
        { alt: 'de frente', antes: 'assets/img/aluno4-frente-antes.webp', depois: 'assets/img/aluno4-frente-depois.webp' },
        null,
        { alt: 'de costas', antes: 'assets/img/aluno4-costas-antes.webp', depois: 'assets/img/aluno4-costas-depois.webp' }
      ]
    }
  ];

  /* Para incluir um parceiro, copie uma linha e troque os dados.
     A logo vai em assets/img/. "cupom" e "beneficio" são opcionais. */
  var PARCEIROS = [
    {
      nome: 'Atacadão do Shape',
      logo: 'assets/img/parceiro-atacadao-do-shape.webp',
      beneficio: '10% de desconto',
      cupom: 'TEAMCORDOVA10',
      link: 'https://www.instagram.com/atacadaodoshape',
      linkTexto: 'Ver no Instagram'
    },
    {
      nome: 'Academia Lotus',
      logo: 'assets/img/parceiro-academia-lotus.webp',
      logoFundo: '#000', /* logo com fundo escuro: o quadro acompanha */
      beneficio: 'Desconto exclusivo para alunos',
      oferta: { valor: '18% OFF', texto: 'em qualquer plano' },
      link: 'https://www.instagram.com/lotusfitnesscac/',
      linkTexto: 'Ver no Instagram'
    },
    {
      nome: 'Arena Academia',
      logo: 'assets/img/parceiro-arena-academia.webp',
      logoFundo: '#000', /* logo com fundo escuro: o quadro acompanha */
      beneficio: 'Desconto exclusivo para alunos',
      oferta: { valor: '15% OFF', texto: 'em qualquer plano' },
      link: 'https://www.instagram.com/arena_academia_ct01/',
      linkTexto: 'Ver no Instagram'
    }
  ];

  /* Certificações, na ordem em que aparecem no carrossel.
     Para incluir uma, copie uma linha; a imagem vai em assets/img/. */
  var CERTIFICACOES = [
    { titulo: 'Licenciatura em Educação Física', instituicao: 'Universidade do Estado de Mato Grosso (UNEMAT)', detalhe: '2025', img: 'assets/img/cert-unemat-licenciatura.webp' },
    { titulo: 'Dor no Nervo Ciático', instituicao: 'Citius', detalhe: '2026 · 10 horas', img: 'assets/img/cert-citius-nervo-ciatico.webp' },
    { titulo: 'Curso de Ginástica Funcional', instituicao: 'Dias Fitness', detalhe: '2026 · 40 horas', img: 'assets/img/cert-ginastica-funcional.webp' },
    { titulo: 'Treinamento para Gestantes', instituicao: 'Citius', detalhe: '2026 · 10 horas', img: 'assets/img/cert-citius-gestantes.webp' },
    { titulo: '8º Congresso Brasileiro de Educação Física', instituicao: 'Citius', detalhe: '2026 · 10 horas', img: 'assets/img/cert-congresso-citius.webp' },
    { titulo: 'Workshop Exercício na Gravidez e Pós-parto', instituicao: 'Heringer Fitness', detalhe: '2025 · 4 horas', img: 'assets/img/cert-gravidez-pos-parto.webp' },
    { titulo: 'Congresso Lume Fitness', instituicao: 'Lume Cursos', detalhe: '2024 · 20 horas', img: 'assets/img/cert-congresso-lume.webp' },
    { titulo: "Sardinha's Workshop Day", instituicao: "Sardinha's Gym", detalhe: '2023 · 14 horas', img: 'assets/img/cert-sardinhas-workshop.webp' },
    { titulo: 'Metodologia de Treinamento Otimizando Resultados', instituicao: 'Capacitação Profissional MTOR', detalhe: '2023 · 16 horas', img: 'assets/img/cert-mtor.webp' }
  ];

  var FAQS = [
    { q: 'O acompanhamento é online ou presencial?', a: 'Você pode escolher entre acompanhamento online ou presencial, de acordo com sua rotina e seus objetivos. Em ambas as modalidades o planejamento é individualizado!' },
    { q: 'Preciso ter academia?', a: 'Não necessariamente! Os treinos podem ser adaptados à estrutura que você tem disponível, seja em academia, condomínio ou em casa. O planejamento será elaborado considerando a sua realidade.' },
    { q: 'Nunca treinei. Consigo acompanhar?', a: 'Com certeza! Você não precisa ter experiência para começar. O treinamento será desenvolvido respeitando seu nível de condicionamento físico, suas limitações e sua evolução. Vamos construir sua evolução passo a passo juntos!' },
    { q: 'Como funciona o suporte?', a: 'Durante todo o acompanhamento, você terá contato direto comigo para tirar dúvidas, receber orientações e compartilhar suas dificuldades e evoluções. Estarei disponível para acompanhar seu progresso, orientar a execução dos exercícios e realizar ajustes no planejamento sempre que necessário. Meu objetivo é que você não se sinta sozinho durante o processo e tenha suporte profissional em cada etapa da sua rotina de treino!' },
    { q: 'Posso cancelar?', a: 'Sim! Você pode solicitar o cancelamento do acompanhamento a qualquer momento. Porém, conforme estabelecido no contrato de prestação de serviços, não haverá reembolso dos valores pagos em caso de cancelamento antecipado, mas você pode optar por passar o plano contratado para um terceiro. As condições de encerramento e demais obrigações seguem as cláusulas acordadas no momento da contratação.' }
  ];

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* ---------- Links de WhatsApp ---------- */
  document.querySelectorAll('[data-wa]').forEach(prepararLinkWhats);

  /* ---------- Ano do rodapé ---------- */
  var anoEl = document.getElementById('ano');
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  /* ---------- Parceiros ---------- */
  var parceirosEl = document.getElementById('parceiros-lista');
  PARCEIROS.forEach(function (p) {
    var card = el('article', 'parceiro card');

    var logoBox = el('div', 'parceiro-logo');
    if (p.logo) {
      var img = el('img');
      img.src = p.logo;
      img.alt = 'Logo ' + p.nome;
      img.loading = 'lazy';
      logoBox.appendChild(img);
      if (p.logoFundo) {
        logoBox.style.background = p.logoFundo;
        logoBox.classList.add('logo-cheia');
      }
    } else {
      logoBox.classList.add('sem-logo');
      logoBox.appendChild(el('span', null, p.nome));
      logoBox.setAttribute('aria-hidden', 'true');
    }
    card.appendChild(logoBox);

    card.appendChild(el('h3', null, p.nome));
    if (p.beneficio) card.appendChild(el('p', 'parceiro-beneficio', p.beneficio));

    if (p.cupom) {
      var cupom = el('button', 'parceiro-cupom');
      cupom.type = 'button';
      cupom.appendChild(el('span', 'parceiro-cupom-rotulo', 'Cupom'));
      cupom.appendChild(el('strong', null, p.cupom));
      var acao = el('span', 'parceiro-cupom-acao', 'Copiar');
      cupom.appendChild(acao);
      cupom.setAttribute('aria-label', 'Copiar cupom ' + p.cupom);
      cupom.addEventListener('click', function () {
        var ok = function () {
          acao.textContent = 'Copiado!';
          cupom.classList.add('copiado');
          setTimeout(function () {
            acao.textContent = 'Copiar';
            cupom.classList.remove('copiado');
          }, 2000);
        };
        if (navigator.clipboard) navigator.clipboard.writeText(p.cupom).then(ok, function () {});
      });
      card.appendChild(cupom);
    }

    if (p.oferta) {
      var oferta = el('div', 'parceiro-cupom parceiro-oferta');
      oferta.appendChild(el('strong', null, p.oferta.valor));
      oferta.appendChild(el('span', 'parceiro-oferta-texto', p.oferta.texto));
      card.appendChild(oferta);
    }

    if (p.link) {
      var a = el('a', 'btn-borda parceiro-link', p.linkTexto || 'Conhecer');
      a.href = p.link;
      a.target = '_blank';
      a.rel = 'noopener';
      card.appendChild(a);
    }

    parceirosEl.appendChild(card);
  });

  /* ---------- Scroll suave com inércia (Lenis) ---------- */
  var semMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var OFFSET_NAV = -96; /* mesma folga do scroll-padding-top no CSS */
  var lenis = null;

  if (window.Lenis && !semMovimento) {
    lenis = new window.Lenis({
      lerp: 0.09,            /* quanto menor, mais longo o deslize */
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false       /* no celular mantém a rolagem nativa, que já tem inércia */
    });
    function quadro(t) { lenis.raf(t); requestAnimationFrame(quadro); }
    requestAnimationFrame(quadro);
  }

  function rolarPara(alvo) {
    if (lenis) {
      lenis.scrollTo(alvo, { offset: alvo === 0 ? 0 : OFFSET_NAV, duration: 1.2 });
    } else if (alvo === 0) {
      window.scrollTo({ top: 0, behavior: semMovimento ? 'auto' : 'smooth' });
    } else {
      alvo.scrollIntoView({ behavior: semMovimento ? 'auto' : 'smooth' });
    }
  }

  /* Links internos (#secao) deslizam com o mesmo movimento */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains('pular')) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var alvo = document.getElementById(id);
    if (!alvo) return;
    e.preventDefault();
    rolarPara(id === 'topo' ? 0 : alvo);
    if (history.replaceState) history.replaceState(null, '', id === 'topo' ? location.pathname + location.search : '#' + id);
  });

  /* ---------- Barra de rolagem que aparece só em uso ---------- */
  var raizDoc = document.documentElement;
  var timerBarra;
  function mostrarBarra() {
    raizDoc.classList.add('barra-ativa');
    clearTimeout(timerBarra);
    timerBarra = setTimeout(function () { raizDoc.classList.remove('barra-ativa'); }, 1100);
  }
  window.addEventListener('scroll', mostrarBarra, { passive: true });
  /* aproximar o mouse da borda direita também revela a barra */
  window.addEventListener('mousemove', function (e) {
    if (e.clientX >= raizDoc.clientWidth - 14) mostrarBarra();
  }, { passive: true });

  /* ---------- Nav compacta ao rolar ---------- */
  var nav = document.getElementById('nav');
  var ultimoY = window.scrollY || 0;
  var compacta = false;
  window.addEventListener('scroll', function () {
    var y = window.scrollY || 0;
    var deveCompactar = y > 40 && (y > ultimoY || compacta);
    if (deveCompactar !== compacta) {
      compacta = deveCompactar;
      nav.classList.toggle('compacta', compacta);
    }
    ultimoY = y;
  }, { passive: true });

  /* ---------- Planos ---------- */
  var abasEl = document.getElementById('abas');
  var descEl = document.getElementById('aba-desc');
  var planosEl = document.getElementById('planos');
  var condicoesEl = document.getElementById('condicoes');
  CONDICOES.forEach(function (c) {
    condicoesEl.appendChild(el('li', null, c));
  });
  condicoesEl.hidden = false;
  var abaAtual = 0;
  var botoesAba = [];
  var primeiraVez = true;

  /* reinicia uma animação CSS ligada a uma classe */
  function reanimar(n, cls) {
    n.classList.remove(cls);
    void n.offsetWidth;
    n.classList.add(cls);
  }

  function renderPlanos() {
    var mod = MODALIDADES[abaAtual];
    descEl.textContent = mod.desc;
    if (!primeiraVez) { reanimar(descEl, 'trocou'); reanimar(planosEl, 'trocou'); }
    primeiraVez = false;
    planosEl.style.setProperty('--n', mod.planos.length);
    planosEl.classList.toggle('quatro', mod.planos.length > 3);
    planosEl.setAttribute('aria-labelledby', 'aba-' + abaAtual);
    planosEl.innerHTML = '';

    mod.planos.forEach(function (p, i) {
      var card = el('article', 'plano card' + (p.melhor ? ' melhor destaque' : ''));
      card.style.setProperty('--i', i);
      if (p.melhor) card.appendChild(el('span', 'plano-selo', 'Melhor custo-benefício'));
      card.appendChild(el('h3', null, p.nome));
      card.appendChild(el('p', 'plano-periodo', p.periodo));
      card.appendChild(el('div', 'plano-div'));

      var preco = el('p', 'plano-preco');
      preco.appendChild(el('span', null, (p.parcelas ? p.parcelas + 'x ' : '') + 'R$ '));
      preco.appendChild(el('strong', null, p.preco));
      card.appendChild(preco);

      card.appendChild(el('p', 'plano-sub', p.total ? 'Total de R$ ' + p.total : (p.sub || '')));
      var eco = el('span', 'plano-economia' + (p.economia ? '' : ' oculta'), 'Economia de R$ ' + (p.economia || '0'));
      if (!p.economia) eco.setAttribute('aria-hidden', 'true');
      card.appendChild(eco);

      var btn = el('a', 'cta', 'Quero este plano');
      btn.setAttribute('data-wa', 'Olá, Guilherme! Quero o plano ' + p.nome + ' (' + p.periodo + ') de ' + mod.label + ' — ' + (p.parcelas ? p.parcelas + 'x de R$ ' + p.preco + ' (total R$ ' + p.total + ')' : 'R$ ' + p.preco) + '.');
      btn.setAttribute('aria-label', 'Quero o plano ' + p.nome + ', ' + mod.label);
      prepararLinkWhats(btn);
      card.appendChild(btn);

      planosEl.appendChild(card);
    });
  }

  function selecionarAba(i, focar) {
    abaAtual = i;
    botoesAba.forEach(function (b, j) {
      var on = j === i;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    if (focar) botoesAba[i].focus();
    renderPlanos();
  }

  MODALIDADES.forEach(function (m, i) {
    var b = el('button', 'aba', m.label);
    b.type = 'button';
    b.id = 'aba-' + i;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'planos');
    b.addEventListener('click', function () { selecionarAba(i); });
    b.addEventListener('keydown', function (e) {
      var n = MODALIDADES.length;
      if (e.key === 'ArrowRight') { e.preventDefault(); selecionarAba((i + 1) % n, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); selecionarAba((i - 1 + n) % n, true); }
    });
    botoesAba.push(b);
    abasEl.appendChild(b);
  });
  selecionarAba(0);

  /* ---------- Antes e depois ---------- */
  var comparador = document.getElementById('comparador');
  var slider = document.getElementById('slider');
  var imgAntes = document.getElementById('img-antes');
  var imgDepois = document.getElementById('img-depois');
  var botoesAngulo = document.querySelectorAll('#angulos .pill');

  function moverSlider() { comparador.style.setProperty('--pos', slider.value + '%'); }
  slider.addEventListener('input', moverSlider);

  var botoesAluna = document.querySelectorAll('#alunas .pill');
  var chipAluna = document.getElementById('aluna-chip');
  var alunaAtual = 0;
  var anguloAtual = 0;

  function marcar(botoes, i) {
    botoes.forEach(function (x, j) { x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
  }

  /* carrega a foto antes de exibir, para a troca ser um fade e não um "pisca" */
  function carregar(src) {
    var im = new Image();
    im.src = src;
    if (im.decode) return im.decode().catch(function () {});
    return new Promise(function (ok) { im.onload = im.onerror = ok; });
  }

  var trocaAtual = 0;
  function mostrarFoto() {
    var p = ALUNAS[alunaAtual];
    var a = p.angulos[anguloAtual];
    var minha = ++trocaAtual;
    comparador.classList.add('trocando');
    var espera = new Promise(function (ok) { setTimeout(ok, 220); });
    Promise.all([carregar(a.antes), carregar(a.depois), espera]).then(function () {
      if (minha !== trocaAtual) return; /* outro clique chegou antes */
      imgAntes.src = a.antes;
      imgAntes.alt = 'Antes: ' + p.pessoa + ' ' + a.alt;
      imgDepois.src = a.depois;
      imgDepois.alt = 'Depois: ' + p.pessoa + ' ' + a.alt;
      slider.value = 50;
      moverSlider();
      comparador.classList.remove('trocando');
    });
  }

  botoesAluna.forEach(function (b, i) {
    b.addEventListener('click', function () {
      alunaAtual = i;
      anguloAtual = 0;
      marcar(botoesAluna, i);
      marcar(botoesAngulo, 0);
      botoesAngulo.forEach(function (x, j) { x.hidden = !ALUNAS[i].angulos[j]; });
      chipAluna.textContent = ALUNAS[i].objetivo;
      mostrarFoto();
    });
  });

  botoesAngulo.forEach(function (b, i) {
    b.addEventListener('click', function () {
      anguloAtual = i;
      marcar(botoesAngulo, i);
      mostrarFoto();
    });
  });

  /* ---------- Certificações: carrossel com zoom ---------- */
  (function () {
    var raiz = document.getElementById('certs');
    if (!raiz) return;
    var palco = document.getElementById('certs-palco');
    var legenda = document.getElementById('certs-legenda');
    var titulo = document.getElementById('cert-titulo');
    var info = document.getElementById('cert-info');
    var pontosEl = document.getElementById('cert-pontos');
    var btnPausa = document.getElementById('cert-pausa');
    var zoom = document.getElementById('cert-zoom');
    var zoomImg = document.getElementById('cert-zoom-img');
    var parado = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var INTERVALO = 5500; /* tempo de cada certificado em destaque */
    var n = CERTIFICACOES.length;
    var atual = 0;
    var cards = [];
    var pontos = [];

    CERTIFICACOES.forEach(function (c, i) {
      var card = el('button', 'cert');
      card.type = 'button';
      card.setAttribute('aria-roledescription', 'slide');
      var img = el('img');
      img.src = c.img;
      img.alt = 'Certificado: ' + c.titulo + ', ' + c.instituicao;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      card.appendChild(img);
      card.addEventListener('click', function () {
        if (arrastou) return;
        if (i === atual) abrirZoom(c);
        else { ir(i); reiniciar(); }
      });
      palco.appendChild(card);
      cards.push(card);

      var p = el('button');
      p.type = 'button';
      p.setAttribute('aria-label', 'Ver certificação ' + (i + 1) + ' de ' + n);
      p.addEventListener('click', function () { ir(i); reiniciar(); });
      pontosEl.appendChild(p);
      pontos.push(p);
    });

    /* distância circular até o ativo: -3..3, para dar a volta sem "pulo" */
    function distancia(i) {
      var d = (i - atual + n) % n;
      return d > n / 2 ? d - n : d;
    }

    var primeira = true;
    function ir(i) {
      atual = (i + n) % n;
      cards.forEach(function (card, j) {
        var d = distancia(j);
        card.style.setProperty('--off', d);
        card.classList.toggle('ativo', d === 0);
        card.classList.toggle('perto', Math.abs(d) === 1);
        var oculto = Math.abs(d) > 1;
        card.tabIndex = d === 0 ? 0 : -1;
        card.setAttribute('aria-hidden', oculto ? 'true' : 'false');
        card.setAttribute('aria-label', (j + 1) + ' de ' + n + ': ' + CERTIFICACOES[j].titulo + (d === 0 ? '. Abrir ampliado' : ''));
      });
      pontos.forEach(function (p, j) { p.setAttribute('aria-current', j === atual ? 'true' : 'false'); });
      var c = CERTIFICACOES[atual];
      if (primeira || parado) {
        titulo.textContent = c.titulo;
        info.textContent = c.instituicao + ' · ' + c.detalhe;
        primeira = false;
        return;
      }
      legenda.classList.add('trocando');
      setTimeout(function () {
        titulo.textContent = c.titulo;
        info.textContent = c.instituicao + ' · ' + c.detalhe;
        legenda.classList.remove('trocando');
      }, 350);
    }

    /* troca automática: pausa com o mouse em cima, com foco dentro,
       fora da tela, com a aba oculta ou pelo botão de pausa */
    var timer = null;
    var pausadoUsuario = parado;
    var visivel = false;
    var mouseDentro = false;
    var focoDentro = false;

    function rodando() { return !pausadoUsuario && visivel && !mouseDentro && !focoDentro && !document.hidden && !zoom.open; }
    function reiniciar() {
      clearInterval(timer);
      timer = null;
      if (rodando()) timer = setInterval(function () { ir(atual + 1); }, INTERVALO);
    }

    function marcarPausa() {
      btnPausa.classList.toggle('pausado', pausadoUsuario);
      btnPausa.setAttribute('aria-label', pausadoUsuario ? 'Retomar troca automática' : 'Pausar troca automática');
    }
    btnPausa.addEventListener('click', function () { pausadoUsuario = !pausadoUsuario; marcarPausa(); reiniciar(); });

    document.getElementById('cert-ant').addEventListener('click', function () { ir(atual - 1); reiniciar(); });
    document.getElementById('cert-prox').addEventListener('click', function () { ir(atual + 1); reiniciar(); });

    palco.addEventListener('mouseenter', function () { mouseDentro = true; reiniciar(); });
    palco.addEventListener('mouseleave', function () { mouseDentro = false; reiniciar(); });
    raiz.addEventListener('focusin', function () { focoDentro = true; reiniciar(); });
    raiz.addEventListener('focusout', function (e) { if (!raiz.contains(e.relatedTarget)) { focoDentro = false; reiniciar(); } });
    document.addEventListener('visibilitychange', reiniciar);

    raiz.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { ir(atual - 1); reiniciar(); }
      else if (e.key === 'ArrowRight') { ir(atual + 1); reiniciar(); }
    });

    /* arrastar no celular */
    var x0 = null, arrastou = false;
    palco.addEventListener('pointerdown', function (e) { x0 = e.clientX; arrastou = false; });
    palco.addEventListener('pointermove', function (e) { if (x0 !== null && Math.abs(e.clientX - x0) > 10) arrastou = true; });
    palco.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) { ir(atual + (dx < 0 ? 1 : -1)); reiniciar(); }
      setTimeout(function () { arrastou = false; }, 0);
    });
    palco.addEventListener('pointercancel', function () { x0 = null; arrastou = false; });

    /* certificado ampliado */
    function abrirZoom(c) {
      zoomImg.src = c.img;
      zoomImg.alt = 'Certificado: ' + c.titulo + ', ' + c.instituicao;
      if (zoom.showModal) zoom.showModal(); else window.open(c.img, '_blank');
      reiniciar();
    }
    document.getElementById('cert-zoom-fechar').addEventListener('click', function () { zoom.close(); });
    zoom.addEventListener('click', function (e) { if (e.target === zoom) zoom.close(); });
    zoom.addEventListener('close', reiniciar);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visivel = es[0].isIntersecting; reiniciar(); }, { threshold: 0.35 }).observe(raiz);
    } else { visivel = true; }

    marcarPausa();
    ir(0);
    reiniciar();
  })();

  /* ---------- FAQ (uma aberta por vez) ---------- */
  var faqEl = document.getElementById('faq');
  var itensFaq = [];

  function abrirFaq(idx) {
    itensFaq.forEach(function (it, i) {
      var aberto = i === idx;
      it.btn.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      it.item.classList.toggle('aberto', aberto);
    });
  }

  FAQS.forEach(function (f, i) {
    var item = el('div', 'faq-item card');
    var btn = el('button', 'faq-q');
    btn.type = 'button';
    btn.id = 'faq-q-' + i;
    btn.setAttribute('aria-controls', 'faq-a-' + i);
    btn.appendChild(document.createTextNode(f.q));
    var sinal = el('span', 'faq-sinal');
    sinal.setAttribute('aria-hidden', 'true');
    btn.appendChild(sinal);
    var resp = el('div', 'faq-a');
    resp.id = 'faq-a-' + i;
    resp.setAttribute('role', 'region');
    resp.setAttribute('aria-labelledby', btn.id);
    var respIn = el('div', 'faq-a-in');
    respIn.appendChild(el('p', null, f.a));
    resp.appendChild(respIn);
    btn.addEventListener('click', function () {
      abrirFaq(btn.getAttribute('aria-expanded') === 'true' ? -1 : i);
    });
    item.appendChild(btn);
    item.appendChild(resp);
    faqEl.appendChild(item);
    itensFaq.push({ btn: btn, item: item });
  });
  abrirFaq(0);

  /* ---------- Revelar ao rolar + barra fixa no mobile ---------- */
  var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raiz = document.documentElement;

  if (!('IntersectionObserver' in window) || reduzir) {
    raiz.classList.remove('js');
    document.getElementById('cta-fixo').classList.remove('escondido');
    return;
  }

  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visivel');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.revela').forEach(function (n) { io.observe(n); });

  var barra = document.getElementById('cta-fixo');
  var visiveis = new Set();
  var io2 = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) visiveis.add(e.target); else visiveis.delete(e.target);
    });
    barra.classList.toggle('escondido', visiveis.size > 0);
  });
  document.querySelectorAll('[data-hide-bar]').forEach(function (n) { io2.observe(n); });
})();
