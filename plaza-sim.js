/* =========================================================
   PRAÇA INTERATIVA DA NATHALI (ESTILO FLOOR 796)
   Mundo 2400x1500 em múltiplas camadas com corrida do Ghostface,
   Perséfone, Batman, Punks, Mandrakes, Moda, URSS, Batalha de Rima,
   culturas musicais dançando e cantinho dos filhos.
   ========================================================= */
(() => {
  'use strict';

  const WORLD_W = 2400;
  const WORLD_H = 1500;

  // Zonas e personagens clicáveis
  const HOTSPOTS = [
    {
      id: 'chase',
      title: 'Eu correndo do Ghostface',
      tag: 'EU + GHOSTFACE + VOCÊ',
      x: 1200,
      y: 880,
      radius: 130,
      hunt: true,
      actionLabel: 'Correr mais rápido kk',
      desc: 'Eu passando sufoco correndo em volta da praça pro Ghostface e você atrás gravando tudo e rachando o bico.'
    },
    {
      id: 'persefone',
      title: 'Perséfone de camarote',
      tag: 'PERSÉFONE • MANCHA DO MICKEY',
      x: 1200,
      y: 770,
      radius: 85,
      hunt: true,
      actionLabel: 'Fazer carinho nela 🐾',
      desc: 'A Perséfone ali em cima de boa com a manchinha do Mickey, só olhando a bagunça toda da praça.'
    },
    {
      id: 'batman',
      title: 'Batman lá em cima',
      tag: 'BATMAN • VIGIANDO',
      x: 340,
      y: 375,
      radius: 95,
      hunt: true,
      actionLabel: 'Jogar Batarangue 🦇',
      desc: 'O Batman parado na gárgula com a capa voando, só de olho em tudo. Clica pra ele jogar o batarangue e ligar o bat-sinal.'
    },
    {
      id: 'punks',
      title: 'Galera Punk & Skate',
      tag: 'PUNK • SKATE',
      x: 340,
      y: 730,
      radius: 145,
      hunt: true,
      actionLabel: 'Tocar guitarra ⚡',
      desc: 'Uns punks de moicano pixando o muro, tocando guitarra e descendo no half-pipe de skate.'
    },
    {
      id: 'moda',
      title: 'Passarela de Moda',
      tag: 'MODA • ESTILO',
      x: 900,
      y: 445,
      radius: 155,
      hunt: true,
      actionLabel: 'Tirar foto 📸',
      desc: 'Um canto só de moda e roupa estilosa que você curte, com passarela, arara de roupa e uns flashes.'
    },
    {
      id: 'urss',
      title: 'União Soviética kk',
      tag: 'URSS KK • СССР',
      x: 2010,
      y: 455,
      radius: 155,
      hunt: true,
      actionLabel: 'Dançar cossaco ⭐',
      desc: 'Meti até uma mini Praça Vermelha da União Soviética aqui kk com bandeira, matryoshka pulando e o maluco dançando.'
    },
    {
      id: 'rima',
      title: 'Batalha de Rima',
      tag: 'BATALHA DE RIMA',
      x: 2020,
      y: 880,
      radius: 165,
      hunt: true,
      actionLabel: 'Mandar outra rima 🎤',
      desc: 'Roda de batalha de rima rolando solta, dois MC se peitando no freestyle e a galera gritando em volta.'
    },
    {
      id: 'mandrakes',
      title: 'Os Mandrakes',
      tag: 'MANDRAKE • PASSINHO',
      x: 375,
      y: 1210,
      radius: 155,
      hunt: true,
      actionLabel: 'Aumentar o grave 🔊',
      desc: 'Os mandrakes de juliette, guarda-chuva colorido e corta-vento mandando o passinho no paredão.'
    },
    {
      id: 'culturas',
      title: 'Várias danças pela praça',
      tag: 'MÚSICA & DANÇA',
      x: 1180,
      y: 1220,
      radius: 185,
      hunt: true,
      actionLabel: 'Soltar o som 💃',
      desc: 'Tudo quanto é cultura dançando espalhada pela praça: breakdance, k-pop, dança indiana, mariachi, gótico, samba e dj.'
    },
    {
      id: 'filhos',
      title: 'Seus filhos ♥',
      tag: 'TALIA • APOLLO • ARTEMIS',
      x: 2060,
      y: 1275,
      radius: 160,
      hunt: true,
      actionLabel: 'Soltar bolha de sabão 🎈',
      desc: 'A Talia, que é a mais nova, o Apollo do meio e a Artemis, que é a mais velha, brincando com balão e bolha de sabão no cantinho mais de boa da praça. Tudo pra vocês ficarem bem.'
    },
    {
      id: 'chapeu_palha',
      title: 'Bando do Chapéu de Palha',
      tag: 'ONE PIECE • MUGIWARAS',
      x: 1625,
      y: 555,
      radius: 95,
      hunt: false,
      actionLabel: 'Cadê o Zoro?! 🏴‍☠️',
      desc: 'O bando todo espalhado pela praça: Luffy correndo atrás, Zoro perdido como sempre, Chopper trocando ideia com a Perséfone, Robin com as crianças, Franky no pixo, Nami nos mandrake, Brook na batalha de rima, Sanji, Usopp e Jinbe!'
    },
    {
      id: 'kosmo_theus',
      title: 'Kosmo, Theus & Patinetes',
      tag: 'PATINETE AZUL',
      x: 285,
      y: 970,
      radius: 105,
      hunt: false,
      actionLabel: 'Falar com o Kosmo 🛴',
      desc: 'Uns patinete elétrico azul encostado de canto e o Kosmo e o Theus pensando se pegam ou não. Clica no Kosmo pra ver o que ele fala.'
    },
    {
      id: 'vitin_sentinela',
      title: 'Vitin & Sentinela',
      tag: 'RIMA • IDEOLOGIA',
      x: 545,
      y: 1385,
      radius: 105,
      hunt: false,
      actionLabel: 'Mandar rima 🎤',
      desc: 'O Sentinela de boné, mais sério, cobrando ideologia na rima do Vitin... e o Vitin soltando a pérola dele sem filtro nenhum.'
    },
    {
      id: 'banco',
      title: 'Banco da Cerejeira',
      tag: 'NOSSA MÚSICA',
      x: 1200,
      y: 1340,
      radius: 95,
      hunt: false,
      actionLabel: 'Mandar coração 🌸',
      desc: 'Um radinho tocando De Todos os Loucos do Mundo debaixo da cerejeira. Só pra lembrar que eu tô contigo mesmo, bravinha.'
    },
    {
      id: 'arcade',
      title: 'Fliperama 796',
      tag: 'JOGUINHO',
      x: 1755,
      y: 1315,
      radius: 75,
      hunt: false,
      actionLabel: 'Jogar ficha 🕹️',
      desc: 'Um fliperama jogado no canto igual o do site Floor 796. Clica aí pra subir o ponto.'
    }
  ];

  const RAP_VERSES = [
    ['"SOLTA ESSE BEAT!"', '"MEU FLOW TÁ PESADO!"'],
    ['"CORRE DO GHOSTFACE!"', '"E A NATY RINDO DA TRETA!"'],
    ['"DA PRAÇA ATÉ A URSS!"', '"NA RIMA NINGUÉM DESCE!"'],
    ['"RESPEITA A BRAVINHA!"', '"ESSA BATALHA JÁ É MINHA!"'],
    ['"MANDRAKE NO PASSINHO!"', '"PUNK NO GRAFITE FININHO!"']
  ];

  const GHOSTFACE_LINES = [
    'VOLTA AQUI SMB!!',
    'QUAL TEU FILME FAVORITO?',
    'NATY PARA DE RIR!!',
    'VOU TE PEGAR!!'
  ];

  class PlazaSimulation {
    constructor(canvas, minimapCanvas, callbacks = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.mini = minimapCanvas;
      this.mctx = minimapCanvas ? minimapCanvas.getContext('2d') : null;
      this.callbacks = callbacks;

      // Câmera
      this.hasUserInteracted = false;
      this.cam = {
        x: 1200,
        y: 830,
        zoom: 0.52,
        targetX: null,
        targetY: null,
        targetZoom: null
      };
      this.followChase = false;

      // Estado de interação
      this.time = 0;
      this.chaseAngle = 0.6;
      this.chaseBoost = 0;
      this.nathaliAngle = this.chaseAngle - 0.75;
      this.nathaliPaused = false;
      this.nathaliPauseTimer = 0;
      this.kosmoForgetTimer = 0;
      this.vitinBoostTimer = 0;
      this.zoroLostTimer = 0;
      this.ghostLineIdx = 0;
      this.rapVerseIdx = 0;
      this.rapTimer = 0;
      this.rimaShoutTimer = 0;

      // Efeitos temporários disparados por clique
      this.effects = {
        batSignal: 0,
        batarang: 0,
        persefoneLove: 0,
        fashionFlash: 0,
        urssConfetti: 0,
        punkSparks: 0,
        bassPulse: 0,
        bubbles: 0,
        hearts: 0,
        arcadeScore: 796
      };

      this.particles = [];
      this.stars = this.createStars(95);
      this.petals = this.createPetals(65);
      this.bubbles = this.createBubbles(18);
      this.sparkles = [];

      this.hoveredHotspot = null;
      this.selectedHotspot = null;
      this.huntMode = false;
      this.discovered = new Set();

      // Ponteiros / Pan & Pinch
      this.isDragging = false;
      this.dragMoved = false;
      this.lastPointer = { x: 0, y: 0 };
      this.downPos = { x: 0, y: 0 };
      this.activePointers = new Map();
      this.lastPinchDist = null;

      this.bindEvents();
      this.resize();
    }

    createStars(n) {
      const arr = [];
      for (let i = 0; i < n; i++) {
        arr.push({
          x: Math.random() * WORLD_W,
          y: Math.random() * 270,
          s: Math.random() < 0.7 ? 2 : 3,
          phase: Math.random() * Math.PI * 2
        });
      }
      return arr;
    }

    createPetals(n) {
      const arr = [];
      for (let i = 0; i < n; i++) {
        arr.push({
          x: Math.random() * WORLD_W,
          y: Math.random() * WORLD_H,
          vx: 0.35 + Math.random() * 0.55,
          vy: 0.45 + Math.random() * 0.65,
          size: 3 + Math.random() * 4,
          phase: Math.random() * Math.PI * 2
        });
      }
      return arr;
    }

    createBubbles(n) {
      const arr = [];
      for (let i = 0; i < n; i++) {
        arr.push({
          x: 1900 + Math.random() * 340,
          y: 1180 + Math.random() * 220,
          r: 6 + Math.random() * 12,
          vy: 0.35 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2
        });
      }
      return arr;
    }

    spawnBurst(x, y, color, count = 16, shape = 'dot') {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1 + Math.random() * 3.5;
        this.sparkles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 1.2,
          life: 1,
          decay: 0.015 + Math.random() * 0.02,
          color,
          shape,
          size: 4 + Math.random() * 4
        });
      }
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.viewW = Math.max(320, Math.floor(rect.width));
      this.viewH = Math.max(280, Math.floor(rect.height));
      this.canvas.width = Math.floor(this.viewW * dpr);
      this.canvas.height = Math.floor(this.viewH * dpr);
      this.dpr = dpr;
      if (!this.hasUserInteracted) {
        this.cam.zoom = Math.max(0.42, Math.min(0.68, this.viewW / 1650));
      }
      this.clampCamera();
    }

    screenToWorld(sx, sy) {
      return {
        x: (sx - this.viewW / 2) / this.cam.zoom + this.cam.x,
        y: (sy - this.viewH / 2) / this.cam.zoom + this.cam.y
      };
    }

    clampCamera() {
      const minZoom = Math.max(0.35, Math.min(this.viewW / WORLD_W, this.viewH / WORLD_H) * 0.95);
      this.cam.zoom = Math.max(minZoom, Math.min(3.2, this.cam.zoom));
      const halfW = (this.viewW / 2) / this.cam.zoom;
      const halfH = (this.viewH / 2) / this.cam.zoom;
      if (halfW * 2 >= WORLD_W) {
        this.cam.x = WORLD_W / 2;
      } else {
        this.cam.x = Math.max(halfW * 0.5, Math.min(WORLD_W - halfW * 0.5, this.cam.x));
      }
      if (halfH * 2 >= WORLD_H) {
        this.cam.y = WORLD_H / 2;
      } else {
        this.cam.y = Math.max(halfH * 0.5, Math.min(WORLD_H - halfH * 0.5, this.cam.y));
      }
    }

    focusZone(id) {
      const h = HOTSPOTS.find((item) => item.id === id);
      if (!h) return;
      this.hasUserInteracted = true;
      this.followChase = id === 'chase';
      this.cam.targetX = h.x;
      this.cam.targetY = h.y;
      this.cam.targetZoom = Math.max(0.95, Math.min(1.5, this.viewW / 860));
      this.selectHotspot(h, false);
      if (this.callbacks.onFollowChange) this.callbacks.onFollowChange(this.followChase);
    }

    resetCamera() {
      this.followChase = false;
      this.cam.targetX = 1200;
      this.cam.targetY = 820;
      this.cam.targetZoom = Math.max(0.45, Math.min(0.85, this.viewW / 1850));
      if (this.callbacks.onFollowChange) this.callbacks.onFollowChange(false);
    }

    zoomBy(factor, centerX = null, centerY = null) {
      this.hasUserInteracted = true;
      const cx = centerX !== null ? centerX : this.viewW / 2;
      const cy = centerY !== null ? centerY : this.viewH / 2;
      const before = this.screenToWorld(cx, cy);
      this.cam.targetZoom = null;
      this.cam.zoom *= factor;
      this.clampCamera();
      const after = this.screenToWorld(cx, cy);
      this.cam.x += before.x - after.x;
      this.cam.y += before.y - after.y;
      this.clampCamera();
    }

    setFollowChase(enabled) {
      this.followChase = enabled;
      if (enabled) {
        this.cam.targetZoom = Math.max(1.05, Math.min(1.45, this.viewW / 820));
      }
    }

    setHuntMode(enabled) {
      this.huntMode = enabled;
    }

    getHuntStats() {
      const huntables = HOTSPOTS.filter((h) => h.hunt);
      return {
        found: this.discovered.size,
        total: huntables.length
      };
    }

    triggerHotspotAction(id) {
      switch (id) {
        case 'chase':
          this.chaseBoost = 1.6;
          this.ghostLineIdx = (this.ghostLineIdx + 1) % GHOSTFACE_LINES.length;
          break;
        case 'persefone':
          this.effects.persefoneLove = 2.4;
          this.spawnBurst(1200, 745, '#f7a8c4', 18, 'heart');
          break;
        case 'batman':
          this.effects.batSignal = 3.0;
          this.effects.batarang = 2.2;
          this.spawnBurst(340, 340, '#facc15', 14, 'star');
          break;
        case 'punks':
          this.effects.punkSparks = 2.5;
          this.spawnBurst(360, 730, '#38bdf8', 22, 'dot');
          break;
        case 'moda':
          this.effects.fashionFlash = 2.4;
          this.spawnBurst(900, 420, '#ffffff', 20, 'star');
          break;
        case 'urss':
          this.effects.urssConfetti = 2.8;
          this.spawnBurst(1980, 460, '#ef4444', 24, 'star');
          break;
        case 'rima':
          this.rapVerseIdx = (this.rapVerseIdx + 1) % RAP_VERSES.length;
          this.rapTimer = 0;
          this.rimaShoutTimer = 4.5;
          this.spawnBurst(2020, 845, '#fbbf24', 18, 'note');
          break;
        case 'mandrakes':
          this.effects.bassPulse = 2.6;
          this.spawnBurst(380, 1200, '#22d3ee', 20, 'note');
          break;
        case 'culturas':
          this.effects.bassPulse = 2.2;
          this.spawnBurst(1200, 1220, '#f472b6', 24, 'note');
          break;
        case 'filhos':
          this.effects.bubbles = 2.8;
          this.spawnBurst(2060, 1250, '#7dd3fc', 24, 'dot');
          break;
        case 'banco':
          this.effects.hearts = 3.0;
          this.spawnBurst(1200, 1315, '#f7a8c4', 24, 'heart');
          break;
        case 'arcade':
          this.effects.arcadeScore += 100;
          this.spawnBurst(1755, 1295, '#a855f7', 16, 'star');
          break;
        case 'nathali-easter-egg': {
          this.nathaliPaused = !this.nathaliPaused;
          this.nathaliPauseTimer = this.nathaliPaused ? 6.0 : 0;
          const np = this.getNathaliPos();
          this.spawnBurst(np.x, np.y - 45, '#f7a8c4', 18, 'heart');
          break;
        }
        case 'kosmo-easter-egg':
        case 'kosmo_theus':
          this.kosmoForgetTimer = 4.5;
          this.spawnBurst(245, 935, '#38bdf8', 14, 'star');
          break;
        case 'vitin_sentinela':
          this.vitinBoostTimer = 3.0;
          this.spawnBurst(545, 1345, '#facc15', 14, 'note');
          break;
        case 'chapeu_palha':
          this.zoroLostTimer = 3.5;
          this.spawnBurst(1625, 515, '#22c55e', 16, 'star');
          break;
      }
    }

    selectHotspot(h, trigger = true) {
      this.selectedHotspot = h;
      if (trigger) this.triggerHotspotAction(h.id);
      if (h.hunt && !this.discovered.has(h.id)) {
        this.discovered.add(h.id);
        if (this.callbacks.onHuntUpdate) {
          this.callbacks.onHuntUpdate(this.getHuntStats(), h);
        }
      }
      if (this.callbacks.onSelect) {
        if (h.id === 'nathali-easter-egg') {
          this.callbacks.onSelect(
            {
              ...h,
              actionLabel: this.nathaliPaused ? 'Voltar a correr 🏃‍♀️' : 'Parar a Nathali 🌸'
            },
            this.effects.arcadeScore
          );
        } else {
          this.callbacks.onSelect(h, this.effects.arcadeScore);
        }
      }
    }

    getNathaliPos() {
      return this.getChasePos(this.nathaliAngle);
    }

    findHotspotAt(wx, wy) {
      // Primeiro checa clique direto na Nathali (Easter egg!)
      const np = this.getNathaliPos();
      if (Math.hypot(wx - np.x, wy - (np.y - 36)) <= 46) {
        return {
          id: 'nathali-easter-egg',
          title: 'Nathali 🌸',
          tag: 'EASTER EGG',
          x: np.x,
          y: np.y,
          curX: np.x,
          curY: np.y,
          radius: 56,
          hunt: false,
          actionLabel: this.nathaliPaused ? 'Voltar a correr 🏃‍♀️' : 'Parar a Nathali 🌸',
          desc: 'Meu mundo caotico, porém belo...'
        };
      }

      // Checa clique direto no Kosmo ("Forget?")
      if (Math.hypot(wx - 245, wy - 942) <= 38) {
        return {
          id: 'kosmo-easter-egg',
          title: 'Kosmo',
          tag: 'FORGET?',
          x: 245,
          y: 975,
          curX: 245,
          curY: 975,
          radius: 42,
          hunt: false,
          actionLabel: 'Forget? 🛴',
          desc: 'Forget?'
        };
      }

      let best = null;
      let bestDist = Infinity;
      // Também verifica onde a corrida está no momento!
      const runnerPos = this.getChasePos(this.chaseAngle);
      for (const h of HOTSPOTS) {
        const hx = h.id === 'chase' ? runnerPos.x : h.x;
        const hy = h.id === 'chase' ? runnerPos.y : h.y;
        const d = Math.hypot(wx - hx, wy - hy);
        if (d <= h.radius && d < bestDist) {
          best = { ...h, curX: hx, curY: hy };
          bestDist = d;
        }
      }
      return best;
    }

    bindEvents() {
      const c = this.canvas;

      c.addEventListener('pointerdown', (e) => {
        this.hasUserInteracted = true;
        c.setPointerCapture(e.pointerId);
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.activePointers.size === 1) {
          this.isDragging = true;
          this.dragMoved = false;
          this.lastPointer = { x: e.clientX, y: e.clientY };
          this.downPos = { x: e.clientX, y: e.clientY };
          this.cam.targetX = null;
          this.cam.targetY = null;
        } else if (this.activePointers.size === 2) {
          const pts = Array.from(this.activePointers.values());
          this.lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        }
      });

      c.addEventListener('pointermove', (e) => {
        const rect = c.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;

        if (this.activePointers.has(e.pointerId)) {
          this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }

        if (this.activePointers.size === 2) {
          const pts = Array.from(this.activePointers.values());
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (this.lastPinchDist) {
            const factor = dist / this.lastPinchDist;
            const mx = (pts[0].x + pts[1].x) / 2 - rect.left;
            const my = (pts[0].y + pts[1].y) / 2 - rect.top;
            this.zoomBy(factor, mx, my);
          }
          this.lastPinchDist = dist;
          this.dragMoved = true;
          return;
        }

        if (this.isDragging) {
          const dx = e.clientX - this.lastPointer.x;
          const dy = e.clientY - this.lastPointer.y;
          if (Math.hypot(e.clientX - this.downPos.x, e.clientY - this.downPos.y) > 6) {
            this.dragMoved = true;
            if (this.followChase) {
              this.followChase = false;
              if (this.callbacks.onFollowChange) this.callbacks.onFollowChange(false);
            }
          }
          this.cam.x -= dx / this.cam.zoom;
          this.cam.y -= dy / this.cam.zoom;
          this.clampCamera();
          this.lastPointer = { x: e.clientX, y: e.clientY };
        } else {
          const w = this.screenToWorld(sx, sy);
          this.hoveredHotspot = this.findHotspotAt(w.x, w.y);
          c.style.cursor = this.hoveredHotspot ? 'pointer' : 'grab';
        }
      });

      const endPointer = (e) => {
        this.activePointers.delete(e.pointerId);
        if (this.activePointers.size < 2) this.lastPinchDist = null;
        if (this.isDragging && this.activePointers.size === 0) {
          this.isDragging = false;
          if (!this.dragMoved) {
            const rect = c.getBoundingClientRect();
            const w = this.screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
            const hit = this.findHotspotAt(w.x, w.y);
            if (hit) {
              this.selectHotspot(hit, true);
            }
          }
        }
      };

      c.addEventListener('pointerup', endPointer);
      c.addEventListener('pointercancel', endPointer);

      c.addEventListener(
        'wheel',
        (e) => {
          e.preventDefault();
          const rect = c.getBoundingClientRect();
          const factor = e.deltaY < 0 ? 1.12 : 0.89;
          this.zoomBy(factor, e.clientX - rect.left, e.clientY - rect.top);
        },
        { passive: false }
      );

      if (this.mini) {
        this.mini.addEventListener('click', (e) => {
          const rect = this.mini.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width;
          const ny = (e.clientY - rect.top) / rect.height;
          this.followChase = false;
          this.cam.targetX = nx * WORLD_W;
          this.cam.targetY = ny * WORLD_H;
          if (this.callbacks.onFollowChange) this.callbacks.onFollowChange(false);
        });
      }
    }

    getChasePos(angle) {
      // Trajeto oval grande em volta da praça central + leve ondulação
      const cx = 1200;
      const cy = 875;
      const rx = 500 + Math.sin(angle * 2) * 38;
      const ry = 230 + Math.cos(angle * 3) * 20;
      return {
        x: cx + Math.cos(angle) * rx,
        y: cy + Math.sin(angle) * ry,
        dir: Math.sin(angle) >= 0 ? -1 : 1
      };
    }

    update(dt) {
      this.time += dt;
      this.rapTimer += dt;
      if (this.rapTimer > 4.2) {
        this.rapTimer = 0;
        this.rapVerseIdx = (this.rapVerseIdx + 1) % RAP_VERSES.length;
      }

      // Velocidade da corrida ao redor da praça
      const speed = 0.42 + (this.chaseBoost > 0 ? 0.48 : 0);
      this.chaseAngle = (this.chaseAngle + dt * speed) % (Math.PI * 2);
      if (this.chaseBoost > 0) this.chaseBoost = Math.max(0, this.chaseBoost - dt);

      if (this.nathaliPaused) {
        this.nathaliPauseTimer -= dt;
        if (this.nathaliPauseTimer <= 0) {
          this.nathaliPaused = false;
          this.nathaliPauseTimer = 0;
        }
      } else {
        const targetAngle = this.chaseAngle - 0.75;
        let diff = Math.atan2(Math.sin(targetAngle - this.nathaliAngle), Math.cos(targetAngle - this.nathaliAngle));
        this.nathaliAngle += diff * Math.min(1, dt * 6);
      }

      if (this.kosmoForgetTimer > 0) this.kosmoForgetTimer = Math.max(0, this.kosmoForgetTimer - dt);
      if (this.vitinBoostTimer > 0) this.vitinBoostTimer = Math.max(0, this.vitinBoostTimer - dt);
      if (this.zoroLostTimer > 0) this.zoroLostTimer = Math.max(0, this.zoroLostTimer - dt);
      if (this.rimaShoutTimer > 0) this.rimaShoutTimer = Math.max(0, this.rimaShoutTimer - dt);

      // Decaimento de efeitos especiais
      for (const k of Object.keys(this.effects)) {
        if (k === 'arcadeScore') continue;
        if (this.effects[k] > 0) this.effects[k] = Math.max(0, this.effects[k] - dt);
      }

      // Câmera suave
      if (this.followChase) {
        const p = this.getChasePos(this.chaseAngle - 0.35);
        this.cam.x += (p.x - this.cam.x) * Math.min(1, dt * 5);
        this.cam.y += (p.y - this.cam.y) * Math.min(1, dt * 5);
      } else if (this.cam.targetX !== null) {
        this.cam.x += (this.cam.targetX - this.cam.x) * Math.min(1, dt * 6);
        this.cam.y += (this.cam.targetY - this.cam.y) * Math.min(1, dt * 6);
        if (Math.hypot(this.cam.targetX - this.cam.x, this.cam.targetY - this.cam.y) < 3) {
          this.cam.targetX = null;
          this.cam.targetY = null;
        }
      }
      if (this.cam.targetZoom !== null) {
        this.cam.zoom += (this.cam.targetZoom - this.cam.zoom) * Math.min(1, dt * 6);
        if (Math.abs(this.cam.targetZoom - this.cam.zoom) < 0.01) {
          this.cam.targetZoom = null;
        }
      }
      this.clampCamera();

      // Pétalas de cerejeira
      for (const p of this.petals) {
        p.x += p.vx + Math.sin(this.time * 1.5 + p.phase) * 0.35;
        p.y += p.vy;
        if (p.y > WORLD_H + 10 || p.x > WORLD_W + 10) {
          p.x = Math.random() * WORLD_W;
          p.y = -10;
        }
      }

      // Bolhas no cantinho dos filhos
      for (const b of this.bubbles) {
        b.y -= b.vy * (this.effects.bubbles > 0 ? 1.8 : 1);
        b.x += Math.sin(this.time * 2 + b.phase) * 0.4;
        if (b.y < 1070) {
          b.y = 1390 + Math.random() * 40;
          b.x = 1890 + Math.random() * 340;
        }
      }

      // Partículas de clique
      for (let i = this.sparkles.length - 1; i >= 0; i--) {
        const s = this.sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04;
        s.life -= s.decay;
        if (s.life <= 0) this.sparkles.splice(i, 1);
      }
    }

    render() {
      const ctx = this.ctx;
      ctx.save();
      ctx.scale(this.dpr, this.dpr);
      ctx.imageSmoothingEnabled = false;

      ctx.fillStyle = '#0d0614';
      ctx.fillRect(0, 0, this.viewW, this.viewH);

      // Transformação da câmera
      ctx.translate(this.viewW / 2, this.viewH / 2);
      ctx.scale(this.cam.zoom, this.cam.zoom);
      ctx.translate(-this.cam.x, -this.cam.y);

      this.drawWorld(ctx);

      ctx.restore();
      this.renderMinimap();
    }

    // Desenho independente para exportação de GIF (enquadra a câmera atual ou foco dado)
    renderFrameTo(targetCtx, width, height, focusMode = 'current') {
      targetCtx.save();
      targetCtx.imageSmoothingEnabled = false;
      targetCtx.fillStyle = '#0d0614';
      targetCtx.fillRect(0, 0, width, height);

      let cx = this.cam.x;
      let cy = this.cam.y;
      let z = this.cam.zoom * (width / this.viewW);
      if (focusMode === 'full') {
        cx = WORLD_W / 2;
        cy = WORLD_H / 2;
        z = Math.min(width / WORLD_W, height / WORLD_H);
      } else if (focusMode === 'chase') {
        const p = this.getChasePos(this.chaseAngle - 0.35);
        cx = p.x;
        cy = p.y - 25;
        z = width / 920;
      }

      targetCtx.translate(width / 2, height / 2);
      targetCtx.scale(z, z);
      targetCtx.translate(-cx, -cy);
      this.drawWorld(targetCtx);
      targetCtx.restore();
    }

    drawWorld(ctx) {
      this.drawSkyAndSkyline(ctx);
      this.drawPlazaArchitecture(ctx);
      this.drawZonesBack(ctx);

      // Lista de entidades ordenadas por Y para profundidade real (2.5D)
      const entities = this.collectDepthEntities();
      entities.sort((a, b) => a.y - b.y);
      for (const ent of entities) {
        ent.draw(ctx);
      }

      this.drawForegroundEffects(ctx);
      this.drawHotspotOverlays(ctx);
    }

    /* =======================================================
       CAMADA 0: CÉU NOTURNO SAKURA, BAT-SINAL & SKYLINE
       ======================================================= */
    drawSkyAndSkyline(ctx) {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 340);
      skyGrad.addColorStop(0, '#0a0411');
      skyGrad.addColorStop(0.55, '#1d0c28');
      skyGrad.addColorStop(1, '#31153b');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, WORLD_W, 340);

      // Estrelas piscando
      for (const st of this.stars) {
        const alpha = 0.4 + 0.6 * Math.abs(Math.sin(this.time * 1.8 + st.phase));
        ctx.fillStyle = `rgba(255, 232, 245, ${alpha.toFixed(2)})`;
        ctx.fillRect(st.x, st.y, st.s, st.s);
      }

      // Lua crescente
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(1540, 105, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#15081e';
      ctx.beginPath();
      ctx.arc(1556, 98, 34, 0, Math.PI * 2);
      ctx.fill();

      // Bat-Sinal varrendo o céu
      const batPulse = this.effects.batSignal > 0 ? 0.55 : 0.24;
      const beamX = 520 + Math.sin(this.time * 0.7) * 55;
      ctx.save();
      ctx.fillStyle = `rgba(250, 204, 21, ${batPulse * 0.45})`;
      ctx.beginPath();
      ctx.moveTo(310, 360);
      ctx.lineTo(beamX - 75, 95);
      ctx.lineTo(beamX + 75, 95);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = `rgba(254, 240, 138, ${batPulse})`;
      ctx.beginPath();
      ctx.ellipse(beamX, 105, 72, 42, -0.15, 0, Math.PI * 2);
      ctx.fill();
      // Emblema do morcego
      ctx.fillStyle = '#140a1a';
      ctx.fillRect(beamX - 24, 98, 48, 12);
      ctx.fillRect(beamX - 10, 90, 20, 24);
      ctx.fillRect(beamX - 36, 94, 14, 8);
      ctx.fillRect(beamX + 22, 94, 14, 8);
      ctx.fillStyle = '#140a1a';
      ctx.fillRect(beamX - 5, 84, 3, 8);
      ctx.fillRect(beamX + 2, 84, 3, 8);
      ctx.restore();

      // Prédios de fundo (Skyline estilo Gotham + Neo-Praça)
      const buildings = [
        [20, 150, 140, 190, '#160b21'],
        [150, 110, 120, 230, '#1b0e29'],
        [260, 180, 170, 160, '#13091d'],
        [480, 130, 130, 210, '#1c0f2b'],
        [630, 175, 160, 165, '#150a20'],
        [820, 120, 145, 220, '#1e102e'],
        [1020, 165, 150, 175, '#170b22'],
        [1200, 95, 135, 245, '#1b0e28'],
        [1360, 155, 170, 185, '#14091e'],
        [1630, 125, 145, 215, '#1a0c26'],
        [1820, 105, 165, 235, '#240f24'],
        [2010, 140, 155, 200, '#1b0c22'],
        [2190, 115, 190, 225, '#170a20']
      ];

      for (const [bx, by, bw, bh, col] of buildings) {
        ctx.fillStyle = col;
        ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
        for (let wy = by + 18; wy < by + bh - 30; wy += 24) {
          for (let wx = bx + 14; wx < bx + bw - 18; wx += 22) {
            if (((wx * 7 + wy * 13) % 5) !== 0) {
              ctx.fillRect(wx, wy, 8, 10);
            }
          }
        }
      }

      // Letreiros Neon no topo dos prédios
      this.drawNeonSign(ctx, 845, 105, 'MODA & ARTE', '#f472b6');
      this.drawNeonSign(ctx, 1845, 92, 'СССР • PRAÇA', '#ef4444');
      this.drawNeonSign(ctx, 1225, 82, 'NATY ♥ SMB', '#f7a8c4');
    }

    drawNeonSign(ctx, x, y, text, color) {
      ctx.save();
      ctx.fillStyle = '#120816';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      const w = text.length * 9 + 18;
      ctx.fillRect(x, y, w, 24);
      ctx.strokeRect(x, y, w, 24);
      ctx.fillStyle = color;
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(text, x + w / 2, y + 16);
      ctx.restore();
    }

    /* =======================================================
       CAMADA 1: CHÃO, TERRAÇOS, CALÇADAS E PISTA DA PRAÇA
       ======================================================= */
    drawPlazaArchitecture(ctx) {
      // Base da praça
      ctx.fillStyle = '#1c1524';
      ctx.fillRect(0, 320, WORLD_W, WORLD_H - 320);

      // Terraço Superior (Muro de contenção em 2.5D estilo Floor 796 + grama nos vãos)
      ctx.fillStyle = '#1b402a';
      ctx.fillRect(0, 320, WORLD_W, 250);
      ctx.fillStyle = '#214d33';
      for (let gx = 18; gx < WORLD_W; gx += 64) {
        ctx.fillRect(gx, 345, 28, 200);
      }
      ctx.fillStyle = '#3a2b4a';
      ctx.fillRect(0, 560, WORLD_W, 18);
      ctx.fillStyle = '#120b18';
      ctx.fillRect(0, 578, WORLD_W, 10);

      // Escadarias conectando o terraço superior à praça principal
      this.drawStairs(ctx, 600, 520, 95, 68);
      this.drawStairs(ctx, 1650, 520, 95, 68);

      // TODA A PRAÇA PRINCIPAL COM GRAMA VERDE DE PARQUE!
      ctx.fillStyle = '#183b25';
      ctx.fillRect(0, 588, WORLD_W, WORLD_H - 588);

      // Faixas sutis de grama (efeito parque bem cuidado)
      ctx.fillStyle = '#1d472d';
      for (let gx = 0; gx < WORLD_W; gx += 128) {
        ctx.fillRect(gx, 588, 64, WORLD_H - 588);
      }

      // Textura de tufinhos de grama e florzinhas por toda a praça
      for (let gx = 20; gx < WORLD_W - 20; gx += 54) {
        for (let gy = 608; gy < WORLD_H - 18; gy += 46) {
          const h = (gx * 17 + gy * 31) % 13;
          if (h < 8) {
            ctx.fillStyle = h % 2 === 0 ? '#2b6641' : '#357a4f';
            ctx.fillRect(gx, gy, 3, 6);
            ctx.fillRect(gx + 4, gy - 2, 3, 8);
            ctx.fillRect(gx + 8, gy + 1, 3, 5);
          }
          if (h === 9) {
            ctx.fillStyle = '#f9a8d4';
            ctx.fillRect(gx + 12, gy + 4, 4, 4);
          } else if (h === 10) {
            ctx.fillStyle = '#fde047';
            ctx.fillRect(gx + 10, gy + 3, 3, 3);
          }
        }
      }

      // Canteiros destacados ao redor dos pontos principais
      this.drawGrassPatch(ctx, 35, 805, 540, 270);
      this.drawGrassPatch(ctx, 35, 1285, 580, 190);
      this.drawGrassPatch(ctx, 635, 1145, 505, 325);
      this.drawGrassPatch(ctx, 1260, 1145, 530, 325);

      // Caminhos de pedra ligando as escadarias e o banco central
      ctx.fillStyle = '#2d233a';
      ctx.fillRect(615, 588, 65, 120);
      ctx.fillRect(1665, 588, 65, 120);
      ctx.fillRect(1165, 1145, 70, 235);

      // Piso de pedra do breakdance por cima da grama
      ctx.fillStyle = '#2d2238';
      ctx.fillRect(625, 1200, 155, 85);

      // Grande Anel / Pista da Praça Central onde rola a corrida!
      ctx.save();
      ctx.translate(1200, 875);
      ctx.scale(1, 0.48);
      // Borda externa da pista
      ctx.fillStyle = '#33243f';
      ctx.beginPath();
      ctx.arc(0, 0, 595, 0, Math.PI * 2);
      ctx.fill();

      // Pista de corrida
      ctx.fillStyle = '#2a1f36';
      ctx.beginPath();
      ctx.arc(0, 0, 560, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(247, 168, 196, 0.35)';
      ctx.lineWidth = 6;
      ctx.setLineDash([24, 18]);
      ctx.beginPath();
      ctx.arc(0, 0, 505, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Gramado central verde ao redor da fonte
      ctx.fillStyle = '#1b452c';
      ctx.beginPath();
      ctx.arc(0, 0, 410, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#235939';
      ctx.beginPath();
      ctx.arc(0, 0, 375, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4e395c';
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.restore();

      // Tufinhos de grama no gramado central
      const centerTufts = [
        [930, 830], [990, 920], [1060, 770], [1340, 780],
        [1415, 865], [1355, 955], [1085, 965], [1200, 725]
      ];
      for (const [gx, gy] of centerTufts) {
        ctx.fillStyle = '#357a4f';
        ctx.fillRect(gx, gy, 4, 6);
        ctx.fillRect(gx + 5, gy - 2, 4, 8);
        ctx.fillRect(gx + 10, gy + 1, 4, 5);
      }
    }

    drawGrassPatch(ctx, x, y, w, h) {
      ctx.save();
      ctx.fillStyle = '#163322';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 24);
      ctx.fill();
      ctx.strokeStyle = '#2d5e40';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#1e462e';
      ctx.beginPath();
      ctx.roundRect(x + 8, y + 8, Math.max(10, w - 16), Math.max(10, h - 16), 18);
      ctx.fill();

      // Tufinhos de grama & florzinhas pixel
      for (let gx = x + 24; gx < x + w - 24; gx += 48) {
        for (let gy = y + 22; gy < y + h - 20; gy += 42) {
          if (((gx * 13 + gy * 7) % 3) !== 0) {
            ctx.fillStyle = '#33754c';
            ctx.fillRect(gx, gy, 3, 5);
            ctx.fillRect(gx + 4, gy - 2, 3, 7);
            ctx.fillRect(gx + 8, gy + 1, 3, 4);
          }
          if (((gx + gy) % 11) === 0) {
            ctx.fillStyle = '#f9a8d4';
            ctx.fillRect(gx + 14, gy + 4, 4, 4);
          }
        }
      }
      ctx.restore();
    }

    drawStairs(ctx, x, y, w, h) {
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#3f304f' : '#2d213a';
        ctx.fillRect(x, y + i * (h / 6), w, h / 6);
      }
      ctx.fillStyle = '#5a4370';
      ctx.fillRect(x - 6, y, 6, h);
      ctx.fillRect(x + w, y, 6, h);
    }

    /* =======================================================
       DESENHOS FIXOS DE ZONAS (PAREDES, PASSARELA, URSS, ETC)
       ======================================================= */
    drawZonesBack(ctx) {
      // 1. Gárgula do Batman (Top-left)
      ctx.fillStyle = '#1a1224';
      ctx.fillRect(190, 385, 290, 175);
      ctx.fillStyle = '#2d203d';
      ctx.fillRect(175, 375, 320, 22);
      // Gárgula esculpida
      ctx.fillStyle = '#3d2e52';
      ctx.fillRect(215, 335, 42, 42);
      ctx.fillRect(202, 325, 16, 16);
      ctx.fillRect(252, 325, 16, 16);

      // 2. Passarela de Moda (Top-center-left)
      ctx.save();
      ctx.fillStyle = '#2d152f';
      ctx.fillRect(665, 395, 470, 145);
      // Tapete pink da passarela
      const flashBoost = this.effects.fashionFlash > 0 ? 0.95 : 0.65;
      ctx.fillStyle = `rgba(244, 114, 182, ${flashBoost})`;
      ctx.fillRect(695, 445, 410, 68);
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 3;
      ctx.strokeRect(695, 445, 410, 68);
      // Pórtico FASHION
      ctx.fillStyle = '#190b1c';
      ctx.fillRect(720, 335, 360, 42);
      ctx.strokeStyle = '#f9a8d4';
      ctx.strokeRect(720, 335, 360, 42);
      ctx.fillStyle = '#fdf2f8';
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('✦ MODA • ESTILO ✦', 900, 362);
      // Arara de roupas
      ctx.fillStyle = '#d1d5db';
      ctx.fillRect(690, 398, 90, 4);
      ctx.fillRect(692, 398, 4, 42);
      ctx.fillRect(774, 398, 4, 42);
      const dressColors = ['#be185d', '#111827', '#f472b6', '#7e22ce'];
      dressColors.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(702 + i * 18, 402, 13, 30);
      });
      ctx.restore();

      // 3. Rave / Techno DJ Balcony (Top-center-right)
      ctx.save();
      ctx.fillStyle = '#15192e';
      ctx.fillRect(1260, 355, 290, 175);
      // Lasers
      const laserAngle = Math.sin(this.time * 2.8) * 0.45;
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(1405, 425);
      ctx.lineTo(1405 + Math.sin(laserAngle) * 200, 210);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(232, 121, 249, 0.35)';
      ctx.beginPath();
      ctx.moveTo(1405, 425);
      ctx.lineTo(1405 - Math.cos(laserAngle) * 180, 210);
      ctx.stroke();
      ctx.restore();

      // 4. Pavilhão União Soviética kk (Top-right)
      ctx.save();
      // Muro de tijolo vermelho estilo Kremlin
      ctx.fillStyle = '#6b141a';
      ctx.fillRect(1775, 345, 460, 185);
      // Ameias do Kremlin
      for (let mx = 1775; mx < 2235; mx += 36) {
        ctx.fillStyle = '#8b1d24';
        ctx.fillRect(mx, 325, 22, 24);
      }
      // Torre com estrela vermelha
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(1975, 255, 65, 95);
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.moveTo(1970, 255);
      ctx.lineTo(2007, 200);
      ctx.lineTo(2045, 255);
      ctx.closePath();
      ctx.fill();
      // Estrela dourada/vermelha
      ctx.fillStyle = '#facc15';
      ctx.fillRect(2001, 184, 12, 12);
      // Bandeira da URSS tremulando
      const wave = Math.sin(this.time * 4) * 5;
      ctx.fillStyle = '#d1d5db';
      ctx.fillRect(2165, 260, 4, 85);
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(2169, 262);
      ctx.quadraticCurveTo(2205, 262 + wave, 2240, 266 - wave);
      ctx.lineTo(2240, 304 - wave);
      ctx.quadraticCurveTo(2205, 300 + wave, 2169, 302);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('☭', 2188, 289);
      // Placa
      ctx.fillStyle = '#450a0a';
      ctx.fillRect(1845, 360, 315, 28);
      ctx.strokeStyle = '#facc15';
      ctx.strokeRect(1845, 360, 315, 28);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PRAÇA VERMELHA (URSS kk)', 2002, 379);
      // Chão vermelho
      ctx.fillStyle = '#451218';
      ctx.fillRect(1785, 465, 440, 82);
      ctx.restore();

      // 5. Pista Punk & Muro de Grafite (Mid-left)
      ctx.save();
      // Muro de concreto
      ctx.fillStyle = '#312c38';
      ctx.fillRect(95, 625, 330, 125);
      // Grafites Anarquia & Punk
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(165, 685, 28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(145, 710);
      ctx.lineTo(165, 650);
      ctx.lineTo(185, 710);
      ctx.moveTo(144, 688);
      ctx.lineTo(186, 688);
      ctx.stroke();

      ctx.fillStyle = '#22d3ee';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('PUNK', 220, 675);
      ctx.fillStyle = '#facc15';
      ctx.fillText('NATY!', 295, 715);

      // Half-Pipe de skate
      ctx.fillStyle = '#3f384a';
      ctx.beginPath();
      ctx.moveTo(415, 620);
      ctx.quadraticCurveTo(475, 735, 550, 620);
      ctx.lineTo(550, 745);
      ctx.lineTo(415, 745);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#9ca3af';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(415, 620);
      ctx.quadraticCurveTo(475, 735, 550, 620);
      ctx.stroke();
      ctx.restore();

      // 6. Roda Cultural / Batalha de Rima (Mid-right)
      ctx.save();
      ctx.translate(2020, 895);
      ctx.scale(1, 0.52);
      ctx.fillStyle = '#2b1d36';
      ctx.beginPath();
      ctx.arc(0, 0, 175, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 125, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('★ BATALHA DE RIMA • RODA CULTURAL ★', 2020, 780);

      // 7. Cantinho dos Mandrakes (Lower-left)
      ctx.save();
      // Paredão de som!
      const bass = Math.sin(this.time * 12) * (this.effects.bassPulse > 0 ? 7 : 3);
      ctx.fillStyle = '#111827';
      ctx.fillRect(145, 1110, 115, 130);
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 3;
      ctx.strokeRect(145, 1110, 115, 130);
      // Alto-falantes pulsando
      for (const sy of [1148, 1205]) {
        ctx.fillStyle = '#1f2937';
        ctx.beginPath();
        ctx.arc(202, sy, 22 + bass * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(202, sy, 12 + bass * 0.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (this.effects.bassPulse > 0 || Math.sin(this.time * 8) > 0.3) {
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.5)';
        ctx.beginPath();
        ctx.arc(202, 1175, 78 + bass * 2, -0.7, 0.7);
        ctx.stroke();
      }
      ctx.fillStyle = '#22d3ee';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BAILE DOS MANDRAKES', 375, 1100);
      ctx.restore();

      // 8. Cantinho dos Filhos (Lower-right sobre grama fofa)
      ctx.save();
      ctx.fillStyle = '#215335';
      ctx.beginPath();
      ctx.roundRect(1845, 1115, 445, 295, 28);
      ctx.fill();
      ctx.strokeStyle = 'rgba(247, 168, 196, 0.55)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = '#357a4f';
      for (let gx = 1875; gx < 2265; gx += 65) {
        for (let gy = 1150; gy < 1380; gy += 55) {
          ctx.fillRect(gx, gy, 3, 6);
          ctx.fillRect(gx + 4, gy - 2, 3, 7);
        }
      }

      // Giz de cera fofo no chão ("MAMÃE ♥")
      ctx.fillStyle = 'rgba(255, 228, 240, 0.7)';
      ctx.font = 'bold 18px cursive, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('♥ MAMÃE ♥', 2065, 1375);
      // Desenho de sol e estrela em giz
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(1935, 1355, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 9. Papelão do Breakdance
      ctx.save();
      ctx.fillStyle = '#926c47';
      ctx.fillRect(635, 1215, 130, 58);
      ctx.strokeStyle = '#6b4d30';
      ctx.lineWidth = 2;
      ctx.strokeRect(635, 1215, 130, 58);
      ctx.restore();
    }

    /* =======================================================
       COLETA DE TODAS AS ENTIDADES PARA DEPTH-SORTING (Y)
       ======================================================= */
    collectDepthEntities() {
      const list = [];

      // Árvores de Cerejeira (Sakura) pela praça
      const trees = [
        [630, 740],
        [1760, 700],
        [780, 1080],
        [1635, 1070],
        [1200, 1280],
        [2235, 1185]
      ];
      for (const [tx, ty] of trees) {
        list.push({ y: ty, draw: (ctx) => this.drawSakuraTree(ctx, tx, ty) });
      }

      // Postes de luz vintage
      const lamps = [
        [630, 910],
        [1765, 910],
        [960, 660],
        [1440, 660],
        [960, 1125],
        [1440, 1125]
      ];
      for (const [lx, ly] of lamps) {
        list.push({ y: ly, draw: (ctx) => this.drawLampPost(ctx, lx, ly) });
      }

      // Monumento Central + Perséfone (Camarote!)
      list.push({ y: 865, draw: (ctx) => this.drawPersefoneMonument(ctx, 1200, 865) });

      // Batman na Gárgula
      list.push({ y: 390, draw: (ctx) => this.drawBatman(ctx, 340, 385) });

      // Passarela de Moda (Modelos & Fotógrafos)
      list.push({ y: 475, draw: (ctx) => this.drawFashionScene(ctx) });

      // Rave DJ (Top-center-right)
      list.push({ y: 470, draw: (ctx) => this.drawRaveScene(ctx, 1405, 455) });

      // URSS: Cossaco & Matryoshkas
      list.push({ y: 505, draw: (ctx) => this.drawUrssScene(ctx) });

      // Punks (Grafiteiro, Guitarrista, Skater)
      list.push({ y: 745, draw: (ctx) => this.drawPunkScene(ctx) });

      // A CORRIDA PRINCIPAL: SMB, Ghostface, Nathali + Luffy atrás rindo!
      const smbPos = this.getChasePos(this.chaseAngle);
      const ghostPos = this.getChasePos(this.chaseAngle - 0.36);
      const natyPos = this.getNathaliPos();
      const luffyPos = this.getChasePos(this.chaseAngle - 1.12);

      list.push({ y: smbPos.y, draw: (ctx) => this.drawSMB(ctx, smbPos.x, smbPos.y, smbPos.dir) });
      list.push({ y: ghostPos.y, draw: (ctx) => this.drawGhostface(ctx, ghostPos.x, ghostPos.y, ghostPos.dir) });
      list.push({ y: natyPos.y, draw: (ctx) => this.drawNathali(ctx, natyPos.x, natyPos.y, natyPos.dir) });
      list.push({ y: luffyPos.y, draw: (ctx) => this.drawLuffy(ctx, luffyPos.x, luffyPos.y, luffyPos.dir) });

      // Bando do Chapéu de Palha espalhado pela praça!
      list.push({ y: 880, draw: (ctx) => this.drawChopper(ctx, 1135, 878) });
      list.push({ y: 880, draw: (ctx) => this.drawJinbe(ctx, 1285, 878) });
      list.push({ y: 558, draw: (ctx) => this.drawZoro(ctx, 1625, 558) });
      list.push({ y: 768, draw: (ctx) => this.drawFranky(ctx, 150, 768) });
      list.push({ y: 1238, draw: (ctx) => this.drawNami(ctx, 515, 1238) });
      list.push({ y: 865, draw: (ctx) => this.drawBrook(ctx, 2020, 862) });
      list.push({ y: 1282, draw: (ctx) => this.drawRobin(ctx, 1885, 1282) });
      list.push({ y: 505, draw: (ctx) => this.drawSanji(ctx, 1095, 505) });
      list.push({ y: 1345, draw: (ctx) => this.drawUsopp(ctx, 1815, 1345) });

      // Patinetes elétricos azuis + Kosmo & Theus
      list.push({ y: 978, draw: (ctx) => this.drawKosmoTheusScene(ctx) });

      // Vitin & Sentinela rimando
      list.push({ y: 1388, draw: (ctx) => this.drawVitinSentinela(ctx) });

      // Batalha de Rima (MCs, DJ e Plateia)
      list.push({ y: 925, draw: (ctx) => this.drawRapBattle(ctx, 2020, 890) });

      // Mandrakes
      list.push({ y: 1245, draw: (ctx) => this.drawMandrakes(ctx) });

      // Culturas Musicais Dançando em lugares aleatórios!
      list.push({ y: 1245, draw: (ctx) => this.drawBreakdance(ctx, 700, 1242) });
      list.push({ y: 1170, draw: (ctx) => this.drawIndianDancer(ctx, 1525, 1170) });
      list.push({ y: 560, draw: (ctx) => this.drawKpopDancer(ctx, 1515, 558) });
      list.push({ y: 1235, draw: (ctx) => this.drawMariachiScene(ctx, 1685, 1235) });
      list.push({ y: 675, draw: (ctx) => this.drawGothDancers(ctx, 680, 675) });
      list.push({ y: 1315, draw: (ctx) => this.drawSambaScene(ctx, 975, 1315) });

      // Banco Romântico "De Todos os Loucos do Mundo"
      list.push({ y: 1350, draw: (ctx) => this.drawRomanticBench(ctx, 1200, 1350) });

      // Fliperama Floor 796 + Cantinho dos Filhos
      list.push({ y: 1320, draw: (ctx) => this.drawArcadeCabinet(ctx, 1755, 1320) });
      list.push({ y: 1295, draw: (ctx) => this.drawKidsCorner(ctx) });

      return list;
    }

    /* =======================================================
       DESENHO DOS PERSONAGENS & ELEMENTOS DE PIXEL-ART
       ======================================================= */
    drawShadow(ctx, x, y, rx = 18) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath();
      ctx.ellipse(x, y, rx, rx * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    drawSpeechBubble(ctx, x, y, text, bg = '#ffffff', fg = '#180c1c', border = '#f472b6') {
      ctx.save();
      ctx.font = 'bold 11px monospace';
      const w = ctx.measureText(text).width + 16;
      const h = 22;
      ctx.fillStyle = bg;
      ctx.strokeStyle = border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h, w, h, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fg;
      ctx.textAlign = 'center';
      ctx.fillText(text, x, y - 7);
      ctx.restore();
    }

    // 1. SMB (O rapaz de dreads, bigode, cavanhaque e boné de argolas!)
    drawSMB(ctx, x, y, dir) {
      const bob = Math.abs(Math.sin(this.time * 14)) * 5;
      const leg = Math.sin(this.time * 14) * 10;
      this.drawShadow(ctx, x, y + 2, 18);

      ctx.save();
      ctx.translate(x, y - bob);
      ctx.scale(dir, 1);

      // Pernas correndo
      ctx.fillStyle = '#a06c4a';
      ctx.fillRect(-8 + leg * 0.5, -18, 6, 16);
      ctx.fillRect(2 - leg * 0.5, -18, 6, 16);
      // Tênis
      ctx.fillStyle = '#111827';
      ctx.fillRect(-10 + leg * 0.5, -4, 10, 5);
      ctx.fillRect(1 - leg * 0.5, -4, 10, 5);
      ctx.fillStyle = '#f9fafb';
      ctx.fillRect(-10 + leg * 0.5, -1, 10, 2);

      // Shorts estampado
      ctx.fillStyle = '#374151';
      ctx.fillRect(-11, -30, 22, 14);

      // Camiseta preta estilosa + braços tatuados
      ctx.fillStyle = '#111115';
      ctx.fillRect(-12, -52, 24, 24);
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(-6, -47, 12, 10); // estampa
      // Braços balançando
      ctx.fillStyle = '#9c6644';
      ctx.fillRect(-18, -48 - leg * 0.4, 7, 15);
      ctx.fillRect(11, -48 + leg * 0.4, 7, 15);
      // Tatuagens no braço
      ctx.fillStyle = '#2d3748';
      ctx.fillRect(-17, -43 - leg * 0.4, 5, 5);
      ctx.fillRect(12, -43 + leg * 0.4, 5, 5);

      // Cabeça + Dreads balançando
      ctx.fillStyle = '#231712';
      for (let d = -14; d <= 10; d += 5) {
        const sway = Math.sin(this.time * 14 + d) * 2;
        ctx.fillRect(d - 2, -68 + sway, 5, 19);
      }
      ctx.fillStyle = '#9c6644';
      ctx.fillRect(-10, -72, 20, 20);
      // Olhos arregalados de susto
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(1, -67, 5, 5);
      ctx.fillRect(-6, -67, 5, 5);
      ctx.fillStyle = '#111827';
      ctx.fillRect(3, -65, 2, 2);
      ctx.fillRect(-4, -65, 2, 2);
      // Bigode + cavanhaque
      ctx.fillStyle = '#18100d';
      ctx.fillRect(-4, -59, 9, 2);
      ctx.fillRect(-2, -55, 5, 3);
      // Boca gritando
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(-3, -57, 6, 3);

      // Boné preto com 3 argolas prateadas na aba!
      ctx.fillStyle = '#111115';
      ctx.fillRect(-11, -77, 22, 8);
      ctx.fillRect(4, -73, 14, 4);
      // 3 argolas na aba
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(7, -75, 2, 4);
      ctx.fillRect(11, -75, 2, 4);
      ctx.fillRect(15, -75, 2, 4);

      // Gotas de suor voando
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(-16, -74, 3, 5);
      ctx.fillRect(-20, -67, 3, 4);

      ctx.restore();
      this.drawSpeechBubble(ctx, x, y - 88, 'SOCORROOO!', '#fff1f2', '#9f1239', '#fb7185');
    }

    // 2. GHOSTFACE (Manto esvoaçante + máscara branca)
    drawGhostface(ctx, x, y, dir) {
      const bob = Math.abs(Math.sin(this.time * 14 + 1)) * 5;
      const flutter = Math.sin(this.time * 18) * 5;
      this.drawShadow(ctx, x, y + 2, 20);

      ctx.save();
      ctx.translate(x, y - bob);
      ctx.scale(dir, 1);

      // Manto preto esvoaçante
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.moveTo(-14, -56);
      ctx.lineTo(13, -56);
      ctx.lineTo(16, -6);
      ctx.lineTo(-22 - flutter, -4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#27272a';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Braço com faquinha de brinquedo
      ctx.fillStyle = '#09090b';
      ctx.fillRect(8, -48, 16, 7);
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(22, -59, 4, 13);

      // Capuz + Máscara do Pânico
      ctx.fillStyle = '#09090b';
      ctx.fillRect(-12, -79, 24, 24);
      ctx.fillStyle = '#f9fafb';
      ctx.beginPath();
      ctx.ellipse(2, -66, 8, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      // Olhos e boca alongada clássica
      ctx.fillStyle = '#09090b';
      ctx.fillRect(-3, -71, 4, 5);
      ctx.fillRect(3, -71, 4, 5);
      ctx.fillRect(0, -64, 4, 8);

      ctx.restore();
      this.drawSpeechBubble(
        ctx,
        x,
        y - 88,
        GHOSTFACE_LINES[this.ghostLineIdx],
        '#18181b',
        '#f9fafb',
        '#ef4444'
      );
    }

    // 3. NATHALI (Cabelo curto escuro, batom escuro, filmando e rindo!)
    drawNathali(ctx, x, y, dir) {
      const paused = this.nathaliPaused;
      const bob = paused ? 0 : Math.abs(Math.sin(this.time * 14 + 2)) * 5;
      const leg = paused ? 0 : Math.sin(this.time * 14 + 2) * 9;
      this.drawShadow(ctx, x, y + 2, 16);

      ctx.save();
      ctx.translate(x, y - bob);
      ctx.scale(dir, 1);

      // Pernas + coturno
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(-6 + leg * 0.5, -18, 5, 15);
      ctx.fillRect(2 - leg * 0.5, -18, 5, 15);
      ctx.fillStyle = '#18181b';
      ctx.fillRect(-7 + leg * 0.5, -5, 8, 6);
      ctx.fillRect(2 - leg * 0.5, -5, 8, 6);

      // Roupa estilosa gótica/alt (saia/short preto + blusa escura + cruz)
      ctx.fillStyle = '#111116';
      ctx.fillRect(-10, -50, 20, 32);
      ctx.fillStyle = '#be123c';
      ctx.fillRect(-9, -48, 18, 4);
      // Cruz prateada
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(-1, -43, 2, 7);
      ctx.fillRect(-3, -41, 6, 2);

      // Braço esticado segurando o celular filmando!
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(8, -50, 14, 5);
      ctx.fillStyle = '#111827';
      ctx.fillRect(20, -61, 7, 13);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(21, -59, 5, 9);
      // Bolinha vermelha REC piscando
      if (Math.floor(this.time * 4) % 2 === 0) {
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(22, -58, 3, 3);
      }

      // Cabeça + cabelo curto escuro ondulado + batom vermelho/vinho
      ctx.fillStyle = '#18141c';
      ctx.fillRect(-11, -76, 22, 18);
      ctx.fillStyle = '#f7d6cc';
      ctx.fillRect(-8, -70, 16, 17);
      // Franja curtinha estilosa
      ctx.fillStyle = '#18141c';
      ctx.fillRect(-9, -74, 18, 6);
      ctx.fillRect(-10, -69, 4, 8);
      // Delineado + olhos brilhando rindo
      ctx.fillStyle = '#111827';
      ctx.fillRect(-4, -65, 4, 3);
      ctx.fillRect(2, -65, 4, 3);
      // Batom escuro marcante + sorriso
      ctx.fillStyle = '#881337';
      ctx.fillRect(-2, -58, 6, 3);

      ctx.restore();
      if (paused) {
        this.drawSpeechBubble(
          ctx,
          x,
          y - 90,
          'Meu mundo caotico, porém belo...',
          '#18091f',
          '#fbcfe8',
          '#f472b6'
        );
      } else {
        this.drawSpeechBubble(ctx, x, y - 88, 'HAHAHA ● REC', '#fdf2f8', '#9d174d', '#f472b6');
      }
    }

    // 4. MONUMENTO CENTRAL + PERSÉFONE COM MANCHA DE MICKEY
    drawPersefoneMonument(ctx, x, y) {
      ctx.save();
      // Fonte / Pedestal circular em 2.5D
      ctx.fillStyle = '#2d2038';
      ctx.beginPath();
      ctx.ellipse(x, y, 92, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#6d4c7d';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Água cintilante da fonte
      ctx.fillStyle = '#0e7490';
      ctx.beginPath();
      ctx.ellipse(x, y - 4, 78, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      const wave = Math.sin(this.time * 4) * 4;
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(x, y - 4, 52 + wave, 18 + wave * 0.4, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Coluna central de mármore escuro
      ctx.fillStyle = '#3f2e4d';
      ctx.fillRect(x - 28, y - 78, 56, 74);
      ctx.fillStyle = '#5a436e';
      ctx.fillRect(x - 36, y - 86, 72, 12);

      // Placa dourada
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x - 26, y - 48, 52, 14);
      ctx.fillStyle = '#451a03';
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PERSÉFONE', x, y - 38);

      // Almofada VIP de veludo vermelho no topo
      ctx.fillStyle = '#9f1239';
      ctx.beginPath();
      ctx.ellipse(x, y - 88, 26, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      // GATA PERSÉFONE! (Toda branca com manchas em caramelo, incluindo a mancha do Mickey)
      const tailWag = Math.sin(this.time * 3.5) * 6;
      const blink = Math.sin(this.time * 2.2) > 0.96;

      // Rabo branco com manchinha caramelo abanando
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + 14, y - 92);
      ctx.quadraticCurveTo(x + 30, y - 102 + tailWag, x + 24, y - 116 + tailWag);
      ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(x + 24, y - 115 + tailWag, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Corpo todo branco da gatinha
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(x, y - 98, 16, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Manchas em caramelo (inclusive a mancha do Mickey no flanco!)
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(x + 5, y - 97, 5, 0, Math.PI * 2); // cabeça do Mickey
      ctx.arc(x + 1, y - 102, 2.7, 0, Math.PI * 2); // orelha 1
      ctx.arc(x + 9, y - 102, 2.7, 0, Math.PI * 2); // orelha 2
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x - 7, y - 95, 3.5, 2.5, 0.3, 0, Math.PI * 2);
      ctx.fill();

      // Cabeça toda branca + orelhinhas brancas com manchinha caramelo
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x - 6, y - 113, 11, 0, Math.PI * 2);
      ctx.fill();
      // Orelhas brancas
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(x - 16, y - 118);
      ctx.lineTo(x - 14, y - 130);
      ctx.lineTo(x - 7, y - 122);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + 4, y - 118);
      ctx.lineTo(x + 2, y - 130);
      ctx.lineTo(x - 4, y - 122);
      ctx.fill();
      // Manchinha caramelo numa orelha
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(x - 13, y - 126, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Olhinhos verdes + narizinho rosa
      if (!blink) {
        ctx.fillStyle = '#10b981';
        ctx.fillRect(x - 11, y - 115, 3, 3);
        ctx.fillRect(x - 4, y - 115, 3, 3);
      } else {
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(x - 11, y - 114, 3, 1);
        ctx.fillRect(x - 4, y - 114, 3, 1);
      }
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(x - 7, y - 110, 2, 2);

      // Coroinha fofa quando clicada + resposta "MEW" pro Chopper!
      if (this.effects.persefoneLove > 0) {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(x - 11, y - 132, 10, 5);
        this.drawSpeechBubble(ctx, x, y - 142, 'MEW ♥', '#fdf2f8', '#9d174d', '#f472b6');
      } else {
        this.drawSpeechBubble(ctx, x, y - 140, 'MEW', '#fdf2f8', '#9d174d', '#f472b6');
      }

      ctx.restore();
    }

    // 5. BATMAN NA GÁRGULA
    drawBatman(ctx, x, y) {
      const cape = Math.sin(this.time * 4.5) * 7;
      ctx.save();
      ctx.translate(x, y);

      // Capa esvoaçando
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.moveTo(-14, -56);
      ctx.lineTo(14, -56);
      ctx.lineTo(26 + cape, -4);
      ctx.lineTo(-28 + cape, -2);
      ctx.closePath();
      ctx.fill();

      // Corpo cinza escuro + cinto de utilidades amarelo
      ctx.fillStyle = '#374151';
      ctx.fillRect(-12, -56, 24, 32);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-12, -32, 24, 5);
      // Emblema no peito
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-6, -49, 12, 6);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(-5, -48, 10, 4);

      // Capuz com orelhas pontudas + olhos brancos brilhando
      ctx.fillStyle = '#111827';
      ctx.fillRect(-10, -76, 20, 20);
      ctx.beginPath();
      ctx.moveTo(-10, -76);
      ctx.lineTo(-9, -89);
      ctx.lineTo(-4, -76);
      ctx.moveTo(10, -76);
      ctx.lineTo(9, -89);
      ctx.lineTo(4, -76);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-6, -69, 4, 2);
      ctx.fillRect(2, -69, 4, 2);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(-5, -62, 10, 5);

      ctx.restore();

      // Batarangue voando quando clicado!
      if (this.effects.batarang > 0) {
        const p = 1 - this.effects.batarang / 2.2;
        const bx = x + p * 420;
        const by = y - 50 - Math.sin(p * Math.PI) * 140;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(this.time * 18);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-10, -3, 20, 6);
        ctx.restore();
        this.drawSpeechBubble(ctx, x, y - 96, 'Tô de olho. 🦇', '#111827', '#facc15', '#facc15');
      }
    }

    // 6. PASSARELA DE MODA
    drawFashionScene(ctx) {
      // Modelo 1 desfilando pela passarela
      const walkX = 760 + ((this.time * 42) % 280);
      const pose = Math.sin(this.time * 6) * 2;
      this.drawShadow(ctx, walkX, 488, 14);
      ctx.save();
      ctx.translate(walkX, 488 + pose * 0.4);
      // Vestido haute-couture gótico rosa/preto
      ctx.fillStyle = '#18181b';
      ctx.fillRect(-8, -46, 16, 22);
      ctx.fillStyle = '#ec4899';
      ctx.beginPath();
      ctx.moveTo(-8, -26);
      ctx.lineTo(8, -26);
      ctx.lineTo(14, -4);
      ctx.lineTo(-14, -4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(-6, -64, 12, 16);
      // Boina estilosa & óculos
      ctx.fillStyle = '#be185d';
      ctx.fillRect(-9, -68, 16, 5);
      ctx.fillStyle = '#111827';
      ctx.fillRect(-5, -60, 10, 3);
      ctx.restore();

      // Modelo 2 posando perto da arara
      const x2 = 1045;
      const y2 = 485;
      this.drawShadow(ctx, x2, y2, 14);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(x2 - 8, y2 - 48, 16, 44);
      ctx.fillStyle = '#7e22ce';
      ctx.fillRect(x2 - 10, y2 - 48, 20, 16);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(x2 - 6, y2 - 65, 12, 16);

      // Fotógrafo clicando flashes!
      const px = 715;
      const py = 528;
      this.drawShadow(ctx, px, py, 14);
      ctx.fillStyle = '#334155';
      ctx.fillRect(px - 8, py - 46, 16, 42);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(px - 6, py - 62, 12, 15);
      ctx.fillStyle = '#111827';
      ctx.fillRect(px + 2, py - 56, 12, 9); // câmera
      if (this.effects.fashionFlash > 0 || Math.sin(this.time * 5) > 0.92) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.beginPath();
        ctx.arc(px + 18, py - 52, 18, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 7. UNIÃO SOVIÉTICA KK (Cossaco + Matryoshkas)
    drawUrssScene(ctx) {
      const speed = this.effects.urssConfetti > 0 ? 14 : 7;
      const cx = 1945;
      const cy = 515;
      const kick = Math.sin(this.time * speed);
      this.drawShadow(ctx, cx, cy, 18);

      // Dançarino Cossaco fazendo Kazachok agachado!
      ctx.save();
      ctx.translate(cx, cy - Math.abs(kick) * 8);
      // Botas chutando alternadas
      ctx.fillStyle = '#111827';
      ctx.fillRect(kick > 0 ? 4 : -18, -14, 15, 7);
      ctx.fillRect(kick <= 0 ? 4 : -18, -8, 12, 7);
      // Casaco vermelho + faixa dourada
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-11, -38, 22, 26);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-11, -24, 22, 4);
      // Braços cruzados
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-14, -34, 28, 7);
      // Cabeça + chapéu Ushanka de pele!
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(-7, -53, 14, 14);
      ctx.fillStyle = '#4b5563';
      ctx.fillRect(-11, -64, 22, 12);
      ctx.fillRect(-12, -56, 5, 10);
      ctx.fillRect(7, -56, 5, 10);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-2, -61, 4, 4);
      ctx.restore();

      // 3 Bonecas Matryoshkas pulando em sincronia!
      const mats = [
        [2045, 515, 1, '#dc2626'],
        [2088, 518, 0.82, '#f59e0b'],
        [2125, 520, 0.66, '#ec4899']
      ];
      mats.forEach(([mx, my, sc, col], idx) => {
        const hop = Math.abs(Math.sin(this.time * speed + idx * 0.8)) * 9;
        ctx.save();
        ctx.translate(mx, my - hop);
        ctx.scale(sc, sc);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(0, -16, 13, 17, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.arc(0, -25, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#111827';
        ctx.fillRect(-3, -27, 2, 2);
        ctx.fillRect(1, -27, 2, 2);
        ctx.restore();
      });

      if (this.effects.urssConfetti > 0) {
        this.drawSpeechBubble(ctx, 2005, 445, 'NOSSA PRAÇA kk ☭', '#7f1d1d', '#fef08a', '#facc15');
      }
    }

    // 8. CULTURA PUNK (Grafiteiro, Guitarrista, Skater)
    drawPunkScene(ctx) {
      // Grafiteiro com moicano verde
      const gx = 245;
      const gy = 760;
      this.drawShadow(ctx, gx, gy, 15);
      const sprayBob = Math.sin(this.time * 8) * 3;
      ctx.fillStyle = '#18181b';
      ctx.fillRect(gx - 9, gy - 48, 18, 44);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(gx - 7, gy - 64, 14, 15);
      // Moicano verde
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(gx - 3, gy - 78, 6, 14);
      // Lata de spray
      ctx.fillStyle = '#ec4899';
      ctx.fillRect(gx + 8, gy - 46 + sprayBob, 6, 10);
      if (Math.sin(this.time * 10) > 0) {
        ctx.fillStyle = 'rgba(236, 72, 153, 0.55)';
        ctx.beginPath();
        ctx.arc(gx + 14, gy - 54 + sprayBob, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Guitarrista punk de moicano vermelho
      const px = 355;
      const py = 770;
      const rock = Math.sin(this.time * 12) * 3;
      this.drawShadow(ctx, px, py, 16);
      ctx.save();
      ctx.translate(px, py + Math.abs(rock) * 0.5);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-8, -22, 16, 20); // calça xadrez
      ctx.fillStyle = '#111827';
      ctx.fillRect(-10, -48, 20, 26); // jaqueta couro
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(-7, -64, 14, 15);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-4, -80, 8, 16); // moicano
      // Guitarra elétrica
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-16, -34, 28, 9);
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(10, -37, 14, 4);
      if (this.effects.punkSparks > 0 || Math.sin(this.time * 14) > 0.7) {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(18, -46, 4, 4);
        ctx.fillRect(-20, -42, 4, 4);
      }
      ctx.restore();

      // Skater no Half-Pipe!
      const skT = Math.sin(this.time * 2.5);
      const skX = 482 + skT * 52;
      const skY = 678 - Math.pow(skT, 2) * 48;
      ctx.save();
      ctx.translate(skX, skY);
      ctx.rotate(-skT * 0.65);
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(-14, -4, 28, 4); // shape
      ctx.fillStyle = '#111827';
      ctx.fillRect(-6, -32, 12, 26);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(-5, -44, 10, 11);
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(-2, -52, 5, 8);
      ctx.restore();
    }

    // 9. BATALHA DE RIMA (RODA CULTURAL)
    drawRapBattle(ctx, cx, cy) {
      // Plateia em volta do círculo
      const crowdAngles = [0.2, 0.75, 1.35, 1.9, 2.5, 3.8, 4.4, 5.0, 5.7];
      const colors = ['#ec4899', '#38bdf8', '#facc15', '#a855f7', '#22c55e', '#f97316'];
      const shoutActive = this.rimaShoutTimer > 0;
      crowdAngles.forEach((a, i) => {
        const px = cx + Math.cos(a) * 145;
        const py = cy + Math.sin(a) * 74;
        const jump = Math.abs(Math.sin(this.time * (shoutActive ? 11 : 6) + i)) * (shoutActive ? 8 : 5);
        this.drawShadow(ctx, px, py, 11);
        ctx.fillStyle = colors[i % colors.length];
        ctx.fillRect(px - 7, py - 38 - jump, 14, 28);
        ctx.fillStyle = '#8d5524';
        ctx.fillRect(px - 5, py - 49 - jump, 10, 10);
        // Mãos pro alto!
        ctx.fillRect(px - 10, py - 48 - jump * 1.4, 3, 12);
        ctx.fillRect(px + 7, py - 48 - jump * 1.4, 3, 12);
      });

      // DJ / Beatboxer na mesa no fundo da roda
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(cx - 32, cy - 52, 64, 18);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(cx - 24, cy - 50, 16, 4);
      ctx.fillRect(cx + 8, cy - 50, 16, 4);

      // MC 1 (Esquerda) & MC 2 (Direita)
      const b1 = Math.sin(this.time * 8) * 3;
      const b2 = Math.cos(this.time * 8) * 3;

      this.drawShadow(ctx, cx - 55, cy + 5, 14);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(cx - 63, cy - 38 + b1, 16, 40);
      ctx.fillStyle = '#c68642';
      ctx.fillRect(cx - 61, cy - 52 + b1, 12, 13);
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(cx - 62, cy - 56 + b1, 16, 5); // boné
      ctx.fillStyle = '#d1d5db';
      ctx.fillRect(cx - 46, cy - 38 + b1, 6, 4); // mic

      this.drawShadow(ctx, cx + 55, cy + 5, 14);
      ctx.fillStyle = '#312e81';
      ctx.fillRect(cx + 47, cy - 38 + b2, 16, 40);
      ctx.fillStyle = '#f1c27d';
      ctx.fillRect(cx + 49, cy - 52 + b2, 12, 13);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(cx + 47, cy - 56 + b2, 15, 5);
      ctx.fillStyle = '#d1d5db';
      ctx.fillRect(cx + 40, cy - 38 + b2, 6, 4); // mic

      if (this.rimaShoutTimer > 0) {
        this.drawSpeechBubble(
          ctx,
          cx,
          cy - 166,
          'CALA BOCA BELINSKI DEIXA EU GRAVAR O SOM',
          '#450a0a',
          '#fef08a',
          '#f59e0b'
        );
      } else {
        const verse = RAP_VERSES[this.rapVerseIdx];
        this.drawSpeechBubble(ctx, cx - 70, cy - 72, verse[0], '#18181b', '#fef08a', '#f59e0b');
        this.drawSpeechBubble(ctx, cx + 75, cy - 96, verse[1], '#18181b', '#f472b6', '#ec4899');
      }
    }

    // 10. MANDRAKES NO PASSINHO
    drawMandrakes(ctx) {
      const mandrakes = [
        [310, 1235, '#38bdf8', '#ef4444'],
        [385, 1255, '#facc15', '#22c55e'],
        [460, 1230, '#a855f7', '#06b6d4']
      ];
      mandrakes.forEach(([mx, my, jacket, umbrella], idx) => {
        const passinho = Math.sin(this.time * 10 + idx * 1.4);
        this.drawShadow(ctx, mx, my, 15);
        ctx.save();
        ctx.translate(mx, my - Math.abs(passinho) * 6);

        // Chinelão + meia branca ou Mizuno!
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-9 + passinho * 5, -16, 6, 14);
        ctx.fillRect(3 - passinho * 5, -16, 6, 14);
        ctx.fillStyle = '#111827';
        ctx.fillRect(-10 + passinho * 5, -4, 9, 4);
        ctx.fillRect(2 - passinho * 5, -4, 9, 4);

        // Corta-vento colorido + corrente prata
        ctx.fillStyle = jacket;
        ctx.fillRect(-11, -44, 22, 28);
        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(-4, -40, 8, 2);

        // Cabeça + Bucket hat + Óculos Juliette refletivo!
        ctx.fillStyle = '#c68642';
        ctx.fillRect(-7, -58, 14, 14);
        ctx.fillStyle = '#111827';
        ctx.fillRect(-10, -64, 20, 7);
        // Juliette espelhado!
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(-8, -54, 7, 4);
        ctx.fillRect(1, -54, 7, 4);

        // Guarda-chuva de cria aberto!
        ctx.fillStyle = '#d1d5db';
        ctx.fillRect(12, -72, 2, 34);
        ctx.fillStyle = umbrella;
        ctx.beginPath();
        ctx.arc(13, -72, 18, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(13, -72, 9, Math.PI, 0);
        ctx.fill();

        ctx.restore();
      });
    }

    // 11. CULTURAS MUSICAIS DANÇANDO EM LUGARES ALEATÓRIOS
    drawBreakdance(ctx, x, y) {
      // Boombox ao lado
      ctx.fillStyle = '#374151';
      ctx.fillRect(x - 62, y - 24, 34, 20);
      ctx.fillStyle = '#111827';
      ctx.fillRect(x - 58, y - 18, 9, 9);
      ctx.fillRect(x - 41, y - 18, 9, 9);

      // B-boy girando de ponta cabeça no papelão!
      ctx.save();
      ctx.translate(x + 10, y - 14);
      ctx.rotate(Math.sin(this.time * 6) * 0.45);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-8, -16, 16, 22);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-16, -28, 12, 14);
      ctx.fillRect(4, -28, 12, 14);
      ctx.fillStyle = '#9c6644';
      ctx.fillRect(-6, 6, 12, 10);
      ctx.restore();
    }

    drawIndianDancer(ctx, x, y) {
      // Mandala luminosa girando atrás
      ctx.save();
      ctx.translate(x, y - 35);
      ctx.rotate(this.time * 1.2);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.strokeRect(-26, -26, 52, 52);
      }
      ctx.restore();

      const sway = Math.sin(this.time * 6) * 4;
      this.drawShadow(ctx, x, y, 15);
      ctx.fillStyle = '#db2777';
      ctx.beginPath();
      ctx.moveTo(x - 10, y - 42);
      ctx.lineTo(x + 10, y - 42);
      ctx.lineTo(x + 16, y - 4);
      ctx.lineTo(x - 16, y - 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x - 10, y - 40, 20, 4);
      ctx.fillStyle = '#a06c4a';
      ctx.fillRect(x - 6, y - 58, 12, 14);
      // Braços em mudra
      ctx.fillRect(x - 18, y - 46 + sway, 10, 4);
      ctx.fillRect(x + 8, y - 46 - sway, 10, 4);
    }

    drawKpopDancer(ctx, x, y) {
      const jump = Math.abs(Math.sin(this.time * 8)) * 7;
      this.drawShadow(ctx, x, y, 13);
      ctx.save();
      ctx.translate(x, y - jump);
      ctx.fillStyle = '#18181b';
      ctx.fillRect(-7, -22, 14, 20);
      ctx.fillStyle = '#c084fc';
      ctx.fillRect(-9, -44, 18, 22);
      ctx.fillStyle = '#fde2e4';
      ctx.fillRect(-6, -58, 12, 13);
      ctx.fillStyle = '#18181b';
      ctx.fillRect(-7, -62, 14, 8);
      // Lightstick brilhando!
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(9, -48, 3, 14);
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(10, -52, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawMariachiScene(ctx, x, y) {
      const sway = Math.sin(this.time * 5) * 3;
      this.drawShadow(ctx, x - 20, y, 14);
      // Mariachi com Sombrero & Violão
      ctx.fillStyle = '#111827';
      ctx.fillRect(x - 28, y - 44, 16, 42);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(x - 32, y - 28, 22, 10); // violão
      ctx.fillStyle = '#d97706';
      ctx.fillRect(x - 26, y - 58, 12, 13);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x - 36, y - 62, 32, 4); // aba sombrero
      ctx.fillRect(x - 26, y - 70, 12, 8);

      // Dançarina de saia rodada
      this.drawShadow(ctx, x + 22, y, 14);
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.moveTo(x + 14, y - 34);
      ctx.lineTo(x + 30, y - 34);
      ctx.lineTo(x + 38 + sway, y - 4);
      ctx.lineTo(x + 6 + sway, y - 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(x + 16, y - 52, 12, 16);
    }

    drawGothDancers(ctx, x, y) {
      const sway = Math.sin(this.time * 3) * 4;
      for (const offset of [-22, 22]) {
        this.drawShadow(ctx, x + offset, y, 12);
        ctx.fillStyle = '#09090b';
        ctx.fillRect(x + offset - 8, y - 46, 16, 44);
        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(x + offset - 5, y - 60, 10, 13);
        ctx.fillStyle = '#18181b';
        ctx.fillRect(x + offset - 7, y - 64, 14, 7);
        ctx.fillStyle = '#9ca3af';
        ctx.fillRect(x + offset + sway - 12, y - 42, 4, 12);
      }
      // Morceguinhos voando sobre os góticos
      const bx = x + Math.sin(this.time * 3) * 26;
      const by = y - 82 + Math.cos(this.time * 5) * 6;
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(bx - 5, by, 4, 3);
      ctx.fillRect(bx + 1, by, 4, 3);
    }

    drawSambaScene(ctx, x, y) {
      const step = Math.sin(this.time * 9) * 5;
      this.drawShadow(ctx, x - 18, y, 14);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(x - 25, y - 44, 14, 42);
      ctx.fillStyle = '#8d5524';
      ctx.fillRect(x - 24, y - 58, 12, 13);
      // Pandeiro!
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(x - 6, y - 34 + step * 0.5, 8, 0, Math.PI * 2);
      ctx.fill();

      this.drawShadow(ctx, x + 22, y, 14);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x + 14, y - 42 - Math.abs(step) * 0.6, 16, 36);
      ctx.fillStyle = '#9c6644';
      ctx.fillRect(x + 16, y - 56 - Math.abs(step) * 0.6, 12, 13);
    }

    drawRaveScene(ctx, x, y) {
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(x - 42, y - 24, 84, 24);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(x - 36, y - 20, 72, 4);
      // DJ com headphone neon
      ctx.fillStyle = '#111827';
      ctx.fillRect(x - 8, y - 56, 16, 32);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(x - 6, y - 68, 12, 12);
      ctx.fillStyle = '#e879f9';
      ctx.fillRect(x - 9, y - 68, 3, 9);
      ctx.fillRect(x + 6, y - 68, 3, 9);
      // Ravers pulando
      for (const rx of [-72, 72]) {
        const j = Math.abs(Math.sin(this.time * 10 + rx)) * 8;
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(x + rx - 7, y - 36 - j, 14, 32);
        ctx.fillStyle = '#f5d0c5';
        ctx.fillRect(x + rx - 5, y - 48 - j, 10, 11);
      }
    }

    // 12. BANCO ROMÂNTICO ("De Todos os Loucos do Mundo")
    drawRomanticBench(ctx, x, y) {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x - 42, y - 24, 84, 10);
      ctx.fillRect(x - 42, y - 12, 84, 8);
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(x - 38, y - 26, 6, 26);
      ctx.fillRect(x + 32, y - 26, 6, 26);
      // Rádio tocando música
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(x - 10, y - 34, 20, 12);
      const noteY = y - 45 - ((this.time * 18) % 24);
      ctx.fillStyle = '#fbcfe8';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('♪ ♥', x - 8, noteY);
    }

    // 13. FLIPERAMA FLOOR 796
    drawArcadeCabinet(ctx, x, y) {
      this.drawShadow(ctx, x, y, 18);
      ctx.fillStyle = '#3b0764';
      ctx.fillRect(x - 18, y - 62, 36, 62);
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 18, y - 62, 36, 62);
      // Tela piscando
      ctx.fillStyle = Math.floor(this.time * 3) % 2 === 0 ? '#06b6d4' : '#ec4899';
      ctx.fillRect(x - 12, y - 50, 24, 18);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 7px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('796', x, y - 39);
    }

    // 14. CANTINHO DOS FILHOS DA NATHALI (Talia, Apollo e Artemis)
    drawKidsCorner(ctx) {
      const kids = [
        [1950, 1275, '#f472b6', '#facc15', '#2b1b17', 0.85, 'Talia'],
        [2055, 1315, '#38bdf8', '#a855f7', '#1f2937', 1.0, 'Apollo'],
        [2160, 1275, '#4ade80', '#fb7185', '#1f2937', 1.14, 'Artemis']
      ];
      kids.forEach(([kx, ky, shirt, balloon, hair, sc, name], idx) => {
        const hop = Math.abs(Math.sin(this.time * 5 + idx * 1.6)) * 6;
        this.drawShadow(ctx, kx, ky, 12 * sc);
        ctx.save();
        ctx.translate(kx, ky - hop);
        ctx.scale(sc, sc);
        ctx.fillStyle = '#334155';
        ctx.fillRect(-6, -16, 12, 14);
        ctx.fillStyle = shirt;
        ctx.fillRect(-8, -32, 16, 16);
        ctx.fillStyle = '#f5d0c5';
        ctx.fillRect(-6, -44, 12, 12);
        ctx.fillStyle = hair;
        ctx.fillRect(-7, -47, 14, 5);
        // Balão flutuando!
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(8, -26);
        ctx.lineTo(14, -58);
        ctx.stroke();
        ctx.fillStyle = balloon;
        ctx.beginPath();
        ctx.ellipse(14, -66, 9, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Nome de cada um embaixo
        ctx.save();
        ctx.fillStyle = 'rgba(255, 240, 247, 0.9)';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(name, kx, ky + 15);
        ctx.restore();
      });
    }

    // 15. BANDO DO CHAPÉU DE PALHA (ONE PIECE)
    drawNameTag(ctx, x, y, name) {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 240, 247, 0.92)';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(name, x, y + 14);
      ctx.restore();
    }

    drawLuffy(ctx, x, y, dir) {
      const bob = Math.abs(Math.sin(this.time * 14 + 3)) * 5;
      const leg = Math.sin(this.time * 14 + 3) * 9;
      this.drawShadow(ctx, x, y + 2, 16);

      ctx.save();
      ctx.translate(x, y - bob);
      ctx.scale(dir, 1);

      // Pernas + sandálias
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(-6 + leg * 0.5, -17, 5, 14);
      ctx.fillRect(2 - leg * 0.5, -17, 5, 14);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(-7 + leg * 0.5, -4, 8, 4);
      ctx.fillRect(2 - leg * 0.5, -4, 8, 4);

      // Bermuda azul + faixa amarela
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(-10, -30, 20, 14);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-10, -32, 20, 4);

      // Colete vermelho aberto
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-11, -52, 7, 21);
      ctx.fillRect(4, -52, 7, 21);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(-4, -51, 8, 20);
      // Braços abertos rindo
      ctx.fillRect(-17, -48 - leg * 0.4, 7, 13);
      ctx.fillRect(10, -48 + leg * 0.4, 7, 13);

      // Cabeça + cabelo preto + cicatriz
      ctx.fillStyle = '#111827';
      ctx.fillRect(-9, -71, 18, 12);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(-8, -68, 16, 15);
      ctx.fillStyle = '#111827';
      ctx.fillRect(-4, -63, 2, 3);
      ctx.fillRect(3, -63, 2, 3);
      ctx.fillRect(-3, -57, 7, 2); // sorrisão

      // Chapéu de Palha com faixa vermelha!
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-15, -73, 30, 4);
      ctx.fillRect(-10, -82, 20, 9);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-10, -76, 20, 3);

      ctx.restore();
      this.drawNameTag(ctx, x, y, 'Luffy');
      this.drawSpeechBubble(ctx, x, y - 92, 'SHISHISHI! 🏴‍☠️', '#fefce8', '#991b1b', '#facc15');
    }

    drawZoro(ctx, x, y) {
      const look = Math.sin(this.time * 2.5) > 0 ? 1 : -1;
      this.drawShadow(ctx, x, y, 16);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(look, 1);

      // Botas + calça preta
      ctx.fillStyle = '#111827';
      ctx.fillRect(-8, -22, 16, 22);
      // Casaco verde escuro + faixa haramaki
      ctx.fillStyle = '#15803d';
      ctx.fillRect(-11, -50, 22, 29);
      ctx.fillStyle = '#166534';
      ctx.fillRect(-11, -30, 22, 6);
      // 3 Katanas na cintura!
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(-22, -32, 14, 2);
      ctx.fillRect(-21, -28, 14, 2);
      ctx.fillRect(-20, -24, 14, 2);
      // Mapa na mão (segurando errado kk)
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(10, -45, 11, 13);

      // Cabeça + cabelo verde (Marimo!)
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(-8, -68, 16, 17);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(-10, -75, 20, 9);
      ctx.fillStyle = '#111827';
      ctx.fillRect(2, -62, 3, 3);

      ctx.restore();
      this.drawNameTag(ctx, x, y, 'Zoro');
      const zoroLine = this.zoroLostTimer > 0 ? 'EU NÃO TÔ PERDIDO!!' : 'Cadê o navio?!';
      this.drawSpeechBubble(ctx, x, y - 82, zoroLine, '#ecfdf5', '#14532d', '#22c55e');
    }

    drawChopper(ctx, x, y) {
      const hop = Math.abs(Math.sin(this.time * 4.5)) * 3;
      this.drawShadow(ctx, x, y, 12);
      ctx.save();
      ctx.translate(x, y - hop);
      // Corpinho de rena + short vinho
      ctx.fillStyle = '#92400e';
      ctx.fillRect(-7, -24, 14, 22);
      ctx.fillStyle = '#9f1239';
      ctx.fillRect(-7, -14, 14, 8);
      // Cabeça + focinho + chifrinhos
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-8, -38, 16, 14);
      ctx.fillStyle = '#57534e';
      ctx.fillRect(-13, -49, 4, 9);
      ctx.fillRect(9, -49, 4, 9);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-2, -31, 4, 3); // nariz azul!
      // Chapéu rosa com X
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(-11, -43, 22, 6);
      ctx.fillRect(-7, -52, 14, 10);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-2, -49, 4, 4);
      ctx.restore();
      this.drawNameTag(ctx, x, y, 'Chopper');
      this.drawSpeechBubble(ctx, x - 18, y - 62, 'Oi Perséfone!', '#fdf2f8', '#9d174d', '#f472b6');
    }

    drawJinbe(ctx, x, y) {
      this.drawShadow(ctx, x, y, 20);
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(x - 16, y - 54, 32, 50);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x - 16, y - 30, 32, 5);
      ctx.fillStyle = '#0284c7'; // pele azul
      ctx.fillRect(x - 11, y - 73, 22, 18);
      ctx.fillStyle = '#111827';
      ctx.fillRect(x - 12, y - 78, 24, 7);
      this.drawNameTag(ctx, x, y, 'Jinbe');
    }

    drawRobin(ctx, x, y) {
      this.drawShadow(ctx, x, y, 14);
      ctx.fillStyle = '#581c87';
      ctx.fillRect(x - 9, y - 48, 18, 44);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(x - 7, y - 64, 14, 15);
      // Cabelo preto comprido
      ctx.fillStyle = '#111827';
      ctx.fillRect(x - 10, y - 68, 20, 7);
      ctx.fillRect(x - 11, y - 62, 4, 24);
      ctx.fillRect(x + 7, y - 62, 4, 24);
      // Pétalas Hana Hana no Mi
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(x + 12, y - 46 + Math.sin(this.time * 4) * 4, 4, 4);
      this.drawNameTag(ctx, x, y, 'Robin');
      this.drawSpeechBubble(ctx, x, y - 76, 'Que fofos 🌸', '#faf5ff', '#6b21a8', '#c084fc');
    }

    drawFranky(ctx, x, y) {
      const pose = Math.sin(this.time * 5) * 2;
      this.drawShadow(ctx, x, y, 20);
      // Sunguinha + camisa havaiana aberta
      ctx.fillStyle = '#111827';
      ctx.fillRect(x - 12, y - 22, 24, 10);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(x - 10, y - 14, 7, 14);
      ctx.fillRect(x + 3, y - 14, 7, 14);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x - 14, y - 54, 28, 32);
      // Braços robóticos enormes!
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(x - 24, y - 56 + pose, 10, 24);
      ctx.fillRect(x + 14, y - 56 - pose, 10, 24);
      // Cabeça + óculos + topete azul gigante
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(x - 8, y - 70, 16, 15);
      ctx.fillStyle = '#111827';
      ctx.fillRect(x - 7, y - 66, 14, 4);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(x - 10, y - 84, 20, 14);
      this.drawNameTag(ctx, x, y, 'Franky');
      this.drawSpeechBubble(ctx, x, y - 92, 'SUUUUPER! ★', '#ecfeff', '#0e7490', '#22d3ee');
    }

    drawNami(ctx, x, y) {
      this.drawShadow(ctx, x, y, 13);
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(x - 7, y - 24, 14, 24);
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(x - 8, y - 46, 16, 22);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(x - 6, y - 62, 12, 15);
      // Cabelo laranja comprido!
      ctx.fillStyle = '#f97316';
      ctx.fillRect(x - 9, y - 66, 18, 7);
      ctx.fillRect(x - 10, y - 60, 4, 22);
      ctx.fillRect(x + 6, y - 60, 4, 22);
      this.drawNameTag(ctx, x, y, 'Nami');
      this.drawSpeechBubble(ctx, x, y - 74, 'Têm tesouro aí?', '#fff7ed', '#9a3412', '#fb923c');
    }

    drawBrook(ctx, x, y) {
      const dance = Math.abs(Math.sin(this.time * 7)) * 5;
      this.drawShadow(ctx, x, y, 15);
      ctx.save();
      ctx.translate(x, y - dance);
      // Terno preto alto de esqueleto
      ctx.fillStyle = '#111827';
      ctx.fillRect(-8, -58, 16, 56);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-4, -52, 8, 5); // gravata/cachecol
      // Crânio + Afro + Cartola
      ctx.fillStyle = '#f9fafb';
      ctx.fillRect(-6, -73, 12, 14);
      ctx.fillStyle = '#111827';
      ctx.fillRect(-13, -89, 26, 18); // Afro!
      ctx.fillStyle = '#374151';
      ctx.fillRect(-9, -99, 18, 12); // Cartola
      ctx.restore();
      this.drawNameTag(ctx, x, y, 'Brook');
      this.drawSpeechBubble(ctx, x, y - 108, 'YOHOHOHO! 🎸', '#f8fafc', '#18181b', '#a855f7');
    }

    drawSanji(ctx, x, y) {
      this.drawShadow(ctx, x, y, 13);
      ctx.fillStyle = '#111827';
      ctx.fillRect(x - 8, y - 48, 16, 46);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(x - 6, y - 64, 12, 15);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x - 7, y - 68, 14, 7);
      // Olho de coração
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x - 2, y - 60, 4, 4);
      this.drawNameTag(ctx, x, y, 'Sanji');
    }

    drawUsopp(ctx, x, y) {
      this.drawShadow(ctx, x, y, 13);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x - 8, y - 22, 16, 20);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(x - 8, y - 44, 16, 22);
      ctx.fillStyle = '#f5d0c5';
      ctx.fillRect(x - 6, y - 59, 12, 14);
      ctx.fillRect(x - 12, y - 53, 7, 3); // nariz comprido!
      ctx.fillStyle = '#166534';
      ctx.fillRect(x - 7, y - 63, 14, 6);
      this.drawNameTag(ctx, x, y, 'Usopp');
    }

    // 16. PATINETES ELÉTRICOS AZUIS + KOSMO & THEUS
    drawKosmoTheusScene(ctx) {
      // 2 Patinetes elétricos azuis encostados de canto
      for (const [sx, sy] of [[322, 972], [350, 978]]) {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(sx - 12, sy - 2, 24, 5);
        // Rodinhas
        ctx.fillStyle = '#111827';
        ctx.fillRect(sx - 11, sy - 7, 7, 7);
        ctx.fillRect(sx + 5, sy - 7, 7, 7);
        // Base e haste azul elétrica
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(sx - 9, sy - 9, 19, 4);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(sx + 5, sy - 38, 4, 30);
        // Guidão + farol
        ctx.fillStyle = '#0ea5e9';
        ctx.fillRect(sx - 1, sy - 40, 12, 3);
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(sx + 9, sy - 36, 3, 3);
      }

      // Kosmo (x=245, y=975)
      const kx = 245;
      const ky = 975;
      this.drawShadow(ctx, kx, ky, 14);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(kx - 7, ky - 22, 14, 22);
      ctx.fillStyle = '#312e81'; // moletom
      ctx.fillRect(kx - 9, ky - 46, 18, 24);
      ctx.fillStyle = '#d9a07e';
      ctx.fillRect(kx - 6, ky - 61, 12, 14);
      ctx.fillStyle = '#111827';
      ctx.fillRect(kx - 7, ky - 65, 14, 6);
      ctx.fillStyle = 'rgba(255, 240, 247, 0.9)';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Kosmo', kx, ky + 14);

      const kosmoTxt = this.kosmoForgetTimer > 0 ? 'Forget?' : 'Pega não, Theus...';
      const kosmoBg = this.kosmoForgetTimer > 0 ? '#0c4a6e' : '#f8fafc';
      const kosmoFg = this.kosmoForgetTimer > 0 ? '#bae6fd' : '#0f172a';
      this.drawSpeechBubble(ctx, kx - 22, ky - 74, kosmoTxt, kosmoBg, kosmoFg, '#38bdf8');

      // Theus (x=290, y=980)
      const tx = 290;
      const ty = 980;
      this.drawShadow(ctx, tx, ty, 14);
      ctx.fillStyle = '#334155';
      ctx.fillRect(tx - 7, ty - 22, 14, 22);
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(tx - 9, ty - 46, 18, 24);
      ctx.fillStyle = '#f1c27d';
      ctx.fillRect(tx - 6, ty - 61, 12, 14);
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(tx - 7, ty - 65, 14, 6);
      ctx.fillStyle = 'rgba(255, 240, 247, 0.9)';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Theus', tx, ty + 14);
      this.drawSpeechBubble(ctx, tx + 38, ty - 104, 'Pegamo ou não?', '#f8fafc', '#0f172a', '#0284c7');
    }

    // 17. VITIN & SENTINELA RIMANDO
    drawVitinSentinela(ctx) {
      const bobV = Math.sin(this.time * 7) * 2;
      const bobS = Math.cos(this.time * 6) * 1.5;

      // Vitin (um pouco mais alto!) x=505, y=1385
      const vx = 505;
      const vy = 1385;
      this.drawShadow(ctx, vx, vy, 15);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(vx - 7, vy - 26, 14, 26); // pernas mais longas
      ctx.fillStyle = '#7c2d12';
      ctx.fillRect(vx - 9, vy - 56 + bobV * 0.4, 18, 30); // tronco mais alto
      ctx.fillStyle = '#c68642';
      ctx.fillRect(vx - 6, vy - 72 + bobV * 0.4, 12, 15);
      ctx.fillStyle = '#111827';
      ctx.fillRect(vx - 7, vy - 77 + bobV * 0.4, 14, 6);
      // Microfone na mão
      ctx.fillStyle = '#d1d5db';
      ctx.fillRect(vx + 9, vy - 48 + bobV * 0.4, 5, 4);
      ctx.fillStyle = 'rgba(255, 240, 247, 0.9)';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Vitin', vx, vy + 14);
      this.drawSpeechBubble(
        ctx,
        vx - 36,
        vy - 82,
        'Ela não pede pau, ela só pede pica',
        '#18181b',
        '#fef08a',
        '#f59e0b'
      );

      // Sentinela (um pouco mais baixo, de boné e mais sério!) x=585, y=1388
      const sx = 585;
      const sy = 1388;
      this.drawShadow(ctx, sx, sy, 14);
      ctx.fillStyle = '#111827';
      ctx.fillRect(sx - 7, sy - 20, 14, 20);
      ctx.fillStyle = '#334155';
      ctx.fillRect(sx - 9, sy - 44 + bobS * 0.3, 18, 24);
      ctx.fillStyle = '#d9a07e';
      ctx.fillRect(sx - 6, sy - 58 + bobS * 0.3, 12, 14);
      // Expressão séria (sobrancelha fechada + boca reta)
      ctx.fillStyle = '#111827';
      ctx.fillRect(sx - 5, sy - 53 + bobS * 0.3, 4, 2);
      ctx.fillRect(sx + 1, sy - 53 + bobS * 0.3, 4, 2);
      ctx.fillRect(sx - 3, sy - 47 + bobS * 0.3, 6, 2);
      // Boné!
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(sx - 8, sy - 63 + bobS * 0.3, 16, 6);
      ctx.fillRect(sx - 13, sy - 60 + bobS * 0.3, 10, 3);
      // Microfone
      ctx.fillStyle = '#d1d5db';
      ctx.fillRect(sx - 14, sy - 38 + bobS * 0.3, 5, 4);
      ctx.fillStyle = 'rgba(255, 240, 247, 0.9)';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Sentinela', sx, sy + 14);
      this.drawSpeechBubble(
        ctx,
        sx + 56,
        sy - 118,
        'Faz mais ideologia, Vitin',
        '#18181b',
        '#e2e8f0',
        '#94a3b8'
      );
    }

    drawSakuraTree(ctx, x, y) {
      // Tronco
      ctx.fillStyle = '#3b1f2b';
      ctx.fillRect(x - 10, y - 82, 20, 82);
      ctx.fillRect(x - 24, y - 86, 18, 10);
      ctx.fillRect(x + 6, y - 90, 20, 10);

      // Copa de cerejeira cheia de flores
      const blobs = [
        [0, -108, 44, '#f472b6'],
        [-34, -92, 30, '#f9a8d4'],
        [34, -94, 30, '#f9a8d4'],
        [-14, -126, 28, '#fbcfe8'],
        [20, -122, 26, '#fbcfe8']
      ];
      for (const [ox, oy, r, col] of blobs) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawLampPost(ctx, x, y) {
      ctx.fillStyle = '#111827';
      ctx.fillRect(x - 3, y - 86, 6, 86);
      ctx.fillRect(x - 9, y - 90, 18, 5);
      // Luz quente
      ctx.fillStyle = 'rgba(253, 224, 71, 0.14)';
      ctx.beginPath();
      ctx.arc(x, y - 94, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(x - 5, y - 100, 10, 10);
    }

    /* =======================================================
       CAMADA FRONTAL: PÉTALAS, BOLHAS E PARTÍCULAS
       ======================================================= */
    drawForegroundEffects(ctx) {
      // Bolhas iridescentes no cantinho dos filhos
      for (const b of this.bubbles) {
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.78)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.fillRect(b.x - b.r * 0.4, b.y - b.r * 0.4, 3, 3);
      }

      // Pétalas de cerejeira voando
      for (const p of this.petals) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(this.time + p.phase);
        ctx.fillStyle = 'rgba(249, 168, 212, 0.85)';
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.65);
        ctx.restore();
      }

      // Partículas de clique
      for (const s of this.sparkles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        if (s.shape === 'heart') {
          ctx.font = 'bold 14px sans-serif';
          ctx.fillText('♥', s.x, s.y);
        } else if (s.shape === 'note') {
          ctx.font = 'bold 14px sans-serif';
          ctx.fillText('♪', s.x, s.y);
        } else if (s.shape === 'star') {
          ctx.font = 'bold 14px sans-serif';
          ctx.fillText('★', s.x, s.y);
        } else {
          ctx.fillRect(s.x, s.y, s.size, s.size);
        }
        ctx.restore();
      }
    }

    /* =======================================================
       BRACKETS ESTILO FLOOR 796 AO PASSAR O MOUSE / MODO CAÇA
       ======================================================= */
    drawHotspotOverlays(ctx) {
      if (this.huntMode) {
        for (const h of HOTSPOTS) {
          if (!h.hunt) continue;
          const pos = h.id === 'chase' ? this.getChasePos(this.chaseAngle) : h;
          const found = this.discovered.has(h.id);
          ctx.save();
          ctx.strokeStyle = found ? 'rgba(74, 222, 128, 0.7)' : 'rgba(250, 204, 21, 0.8)';
          ctx.lineWidth = 3;
          ctx.setLineDash(found ? [] : [8, 6]);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y - 25, h.radius * 0.55, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      if (this.hoveredHotspot) {
        const h = this.hoveredHotspot;
        const hx = h.curX || h.x;
        const hy = h.curY || h.y;
        const r = Math.min(72, h.radius * 0.65);

        ctx.save();
        ctx.strokeStyle = '#f9a8d4';
        ctx.lineWidth = 3;
        // Cantos estilo mira pixel-art
        const len = 14;
        const corners = [
          [hx - r, hy - r - 24, 1, 1],
          [hx + r, hy - r - 24, -1, 1],
          [hx - r, hy + r - 24, 1, -1],
          [hx + r, hy + r - 24, -1, -1]
        ];
        for (const [cx, cy, dx, dy] of corners) {
          ctx.beginPath();
          ctx.moveTo(cx, cy + dy * len);
          ctx.lineTo(cx, cy);
          ctx.lineTo(cx + dx * len, cy);
          ctx.stroke();
        }
        this.drawSpeechBubble(ctx, hx, hy - r - 32, h.title, '#14091a', '#fbcfe8', '#f472b6');
        ctx.restore();
      }
    }

    renderMinimap() {
      if (!this.mctx) return;
      const m = this.mctx;
      const mw = this.mini.width;
      const mh = this.mini.height;
      const sx = mw / WORLD_W;
      const sy = mh / WORLD_H;

      m.fillStyle = '#140819';
      m.fillRect(0, 0, mw, mh);

      // Pista central no minimapa
      m.strokeStyle = 'rgba(247, 168, 196, 0.35)';
      m.lineWidth = 2;
      m.beginPath();
      m.ellipse(1200 * sx, 875 * sy, 500 * sx, 230 * sy, 0, 0, Math.PI * 2);
      m.stroke();

      // Pontinhos de zonas
      for (const h of HOTSPOTS) {
        m.fillStyle = h.hunt && this.discovered.has(h.id) ? '#4ade80' : '#f472b6';
        m.fillRect(h.x * sx - 2, h.y * sy - 2, 4, 4);
      }

      // Bolinhas da corrida em tempo real!
      const smb = this.getChasePos(this.chaseAngle);
      const ghost = this.getChasePos(this.chaseAngle - 0.36);
      const naty = this.getNathaliPos();
      m.fillStyle = '#facc15';
      m.fillRect(smb.x * sx - 2.5, smb.y * sy - 2.5, 5, 5);
      m.fillStyle = '#ffffff';
      m.fillRect(ghost.x * sx - 2.5, ghost.y * sy - 2.5, 5, 5);
      m.fillStyle = '#fb7185';
      m.fillRect(naty.x * sx - 2.5, naty.y * sy - 2.5, 5, 5);

      // Retângulo do Viewport atual
      const vw = (this.viewW / this.cam.zoom) * sx;
      const vh = (this.viewH / this.cam.zoom) * sy;
      const vx = this.cam.x * sx - vw / 2;
      const vy = this.cam.y * sy - vh / 2;
      m.strokeStyle = '#fef08a';
      m.lineWidth = 1.5;
      m.strokeRect(vx, vy, vw, vh);
    }
  }

  window.NathaliPlazaSim = {
    PlazaSimulation,
    HOTSPOTS
  };
})();
