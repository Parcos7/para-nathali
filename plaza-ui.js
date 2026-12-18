/* =========================================================
   CONTROLADOR DE INTERFACE DA PRAÇA INTERATIVA (FLOOR 796)
   Gerencia zoom, tela cheia, modo caça, inspetor de personagens,
   barra de atalhos e exportação de GIF real no navegador.
   ========================================================= */
(() => {
  'use strict';

  function mountPlazaWidget(rootEl, options = {}) {
    if (!rootEl || !window.NathaliPlazaSim) return null;
    const { PlazaSimulation, HOTSPOTS } = window.NathaliPlazaSim;

    rootEl.innerHTML = `
      <div class="plaza-shell ${options.fullPage ? 'is-fullpage' : ''}" id="plaza-shell">
        <div class="plaza-topbar">
          <div class="plaza-brand">
            <span class="plaza-dot"></span>
            <strong>PRAÇA DA NATY • 796</strong>
            <span class="plaza-sub">Arrasta aí, dá zoom e clica nos bonequinhos</span>
          </div>
          <div class="plaza-controls">
            <button type="button" class="p-btn" data-act="follow" title="Seguir a corrida">
              🏃 Seguir corrida
            </button>
            <button type="button" class="p-btn" data-act="hunt" title="Achar os 10 cantos da praça">
              🔍 Achar tudo (<span data-hunt-count>0/10</span>)
            </button>
            <button type="button" class="p-btn" data-act="zoom-in" title="Aproximar">+</button>
            <button type="button" class="p-btn" data-act="zoom-out" title="Afastar">−</button>
            <button type="button" class="p-btn" data-act="reset" title="Ver tudo">🗺️ Ver tudo</button>
            <button type="button" class="p-btn p-btn--accent" data-act="export-gif" title="Baixar GIF da praça">
              🎞️ Salvar GIF
            </button>
            ${
              options.fullPage
                ? '<a href="./index.html" class="p-btn">← Voltar pro site</a>'
                : '<button type="button" class="p-btn p-btn--pink" data-act="fullscreen">⛶ Tela cheia</button>'
            }
          </div>
        </div>

        <div class="plaza-jumpbar" aria-label="Atalhos de zonas da praça">
          ${HOTSPOTS.map(
            (h) =>
              `<button type="button" class="jump-pill" data-jump="${h.id}">${h.title.split(' (')[0]}</button>`
          ).join('')}
        </div>

        <div class="plaza-stage">
          <canvas class="plaza-canvas" aria-label="Simulação interativa da praça da Nathali"></canvas>

          <!-- Minimapa estilo Floor 796 -->
          <div class="plaza-minimap-wrap" title="Clique para pular para outra parte da praça">
            <canvas class="plaza-minimap" width="180" height="112"></canvas>
            <span class="minimap-label">RADAR DA PRAÇA</span>
          </div>

          <!-- Inspetor de Lore & Ações ao clicar -->
          <aside class="plaza-inspector hidden" aria-live="polite">
            <button type="button" class="inspector-close" aria-label="Fechar painel">✕</button>
            <span class="inspector-tag" data-insp-tag></span>
            <h4 class="inspector-title" data-insp-title></h4>
            <p class="inspector-desc" data-insp-desc></p>
            <div class="inspector-footer">
              <button type="button" class="p-btn p-btn--pink" data-insp-action></button>
              <span class="inspector-score hidden" data-insp-score></span>
            </div>
          </aside>

          <!-- Toast de progresso da Caça / GIF -->
          <div class="plaza-toast hidden" data-toast></div>
        </div>
      </div>
    `;

    const shell = rootEl.querySelector('#plaza-shell');
    const canvas = rootEl.querySelector('.plaza-canvas');
    const minimap = rootEl.querySelector('.plaza-minimap');
    const inspector = rootEl.querySelector('.plaza-inspector');
    const inspTag = rootEl.querySelector('[data-insp-tag]');
    const inspTitle = rootEl.querySelector('[data-insp-title]');
    const inspDesc = rootEl.querySelector('[data-insp-desc]');
    const inspAction = rootEl.querySelector('[data-insp-action]');
    const inspScore = rootEl.querySelector('[data-insp-score]');
    const huntCountEl = rootEl.querySelector('[data-hunt-count]');
    const followBtn = rootEl.querySelector('[data-act="follow"]');
    const huntBtn = rootEl.querySelector('[data-act="hunt"]');
    const exportBtn = rootEl.querySelector('[data-act="export-gif"]');
    const fsBtn = rootEl.querySelector('[data-act="fullscreen"]');
    const toastEl = rootEl.querySelector('[data-toast]');

    let toastTimer = null;
    function showToast(msg, ms = 3200) {
      toastEl.textContent = msg;
      toastEl.classList.remove('hidden');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.add('hidden'), ms);
    }

    let currentHotspotId = null;

    const sim = new PlazaSimulation(canvas, minimap, {
      onSelect(h, arcadeScore) {
        currentHotspotId = h.id;
        inspTag.textContent = h.tag;
        inspTitle.textContent = h.title;
        inspDesc.textContent = h.desc;
        inspAction.textContent = h.actionLabel;
        if (h.id === 'arcade') {
          inspScore.textContent = `SCORE: ${arcadeScore}`;
          inspScore.classList.remove('hidden');
        } else {
          inspScore.classList.add('hidden');
        }
        inspector.classList.remove('hidden');
      },
      onHuntUpdate(stats, justFound) {
        huntCountEl.textContent = `${stats.found}/${stats.total}`;
        if (stats.found === stats.total) {
          showToast('🌸 Boa! Achou os 10 cantos da praça toda', 5000);
        } else if (sim.huntMode) {
          showToast(`🔎 Achou: ${justFound.title} (${stats.found}/${stats.total})`);
        }
      },
      onFollowChange(active) {
        followBtn.classList.toggle('is-active', active);
      }
    });

    // Loop de animação
    let lastTs = performance.now();
    let rafId = null;
    function loop(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      sim.update(dt);
      sim.render();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    // ResizeObserver para manter nítido ao expandir/tela cheia
    const ro = new ResizeObserver(() => sim.resize());
    ro.observe(canvas.parentElement);

    // Controles da barra superior
    rootEl.querySelector('[data-act="zoom-in"]').addEventListener('click', () => sim.zoomBy(1.25));
    rootEl.querySelector('[data-act="zoom-out"]').addEventListener('click', () => sim.zoomBy(0.8));
    rootEl.querySelector('[data-act="reset"]').addEventListener('click', () => sim.resetCamera());

    followBtn.addEventListener('click', () => {
      const next = !sim.followChase;
      sim.setFollowChase(next);
      followBtn.classList.toggle('is-active', next);
      if (next) showToast('🏃 Seguindo eu, Ghostface e você!');
    });

    huntBtn.addEventListener('click', () => {
      const next = !sim.huntMode;
      sim.setHuntMode(next);
      huntBtn.classList.toggle('is-active', next);
      if (next) {
        showToast('🔍 Clica nos 10 círculos espalhados pela praça pra achar tudo');
      }
    });

    if (fsBtn) {
      fsBtn.addEventListener('click', async () => {
        const isCssFs = shell.classList.toggle('is-css-fullscreen');
        fsBtn.textContent = isCssFs ? '✕ Fechar tela cheia' : '⛶ Tela cheia';
        document.body.classList.toggle('plaza-lock-scroll', isCssFs);
        setTimeout(() => sim.resize(), 60);
      });
    }

    // Atalhos de zona
    rootEl.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sim.focusZone(btn.dataset.jump);
      });
    });

    // Inspetor
    rootEl.querySelector('.inspector-close').addEventListener('click', () => {
      inspector.classList.add('hidden');
    });

    inspAction.addEventListener('click', () => {
      if (!currentHotspotId) return;
      sim.triggerHotspotAction(currentHotspotId);
      if (currentHotspotId === 'arcade') {
        inspScore.textContent = `SCORE: ${sim.effects.arcadeScore}`;
      } else if (currentHotspotId === 'nathali-easter-egg') {
        inspAction.textContent = sim.nathaliPaused ? 'Voltar a correr 🏃‍♀️' : 'Parar a Nathali 🌸';
      }
    });

    // Exportador de GIF real (captura 28 frames da simulação!)
    exportBtn.addEventListener('click', () => {
      if (!window.PlazaGifExporter) {
        showToast('Exportador de GIF indisponível.');
        return;
      }
      exportBtn.disabled = true;
      const origText = exportBtn.textContent;
      exportBtn.textContent = '⏳ Fazendo GIF...';
      showToast('🎞️ Fazendo o GIF da praça... peraí rapidão');

      setTimeout(() => {
        try {
          const gifW = 720;
          const gifH = 450;
          const off = document.createElement('canvas');
          off.width = gifW;
          off.height = gifH;
          const octx = off.getContext('2d');
          const encoder = new window.PlazaGifExporter.GifEncoder(gifW, gifH, 75);

          const totalFrames = 26;
          for (let f = 0; f < totalFrames; f++) {
            sim.update(0.08);
            sim.renderFrameTo(octx, gifW, gifH, sim.followChase ? 'chase' : 'current');
            const imgData = octx.getImageData(0, 0, gifW, gifH);
            encoder.addFrame(imgData);
          }

          const blob = encoder.finishBlob();
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'praca-da-nathali-796.gif';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 4000);
          showToast('✅ GIF salvo! (praca-da-nathali-796.gif)', 4200);
        } catch (err) {
          console.error(err);
          showToast('Erro ao gerar GIF.');
        } finally {
          exportBtn.disabled = false;
          exportBtn.textContent = origText;
        }
      }, 40);
    });

    return {
      sim,
      destroy() {
        cancelAnimationFrame(rafId);
        ro.disconnect();
      }
    };
  }

  window.mountNathaliPlaza = mountPlazaWidget;

  // Monta automaticamente quando encontrar #plaza-root
  document.addEventListener('DOMContentLoaded', () => {
    const inlineRoot = document.getElementById('plaza-root');
    if (inlineRoot) {
      mountPlazaWidget(inlineRoot, {
        fullPage: inlineRoot.dataset.fullpage === 'true'
      });
    }
  });
})();
