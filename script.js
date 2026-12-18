(() => {
  'use strict';

  /* =========================================================
     1. ANIMAÇÃO DE PÉTALAS DE CEREJEIRA NO CANVAS
     ========================================================= */
  const canvas = document.getElementById('sakura-canvas');
  const ctx = canvas.getContext('2d');
  const petals = [];
  const BASE_PETAL_COUNT = 38;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createPetal(startFromTop = false, burst = false) {
    const colors = [
      'rgba(255, 214, 229, 0.85)',
      'rgba(247, 168, 196, 0.78)',
      'rgba(244, 134, 177, 0.68)',
      'rgba(255, 232, 241, 0.82)'
    ];
    return {
      x: Math.random() * canvas.width,
      y: startFromTop ? -20 - Math.random() * 80 : Math.random() * canvas.height,
      size: 6 + Math.random() * 8,
      speedY: burst ? 1.8 + Math.random() * 2.4 : 0.75 + Math.random() * 1.15,
      speedX: (Math.random() - 0.35) * (burst ? 2.2 : 0.9),
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.035,
      swayOffset: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      burst
    };
  }

  function initPetals() {
    resizeCanvas();
    petals.length = 0;
    for (let i = 0; i < BASE_PETAL_COUNT; i += 1) {
      petals.push(createPetal(false, false));
    }
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;

    // Forma delicada de pétala de cerejeira com leve recorte na ponta
    const s = p.size;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.85, -s * 0.75, s * 0.9, s * 0.45, 0, s);
    ctx.bezierCurveTo(-s * 0.9, s * 0.45, -s * 0.85, -s * 0.75, 0, -s);
    ctx.fill();
    ctx.restore();
  }

  let tick = 0;
  function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    tick += 0.02;

    for (let i = petals.length - 1; i >= 0; i -= 1) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(tick + p.swayOffset) * 0.45;
      p.angle += p.spin;

      drawPetal(p);

      if (p.y > canvas.height + 30 || p.x < -40 || p.x > canvas.width + 40) {
        if (p.burst && petals.length > BASE_PETAL_COUNT) {
          petals.splice(i, 1);
        } else {
          petals[i] = createPetal(true, false);
        }
      }
    }

    requestAnimationFrame(animatePetals);
  }

  function triggerSakuraBurst(amount = 55) {
    for (let i = 0; i < amount; i += 1) {
      const p = createPetal(true, true);
      p.y = Math.random() * (canvas.height * 0.35) - 40;
      petals.push(p);
    }
  }

  window.addEventListener('resize', resizeCanvas);
  initPetals();
  animatePetals();

  /* =========================================================
     2. TELA INICIAL — BOTÕES "SIM" / "NÃO"
     ========================================================= */
  const btnYesListen = document.getElementById('btn-yes-listen');
  const btnNoListen = document.getElementById('btn-no-listen');
  const bravinhaHint = document.getElementById('bravinha-hint');
  const mainExperience = document.getElementById('main-experience');
  const musicPill = document.getElementById('music-pill');
  const firstSection = document.getElementById('desculpas');

  function vanishNoButton(event) {
    if (event) {
      event.preventDefault();
    }
    if (btnNoListen.classList.contains('vanished')) return;

    btnNoListen.classList.add('vanished');
    btnNoListen.setAttribute('aria-hidden', 'true');
    btnNoListen.tabIndex = -1;

    btnYesListen.classList.add('enlarged');
    bravinhaHint.classList.add('visible');
  }

  ['mouseenter', 'pointerenter', 'touchstart', 'click'].forEach((evt) => {
    btnNoListen.addEventListener(evt, vanishNoButton);
  });

  /* =========================================================
     3. MÚSICA DE FUNDO ("DE TODOS OS LOUCOS DO MUNDO")
     ========================================================= */
  const bgMusic = document.getElementById('bg-music');
  const musicSource = bgMusic.querySelector('source');
  const musicToggle = document.getElementById('music-toggle');
  const musicStatus = document.getElementById('music-status');
  let musicAvailable = true;

  function markMusicUnavailable() {
    musicAvailable = false;
    musicStatus.textContent = 'Adicione assets/audio/musica.mp3';
    musicToggle.classList.remove('is-playing');
  }

  bgMusic.addEventListener('error', markMusicUnavailable);
  if (musicSource) {
    musicSource.addEventListener('error', markMusicUnavailable);
  }

  function updateMusicUI(isPlaying) {
    if (!musicAvailable) return;
    if (isPlaying) {
      musicToggle.classList.add('is-playing');
      musicStatus.textContent = 'Nossa música • Tocando (clique para pausar)';
    } else {
      musicToggle.classList.remove('is-playing');
      musicStatus.textContent = 'Nossa música • Pausada (clique para tocar)';
    }
  }

  async function startBackgroundMusic() {
    if (!musicAvailable) return;
    bgMusic.volume = 0.55;
    try {
      await bgMusic.play();
      updateMusicUI(true);
    } catch {
      if (bgMusic.networkState === HTMLMediaElement.NETWORK_NO_SOURCE || bgMusic.error) {
        markMusicUnavailable();
      } else {
        updateMusicUI(false);
      }
    }
  }

  musicToggle.addEventListener('click', async () => {
    if (!musicAvailable) return;
    if (bgMusic.paused) {
      await startBackgroundMusic();
    } else {
      bgMusic.pause();
      updateMusicUI(false);
    }
  });

  btnYesListen.addEventListener('click', () => {
    mainExperience.classList.remove('hidden');
    musicPill.classList.remove('hidden');
    triggerSakuraBurst(26);
    startBackgroundMusic();

    requestAnimationFrame(() => {
      observeReveals();
      firstSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* =========================================================
     4. FALLBACK ELEGANTE PARA FOTOS AINDA NÃO ADICIONADAS
     ========================================================= */
  document.querySelectorAll('.photo-frame').forEach((frame) => {
    const img = frame.querySelector('.photo-img');
    if (!img) return;

    const markMissing = () => frame.classList.add('is-missing');
    const markLoaded = () => frame.classList.remove('is-missing');

    img.addEventListener('error', markMissing);
    img.addEventListener('load', markLoaded);

    if (img.complete && img.naturalWidth === 0) {
      markMissing();
    }
  });

  /* =========================================================
     5. CARDS DE ALINHAMENTO INTERATIVO
     ========================================================= */
  const alignmentLabels = {
    ciumes: '1. Cada um com seus amigos, com respeito',
    comunicacao: '2. Sem surto e falar direto na real',
    apoio: '3. Lado a lado nos seus corres'
  };

  const alignmentChoices = {
    ciumes: 'Ainda não marcado',
    comunicacao: 'Ainda não marcado',
    apoio: 'Ainda não marcado'
  };

  document.querySelectorAll('.alignment-card').forEach((card) => {
    const id = card.dataset.alignmentId;
    const buttons = card.querySelectorAll('.choice-btn');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        card.classList.add('is-selected');
        alignmentChoices[id] = btn.dataset.choice;

        if (!proposalResult.classList.contains('hidden')) {
          renderSummary(lastProposalAnswer);
        }
      });
    });
  });

  /* =========================================================
     6. PEDIDO OFICIAL & RESUMO PARA WHATSAPP
     ========================================================= */
  const btnAccept = document.getElementById('btn-accept-proposal');
  const btnTalkFirst = document.getElementById('btn-talk-first');
  const proposalResult = document.getElementById('proposal-result');
  const resultBadge = document.getElementById('result-badge');
  const resultMessage = document.getElementById('result-message');
  const WHATSAPP_NUMBER = '5534984265585';
  const summaryPreview = document.getElementById('summary-preview');
  const btnSendWhatsapp = document.getElementById('btn-send-whatsapp');
  const btnCopySummary = document.getElementById('btn-copy-summary');
  const copyFeedback = document.getElementById('copy-feedback');
  const nathaliNote = document.getElementById('nathali-note');

  let lastProposalAnswer = '';

  function buildSummaryText(answerLabel) {
    const noteText = nathaliNote.value.trim();
    const lines = [
      '🌸 Resposta da Nathali Belinski pro SMB:',
      `Pedido de namoro: ${answerLabel}`,
      '',
      'Nosso alinhamento:',
      `- ${alignmentLabels.ciumes}: ${alignmentChoices.ciumes}`,
      `- ${alignmentLabels.comunicacao}: ${alignmentChoices.comunicacao}`,
      `- ${alignmentLabels.apoio}: ${alignmentChoices.apoio}`
    ];

    if (noteText) {
      lines.push('', `Recado dela: "${noteText}"`);
    }

    return lines.join('\n');
  }

  function renderSummary(answerLabel) {
    const text = buildSummaryText(answerLabel);
    summaryPreview.textContent = text;
    if (btnSendWhatsapp) {
      btnSendWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    }
  }

  nathaliNote.addEventListener('input', () => {
    if (!proposalResult.classList.contains('hidden')) {
      renderSummary(lastProposalAnswer);
    }
  });

  btnAccept.addEventListener('click', () => {
    lastProposalAnswer = 'Sim, eu aceito! ❤️🌸';
    resultBadge.textContent = 'Agora é oficial 🌸';
    resultMessage.textContent =
      'Valeu por me dar essa chance de fazer direito dessa vez, minha bravinha. Bora ficar de boa e cuidar disso juntos. — SMB';
    renderSummary(lastProposalAnswer);
    proposalResult.classList.remove('hidden');
    triggerSakuraBurst(70);
    proposalResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  btnTalkFirst.addEventListener('click', () => {
    lastProposalAnswer = 'Quero conversar pessoalmente antes 💬';
    resultBadge.textContent = 'Sem pressa 💬';
    resultMessage.textContent =
      'Suave, sem pressa nenhuma. O que importa é a gente sentar, conversar de boa e resolver tudo olho no olho. — SMB';
    renderSummary(lastProposalAnswer);
    proposalResult.classList.remove('hidden');
    proposalResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  btnCopySummary.addEventListener('click', async () => {
    const text = summaryPreview.textContent;
    try {
      await navigator.clipboard.writeText(text);
      copyFeedback.textContent = 'Copiado! Agora é só colar na conversa com o SMB 🌸';
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      copyFeedback.textContent = 'Copiado! Agora é só colar na conversa com o SMB 🌸';
    }
  });

  /* =========================================================
     7. ANIMAÇÃO DE ENTRADA AO ROLAR A PÁGINA
     ========================================================= */
  let observer = null;
  function observeReveals() {
    const reveals = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('in-view'));
      return;
    }

    if (observer) observer.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    reveals.forEach((el) => observer.observe(el));
  }
})();
