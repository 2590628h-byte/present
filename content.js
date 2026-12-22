(() => {
  'use strict';

    console.log('トマト拡張機能が起動しました！');

  const TOMATO_ID = 'copilot-tomato-character';
  const IMAGE_PATH = 'images/tomato.png';
  const HEART_CLASS = 'copilot-tomato-heart';
  const HEART_COLORS = ['#ff4d6d', '#ff758f', '#ff85a1', '#e63946', '#ff5d8f'];
  const HEART_MIN_COUNT = 3;
  const HEART_MAX_COUNT = 5;
  const MAX_ACTIVE_HEARTS = 20;
  const PET_REACTION_INTERVAL_MS = 700;
  const JUICE_MENU_ID = 'copilot-tomato-context-menu';
  const JUICE_CUP_CLASS = 'copilot-tomato-juice-cup';
  const JUICE_MENU_GAP = 6;
  const JUICE_VIEWPORT_MARGIN = 6;
  const JUICE_DRINK_START_MS = 650;
  const JUICE_DRINK_END_MS = 2150;
  const JUICE_TOTAL_MS = 2600;
  const SPEECH_BUBBLE_ID = 'copilot-tomato-speech-bubble';
  const SLEEP_OVERLAY_ID = 'copilot-tomato-sleep-overlay';
  const SLEEP_CLASS = 'is-sleeping';
  const SPEECH_GAP = 10;
  const SPEECH_VIEWPORT_MARGIN = 8;
  const SPEECH_NORMAL_DURATION_MS = 3200;
  const SPEECH_SPECIAL_DURATION_MS = 3800;
  const SPEECH_MID_STREAM_MIN_CHARS = 24;
  const SPECIAL_DURATION_MS = 1350;
  const STARTUP_IGNORE_MS = 1200;
  const STREAM_END_WAIT_MS = 950;
  const USER_SUBMIT_GUARD_MS = 12000;
  const TALK_CLASS_PREFIX = 'is-talk-';
  const STREAM_MOVES = ['nod', 'sway', 'hop', 'tilt'];
  const STREAM_CLASSES = STREAM_MOVES.map((name) => `${TALK_CLASS_PREFIX}${name}`);
  const STREAM_DURATIONS_MS = {
    nod: 700,
    sway: 980,
    hop: 740,
    tilt: 940
  };
  const REACT_CLASS_PREFIX = 'is-react-';
  const REACT_MOVES = ['surprise', 'nod', 'tilt', 'bounce', 'deep-nod', 'special'];
  const REACT_CLASSES = REACT_MOVES.map((name) => `${REACT_CLASS_PREFIX}${name}`);
  const REACT_DURATIONS_MS = {
    surprise: 900,
    nod: 1000,
    tilt: 1450,
    bounce: 1200,
    'deep-nod': 1600,
    special: SPECIAL_DURATION_MS
  };
  const TALK_CLASSES = [...STREAM_CLASSES, ...REACT_CLASSES];
  const SPEECH_REACTIONS = [
    {
      text: 'すごい！',
      move: 'surprise',
      patterns: [
        { regex: /すごい|スゴイ|素晴らし|すばらし|最高|圧倒的|見事|完璧|驚|びっくり|感動|画期的/g, weight: 3 },
        { regex: /\b(amazing|awesome|incredible|impressive|wonderful|fantastic|wow|surprising)\b/gi, weight: 3 }
      ]
    },
    {
      text: 'へえー！',
      move: 'surprise',
      patterns: [
        { regex: /意外|実は|じつは|珍しい|めずらし|発見|歴史|由来|世界初|知られて|特徴的|豆知識/g, weight: 3 },
        { regex: /\b(surprisingly|actually|rare|origin|history|did you know|unexpected)\b/gi, weight: 3 }
      ]
    },
    {
      text: 'むずかしいな',
      move: 'tilt',
      patterns: [
        { regex: /難し|むずかし|複雑|注意が必要|課題|エラー|問題|不具合|慎重|限定的|専門|計算|例外|制限/g, weight: 3 },
        { regex: /\b(difficult|hard|complex|tricky|challenging|error|issue|careful|exception|limit)\b/gi, weight: 3 }
      ]
    },
    {
      text: 'おもしろい！',
      move: 'bounce',
      patterns: [
        { regex: /面白|おもしろ|楽し|たのし|ユニーク|笑|ユーモア|クイズ|ゲーム|雑学|工夫|アイデア|冒険|ワクワク/g, weight: 3 },
        { regex: /\b(interesting|fun|funny|cool|creative|idea|trivia|joke|exciting)\b/gi, weight: 3 }
      ]
    },
    {
      text: 'なるほど',
      move: 'deep-nod',
      patterns: [
        { regex: /つまり|要するに|理由|原因|仕組み|手順|ステップ|方法|ポイント|結論|まとめ|納得/g, weight: 2 },
        { regex: /\b(because|therefore|how it works|step|reason|summary|conclusion|makes sense)\b/gi, weight: 2 }
      ]
    },
    {
      text: 'たしかに！',
      move: 'deep-nod',
      patterns: [
        { regex: /確かに|たしかに|大切|重要|メリット|おすすめ|良い|よい|効果的|その通り|有効|必要/g, weight: 2 },
        { regex: /\b(indeed|important|recommend|benefit|exactly|good point|effective)\b/gi, weight: 2 }
      ]
    },
    {
      text: 'そうなんだ！',
      move: 'nod',
      patterns: [
        { regex: /とは|意味|呼ばれ|紹介|説明|基本|種類|分類|違い|特徴|例えば|たとえば|です。/g, weight: 1 },
        { regex: /\b(means|called|example|difference|feature|type|overview)\b/gi, weight: 1 }
      ]
    },
    {
      text: 'ふむふむ',
      move: 'nod',
      patterns: [
        { regex: /比較|一方|場合|条件|選択肢|検討|整理|確認|情報|詳細|参考|構成/g, weight: 1 },
        { regex: /\b(compare|option|consider|detail|however|depends|note)\b/gi, weight: 1 }
      ]
    }
  ];
  const AI_MESSAGE_SELECTORS = [
    '[data-content="ai-message"]',
    '[data-testid="ai-message"]',
    '[data-testid*="ai-message"]',
    '[data-testid*="assistant"]',
    '[data-testid*="bot-response"]',
    '[data-testid*="copilot-message"]',
    '[data-author="bot"]',
    '[data-message-author="assistant"]',
    '[data-message-author-role="assistant"]',
    '.ai-message',
    'article[aria-label*="Copilot"]',
    '[role="article"][aria-label*="Copilot"]',
    '[role="region"][aria-label*="Copilot"]'
  ].join(', ');
  const USER_MESSAGE_SELECTOR = [
    '[data-content="user-message"]',
    '[data-testid*="user-message"]',
    '[data-testid*="userMessage"]',
    '[data-author="user"]',
    '[data-message-author="user"]',
    '[data-message-author-role="user"]',
    '.user-message',
    '[aria-label*="あなたのメッセージ"]',
    '[aria-label*="You said"]',
    '[aria-label*="Your message"]'
  ].join(', ');
  const EXTENSION_ELEMENT_SELECTOR =
    `#${TOMATO_ID}, #${JUICE_MENU_ID}, #${SPEECH_BUBBLE_ID}, #${SLEEP_OVERLAY_ID}, .${HEART_CLASS}, .${JUICE_CUP_CLASS}`;
  const IGNORED_AREA_SELECTOR = [
    EXTENSION_ELEMENT_SELECTOR,
    'textarea',
    'input',
    'select',
    'button',
    'script',
    'style',
    'noscript',
    'svg',
    '[contenteditable="true"]',
    '[role="textbox"]',
    '[role="combobox"]',
    '[role="navigation"]',
    '[role="complementary"]',
    '[role="banner"]',
    '[role="contentinfo"]',
    '[role="menu"]',
    '[role="menubar"]',
    '[role="listbox"]',
    '[role="toolbar"]',
    '[role="tooltip"]',
    '[role="dialog"]',
    'nav',
    'aside',
    'header',
    'footer'
  ].join(', ');
  const SVG_NS = 'http://www.w3.org/2000/svg';

  let activeHeartCount = 0;
  const activeHeartCleanupFns = new Set();
  let cleanupConversationObserver = null;
  let isSleeping = false;
  let sleepOverlay = null;
  let sleepSyncRafId = null;
  let activeSleepTomato = null;
  let lastSleepRectKey = '';
  let stopConversationReactionsForSleep = null;
  let finishJuiceForSleep = null;

  // 重複読み込みを防ぐ
  if (window.__copilotTomatoInitialized) {
    return;
  }
  window.__copilotTomatoInitialized = true;

  /**
   * 画面内に収まるように座標を制限する
   */
  function clampPosition(left, top, element) {
    const maxLeft = Math.max(0, window.innerWidth - element.offsetWidth);
    const maxTop = Math.max(0, window.innerHeight - element.offsetHeight);

    return {
      left: Math.min(Math.max(0, left), maxLeft),
      top: Math.min(Math.max(0, top), maxTop)
    };
  }

  /**
   * 要素をマウス（ポインター）でドラッグ移動できるようにする
   */
  function makeDraggable(element) {
    let isDragging = false;
    let activePointerId = null;
    let offsetX = 0;
    let offsetY = 0;

    function stopDragging() {
      if (!isDragging) {
        return;
      }

      isDragging = false;
      element.classList.remove('is-dragging');

      if (activePointerId !== null) {
        try {
          if (element.hasPointerCapture(activePointerId)) {
            element.releasePointerCapture(activePointerId);
          }
        } catch {
          // 既にキャプチャが解放されている場合は無視する
        }
        activePointerId = null;
      }
    }

    element.addEventListener('pointerdown', (event) => {
      // 左クリック（またはタップ）のみ反応させる
      if (event.button !== 0) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const rect = element.getBoundingClientRect();
      offsetX = event.clientX - rect.left;
      offsetY = event.clientY - rect.top;

      // 初回ドラッグ時に right/bottom 指定から left/top 指定へ切り替える
      element.style.left = `${rect.left}px`;
      element.style.top = `${rect.top}px`;
      element.style.right = 'auto';
      element.style.bottom = 'auto';

      isDragging = true;
      activePointerId = event.pointerId;
      element.classList.add('is-dragging');

      try {
        element.setPointerCapture(event.pointerId);
      } catch {
        // ポインターキャプチャ未対応環境でも続行する
      }
    });

    element.addEventListener('pointermove', (event) => {
      if (!isDragging || event.pointerId !== activePointerId) {
        return;
      }

      const next = clampPosition(
        event.clientX - offsetX,
        event.clientY - offsetY,
        element
      );

      element.style.left = `${next.left}px`;
      element.style.top = `${next.top}px`;
    });

    element.addEventListener('pointerup', stopDragging);
    element.addEventListener('pointercancel', stopDragging);
    element.addEventListener('lostpointercapture', stopDragging);

    // ウィンドウサイズ変更時、ドラッグ後のトマトが画面外にはみ出さないようにする
    window.addEventListener('resize', () => {
      if (!element.style.left || !element.style.top) {
        return;
      }

      const rect = element.getBoundingClientRect();
      const next = clampPosition(rect.left, rect.top, element);
      element.style.left = `${next.left}px`;
      element.style.top = `${next.top}px`;
    });
  }

  /**
   * 最小値〜最大値の範囲でランダムな数値を返す
   */
  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  /**
   * 最小値〜最大値の範囲でランダムな整数を返す
   */
  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * ハートのSVG要素を作成する（innerHTMLを使わず安全に生成）
   */
  function createHeartElement(size, color) {
    const heart = document.createElement('span');
    heart.className = HEART_CLASS;
    heart.setAttribute('aria-hidden', 'true');
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.color = color;

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('focusable', 'false');

    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute(
      'd',
      'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
    );
    path.setAttribute('fill', 'currentColor');

    svg.appendChild(path);
    heart.appendChild(svg);
    return heart;
  }

  /**
   * 会話リアクション用のクラスをすべて外す
   */
  function clearReactionClasses(element) {
    TALK_CLASSES.forEach((className) => {
      element.classList.remove(className);
    });
  }

  /**
   * 画面上に残っているハートをすべて消す
   */
  function removeAllHearts() {
    Array.from(activeHeartCleanupFns).forEach((cleanup) => cleanup());
    document.querySelectorAll(`.${HEART_CLASS}`).forEach((el) => el.remove());
    activeHeartCount = 0;
  }

  /**
   * 睡眠中の閉じ目＆Zzzオーバーレイ要素を作成する
   * （元画像 images/tomato.png の 500x500 座標に合わせて目を閉じる）
   */
  function createSleepOverlayElement() {
    const overlay = document.createElement('div');
    overlay.id = SLEEP_OVERLAY_ID;
    overlay.setAttribute('aria-hidden', 'true');

    const svg = createSvgElement('svg', {
      viewBox: '0 0 500 500',
      class: 'copilot-tomato-sleep-eyes',
      focusable: 'false',
      'aria-hidden': 'true'
    });

    // 元の丸い黒目を本体色（#df473f）で自然に覆い、閉じた目のカーブを描く
    svg.appendChild(
      createSvgElement('ellipse', {
        cx: 210,
        cy: 224.5,
        rx: 16,
        ry: 16,
        fill: '#df473f'
      })
    );
    svg.appendChild(
      createSvgElement('ellipse', {
        cx: 307,
        cy: 224.5,
        rx: 16,
        ry: 16,
        fill: '#df473f'
      })
    );
    svg.appendChild(
      createSvgElement('path', {
        d: 'M192 222 Q210 238 228 222',
        fill: 'none',
        stroke: '#42210b',
        'stroke-width': 11,
        'stroke-linecap': 'round'
      })
    );
    svg.appendChild(
      createSvgElement('path', {
        d: 'M289 222 Q307 238 325 222',
        fill: 'none',
        stroke: '#42210b',
        'stroke-width': 11,
        'stroke-linecap': 'round'
      })
    );
    overlay.appendChild(svg);

    const zzz = document.createElement('div');
    zzz.className = 'copilot-tomato-zzz';
    ['z', 'z', 'Z'].forEach((char, index) => {
      const span = document.createElement('span');
      span.className = `copilot-tomato-z copilot-tomato-z-${index + 1}`;
      span.textContent = char;
      zzz.appendChild(span);
    });
    overlay.appendChild(zzz);

    return overlay;
  }

  function stopSleepOverlaySync() {
    if (sleepSyncRafId !== null) {
      window.cancelAnimationFrame(sleepSyncRafId);
      sleepSyncRafId = null;
    }
    lastSleepRectKey = '';
  }

  function syncSleepOverlayPosition() {
    if (!isSleeping || !sleepOverlay || !activeSleepTomato || !activeSleepTomato.isConnected) {
      stopSleepOverlaySync();
      return;
    }

    const rect = activeSleepTomato.getBoundingClientRect();
    const key = `${rect.left.toFixed(1)},${rect.top.toFixed(1)},${rect.width.toFixed(1)},${rect.height.toFixed(1)}`;
    if (key !== lastSleepRectKey) {
      lastSleepRectKey = key;
      sleepOverlay.style.left = `${rect.left}px`;
      sleepOverlay.style.top = `${rect.top}px`;
      sleepOverlay.style.width = `${rect.width}px`;
      sleepOverlay.style.height = `${rect.height}px`;
    }

    sleepSyncRafId = window.requestAnimationFrame(syncSleepOverlayPosition);
  }

  function showSleepOverlay(tomato) {
    if (!document.body || !tomato || !tomato.isConnected) {
      return;
    }

    if (!sleepOverlay || !sleepOverlay.isConnected) {
      const existing = document.getElementById(SLEEP_OVERLAY_ID);
      if (existing) {
        existing.remove();
      }
      sleepOverlay = createSleepOverlayElement();
      document.body.appendChild(sleepOverlay);
    }

    activeSleepTomato = tomato;
    lastSleepRectKey = '';
    stopSleepOverlaySync();
    syncSleepOverlayPosition();
  }

  function hideSleepOverlay() {
    stopSleepOverlaySync();
    activeSleepTomato = null;
    if (sleepOverlay) {
      sleepOverlay.remove();
      sleepOverlay = null;
    }
    const existing = document.getElementById(SLEEP_OVERLAY_ID);
    if (existing) {
      existing.remove();
    }
  }

  /**
   * トマトの睡眠状態を一元管理して切り替える
   */
  function setSleeping(tomato, nextSleeping) {
    const shouldSleep = Boolean(nextSleeping);
    isSleeping = shouldSleep;

    if (!tomato) {
      if (!shouldSleep) {
        hideSleepOverlay();
      }
      return;
    }

    if (shouldSleep) {
      tomato.classList.add(SLEEP_CLASS);
      tomato.classList.remove('is-petted');
      clearReactionClasses(tomato);
      if (typeof finishJuiceForSleep === 'function') {
        finishJuiceForSleep();
      }
      if (typeof stopConversationReactionsForSleep === 'function') {
        stopConversationReactionsForSleep();
      }
      removeAllHearts();
      showSleepOverlay(tomato);
      console.log('トマト: ねるモード開始');
    } else {
      tomato.classList.remove(SLEEP_CLASS);
      hideSleepOverlay();
      console.log('トマト: 起きました');
    }
  }

  /**
   * トマトを弾ませるアニメーションを再生する
   */
  function playBounce(element) {
    if (isSleeping) {
      return;
    }
    clearReactionClasses(element);
    element.classList.remove('is-petted');
    // クラスを付け直したときにアニメーションを最初から再生する
    void element.offsetWidth;
    element.classList.add('is-petted');
  }

  /**
   * トマトの周囲にハートをランダムに3〜5個出す
   */
  function spawnHearts(element) {
    if (isSleeping || !document.body || !element.isConnected) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const count = randomInt(HEART_MIN_COUNT, HEART_MAX_COUNT);

    for (let i = 0; i < count; i++) {
      // ハートが大量に増えすぎないように上限で止める
      if (activeHeartCount >= MAX_ACTIVE_HEARTS) {
        break;
      }

      const size = randomBetween(14, 22);
      const color = HEART_COLORS[randomInt(0, HEART_COLORS.length - 1)];
      const heart = createHeartElement(size, color);

      // トマトの周囲（左右と上側付近）にランダム配置
      const startX = randomBetween(
        rect.left + rect.width * 0.05,
        rect.right - rect.width * 0.05
      );
      const startY = randomBetween(
        rect.top - 4,
        rect.top + rect.height * 0.55
      );
      const driftX = randomBetween(-26, 26);
      const durationMs = randomInt(1100, 1550);
      const delayMs = randomInt(0, 180);

      heart.style.left = `${startX}px`;
      heart.style.top = `${startY}px`;
      heart.style.setProperty('--drift-x', `${driftX}px`);
      heart.style.animationDuration = `${durationMs}ms`;
      heart.style.animationDelay = `${delayMs}ms`;

      activeHeartCount += 1;

      let removed = false;
      let fallbackTimerId = null;
      const removeHeart = () => {
        if (removed) {
          return;
        }
        removed = true;
        activeHeartCleanupFns.delete(removeHeart);
        if (fallbackTimerId !== null) {
          window.clearTimeout(fallbackTimerId);
          fallbackTimerId = null;
        }
        heart.remove();
        activeHeartCount = Math.max(0, activeHeartCount - 1);
      };
      activeHeartCleanupFns.add(removeHeart);

      heart.addEventListener('animationend', removeHeart, { once: true });
      // animationendが発火しない環境向けの保険
      fallbackTimerId = window.setTimeout(removeHeart, durationMs + delayMs + 250);

      document.body.appendChild(heart);
    }
  }

  /**
   * トマトをなでたときに弾ませてハートを出す
   */
  function setupPetting(element) {
    let lastReactionTime = 0;

    function stopPetting() {
      element.classList.remove('is-petted');
    }

    element.addEventListener('animationend', (event) => {
      if (event.animationName === 'copilot-tomato-bounce') {
        element.classList.remove('is-petted');
      }
    });

    // ドラッグ開始前に弾み・リアクションアニメーションを止め、座標ずれを防ぐ
    element.addEventListener('pointerdown', () => {
      stopPetting();
      clearReactionClasses(element);
    });

    element.addEventListener('pointermove', (event) => {
      // 睡眠中・ドラッグ中・ボタン押下中・ジュース飲用中はなでる判定にしない
      if (
        isSleeping ||
        !element.isConnected ||
        element.classList.contains('is-dragging') ||
        element.classList.contains('is-drinking') ||
        event.buttons !== 0
      ) {
        stopPetting();
        return;
      }

      const now = Date.now();
      if (now - lastReactionTime < PET_REACTION_INTERVAL_MS) {
        return;
      }

      lastReactionTime = now;
      playBounce(element);
      spawnHearts(element);
    });

    element.addEventListener('pointerleave', stopPetting);
    element.addEventListener('pointercancel', stopPetting);
  }

  /**
   * SVG要素を名前空間付きで簡単に作成する
   */
  function createSvgElement(tagName, attributes) {
    const el = document.createElementNS(SVG_NS, tagName);
    Object.entries(attributes).forEach(([key, value]) => {
      el.setAttribute(key, String(value));
    });
    return el;
  }

  /**
   * 2Dイラスト風のトマトジュースカップ（ストロー付き・蓋なし）SVGを作成する
   */
  function createJuiceCupSvg(clipId, showLiquidAnimation) {
    const svg = createSvgElement('svg', {
      viewBox: '0 0 48 64',
      focusable: 'false',
      'aria-hidden': 'true'
    });

    const cupBodyPath =
      'M11 22 L37 22 L33 56 Q32.5 59 29.5 59 L18.5 59 Q15.5 59 15 56 Z';
    const cupSideBottomPath =
      'M11 22 L15 56 Q15.5 59 18.5 59 L29.5 59 Q32.5 59 33 56 L37 22';
    const cupBackRimPath = 'M11 22 A13 2.8 0 0 1 37 22';
    const cupFrontRimPath = 'M11 22 A13 2.8 0 0 0 37 22';
    const cupFrontAreaPath =
      'M11 22 A13 2.8 0 0 0 37 22 L33 56 Q32.5 59 29.5 59 L18.5 59 Q15.5 59 15 56 Z';
    const frontClipId = `${clipId}-front`;

    // カップの内側だけにジュース・透け表現を収めるクリップ領域
    const defs = createSvgElement('defs', {});
    const clipPath = createSvgElement('clipPath', { id: clipId });
    clipPath.appendChild(createSvgElement('path', { d: cupBodyPath }));
    defs.appendChild(clipPath);

    const frontClipPath = createSvgElement('clipPath', { id: frontClipId });
    frontClipPath.appendChild(createSvgElement('path', { d: cupFrontAreaPath }));
    defs.appendChild(frontClipPath);
    svg.appendChild(defs);

    // カップ本体（背面の半透明ミルク色の下地）
    svg.appendChild(
      createSvgElement('path', {
        d: cupBodyPath,
        fill: '#fffaf5'
      })
    );

    // 開いたカップ上部の内側（奥側の影）
    svg.appendChild(
      createSvgElement('ellipse', {
        cx: 24,
        cy: 22,
        rx: 13,
        ry: 2.8,
        fill: '#f0e4d8'
      })
    );

    // 開いたカップ上部の奥側のフチ線
    svg.appendChild(
      createSvgElement('path', {
        d: cupBackRimPath,
        fill: 'none',
        stroke: '#5c2c2c',
        'stroke-width': 2.2,
        'stroke-linejoin': 'round'
      })
    );

    // 曲がるしましまストロー（カップの中から外へ伸びる）
    const strawPath = 'M23 56 L26 12 Q27 8 31 8 L40 9';
    svg.appendChild(
      createSvgElement('path', {
        d: strawPath,
        fill: 'none',
        stroke: '#5c2c2c',
        'stroke-width': 6.6,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      })
    );
    svg.appendChild(
      createSvgElement('path', {
        d: strawPath,
        fill: 'none',
        stroke: '#fff8f0',
        'stroke-width': 3.8,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      })
    );
    svg.appendChild(
      createSvgElement('path', {
        d: strawPath,
        fill: 'none',
        stroke: '#ff6b6b',
        'stroke-width': 3.8,
        'stroke-dasharray': '3.5 4.5',
        'stroke-linecap': 'butt'
      })
    );

    // カップ手前の壁をうっすら重ねて、内側のストローを透けて見せる
    svg.appendChild(
      createSvgElement('path', {
        d: cupFrontAreaPath,
        fill: '#fffaf5',
        opacity: 0.34,
        'clip-path': `url(#${frontClipId})`
      })
    );

    // カップの中の赤いトマトジュース（不透明で、中のストローを隠す）
    const liquidGroup = createSvgElement('g', {
      'clip-path': `url(#${clipId})`
    });
    const liquidInner = createSvgElement('g', {
      class: showLiquidAnimation
        ? 'copilot-tomato-juice-liquid is-draining'
        : 'copilot-tomato-juice-liquid'
    });
    liquidInner.appendChild(
      createSvgElement('rect', {
        x: 10,
        y: 29,
        width: 28,
        height: 33,
        fill: '#e63946'
      })
    );
    liquidInner.appendChild(
      createSvgElement('ellipse', {
        cx: 24,
        cy: 29,
        rx: 13.5,
        ry: 2.8,
        fill: '#ff5a67'
      })
    );
    liquidInner.appendChild(
      createSvgElement('ellipse', {
        cx: 20,
        cy: 29,
        rx: 4.5,
        ry: 1,
        fill: '#ff9aa2',
        opacity: 0.75
      })
    );
    liquidGroup.appendChild(liquidInner);
    svg.appendChild(liquidGroup);

    // カップのツヤ（光の反射）
    svg.appendChild(
      createSvgElement('path', {
        d: 'M16.5 27 L18.2 52',
        fill: 'none',
        stroke: '#ffffff',
        'stroke-width': 2.3,
        'stroke-linecap': 'round',
        opacity: 0.58
      })
    );

    // カップの側面・底のフチ線（上部は開いたままにする）
    svg.appendChild(
      createSvgElement('path', {
        d: cupSideBottomPath,
        fill: 'none',
        stroke: '#5c2c2c',
        'stroke-width': 2.4,
        'stroke-linejoin': 'round'
      })
    );

    // 開いたカップ上部の手前側のフチ
    svg.appendChild(
      createSvgElement('path', {
        d: cupFrontRimPath,
        fill: 'none',
        stroke: '#5c2c2c',
        'stroke-width': 2.2,
        'stroke-linecap': 'round'
      })
    );

    return svg;
  }

  /**
   * 右クリックメニューをトマトの近く（画面内に収まる位置）へ配置する
   */
  function positionJuiceMenu(tomato, menu) {
    if (!tomato.isConnected || !menu.isConnected) {
      return;
    }

    // アニメーションによる一時的なずれを避けるため offset* を使用する
    const tomatoLeft = tomato.offsetLeft;
    const tomatoTop = tomato.offsetTop;
    const tomatoWidth = tomato.offsetWidth;
    const tomatoHeight = tomato.offsetHeight;
    const menuWidth = menu.offsetWidth || 120;
    const menuHeight = menu.offsetHeight || 38;

    let left = tomatoLeft + (tomatoWidth - menuWidth) / 2;
    let top;

    const spaceBelow = window.innerHeight - (tomatoTop + tomatoHeight);
    if (spaceBelow >= menuHeight + JUICE_MENU_GAP + JUICE_VIEWPORT_MARGIN) {
      top = tomatoTop + tomatoHeight + JUICE_MENU_GAP;
    } else {
      top = tomatoTop - menuHeight - JUICE_MENU_GAP;
    }

    const maxLeft = Math.max(
      JUICE_VIEWPORT_MARGIN,
      window.innerWidth - menuWidth - JUICE_VIEWPORT_MARGIN
    );
    const maxTop = Math.max(
      JUICE_VIEWPORT_MARGIN,
      window.innerHeight - menuHeight - JUICE_VIEWPORT_MARGIN
    );

    left = Math.min(Math.max(JUICE_VIEWPORT_MARGIN, left), maxLeft);
    top = Math.min(Math.max(JUICE_VIEWPORT_MARGIN, top), maxTop);

    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
  }

  /**
   * トマト右クリック時の専用メニューとジュースアニメーションを設定する
   */
  function setupJuice(tomato) {
    const existingMenu = document.getElementById(JUICE_MENU_ID);
    if (existingMenu) {
      existingMenu.remove();
    }

    let isDrinking = false;
    let activeCup = null;
    let activeMenu = null;
    let activeMenuItem = null;
    let cupSequenceId = 0;
    let drinkTimerIds = [];

    function clearDrinkTimers() {
      drinkTimerIds.forEach((timerId) => window.clearTimeout(timerId));
      drinkTimerIds = [];
    }

    function handleOutsidePointerDown(event) {
      if (activeMenu && !activeMenu.contains(event.target)) {
        closeMenu();
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeMenu();
      }
    }

    function closeMenu() {
      if (!activeMenu) {
        return;
      }

      activeMenu.remove();
      activeMenu = null;
      activeMenuItem = null;

      document.removeEventListener('pointerdown', handleOutsidePointerDown, true);
      document.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', closeMenu);
      window.removeEventListener('blur', closeMenu);
    }

    function finishDrinking(shouldCelebrate) {
      clearDrinkTimers();

      if (activeCup) {
        activeCup.remove();
        activeCup = null;
      }

      tomato.classList.remove('is-drinking');
      isDrinking = false;

      if (activeMenuItem) {
        activeMenuItem.disabled = false;
      }

      if (shouldCelebrate && !isSleeping && tomato.isConnected) {
        playBounce(tomato);
        spawnHearts(tomato);
      }
    }

    finishJuiceForSleep = () => {
      if (isDrinking) {
        finishDrinking(false);
      }
    };

    function startDrinking(originRect) {
      if (isSleeping || isDrinking || !document.body || !tomato.isConnected) {
        return;
      }

      isDrinking = true;
      clearReactionClasses(tomato);
      tomato.classList.remove('is-petted');

      const cupWidth = 48;
      const cupHeight = 64;
      const tomatoLeft = tomato.offsetLeft;
      const tomatoTop = tomato.offsetTop;
      const tomatoWidth = tomato.offsetWidth;
      const tomatoHeight = tomato.offsetHeight;
      const centerX = tomatoLeft + tomatoWidth / 2;
      const mouthY = tomatoTop + tomatoHeight * 0.56;

      // 左側にスペースがあるときは左から、左端に近いときは右から飲ませる
      const placeOnLeft = centerX - 56 >= JUICE_VIEWPORT_MARGIN;
      const tiltDir = placeOnLeft ? 1 : -1;

      const rawMouthX = placeOnLeft ? centerX - 50 : centerX + 2;
      const mouthX = Math.min(
        Math.max(JUICE_VIEWPORT_MARGIN, rawMouthX),
        Math.max(JUICE_VIEWPORT_MARGIN, window.innerWidth - cupWidth - JUICE_VIEWPORT_MARGIN)
      );
      const mouthCupY = Math.min(
        Math.max(JUICE_VIEWPORT_MARGIN, mouthY - 12),
        Math.max(JUICE_VIEWPORT_MARGIN, window.innerHeight - cupHeight - JUICE_VIEWPORT_MARGIN)
      );

      const fallbackX = centerX - cupWidth / 2;
      const fallbackY = tomatoTop - cupHeight / 2;
      const rawStartX = originRect
        ? originRect.left + originRect.width / 2 - cupWidth / 2
        : fallbackX;
      const rawStartY = originRect
        ? originRect.top + originRect.height / 2 - cupHeight / 2
        : fallbackY;

      const startX = Math.min(
        Math.max(JUICE_VIEWPORT_MARGIN, rawStartX),
        Math.max(JUICE_VIEWPORT_MARGIN, window.innerWidth - cupWidth - JUICE_VIEWPORT_MARGIN)
      );
      const startY = Math.min(
        Math.max(JUICE_VIEWPORT_MARGIN, rawStartY),
        Math.max(JUICE_VIEWPORT_MARGIN, window.innerHeight - cupHeight - JUICE_VIEWPORT_MARGIN)
      );

      cupSequenceId += 1;
      const cup = document.createElement('span');
      cup.className = JUICE_CUP_CLASS;
      if (!placeOnLeft) {
        cup.classList.add('is-flipped');
      }
      cup.setAttribute('aria-hidden', 'true');
      cup.style.setProperty('--start-x', `${startX}px`);
      cup.style.setProperty('--start-y', `${startY}px`);
      cup.style.setProperty('--mouth-x', `${mouthX}px`);
      cup.style.setProperty('--mouth-y', `${mouthCupY}px`);
      cup.style.setProperty('--tilt-dir', String(tiltDir));

      const inner = document.createElement('span');
      inner.className = 'copilot-tomato-juice-cup-inner';
      inner.appendChild(
        createJuiceCupSvg(`copilot-tomato-juice-clip-cup-${cupSequenceId}`, true)
      );
      cup.appendChild(inner);

      activeCup = cup;
      document.body.appendChild(cup);

      clearDrinkTimers();

      // カップが口元に着いたタイミングでトマトを上下に動かす
      drinkTimerIds.push(
        window.setTimeout(() => {
          if (isSleeping || !isDrinking || !tomato.isConnected) {
            return;
          }
          tomato.classList.add('is-drinking');
        }, JUICE_DRINK_START_MS)
      );

      // 飲み終わったらトマトの動きを止め、喜び＆ハート演出へ切り替える
      drinkTimerIds.push(
        window.setTimeout(() => {
          if (!isDrinking) {
            return;
          }
          finishDrinking(!isSleeping);
        }, JUICE_TOTAL_MS)
      );

      // 飲み終わり直前にカップの揺れを止めて自然に消えるようにする
      drinkTimerIds.push(
        window.setTimeout(() => {
          if (tomato.isConnected) {
            tomato.classList.remove('is-drinking');
          }
        }, JUICE_DRINK_END_MS)
      );
    }

    function createMenuItem(label, onClick, disabled) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'copilot-tomato-menu-item';
      item.setAttribute('role', 'menuitem');
      item.textContent = label;
      item.disabled = Boolean(disabled);

      item.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        onClick();
      });

      return item;
    }

    function openMenu() {
      if (!document.body || !tomato.isConnected) {
        return;
      }

      closeMenu();

      const menu = document.createElement('div');
      menu.id = JUICE_MENU_ID;
      menu.setAttribute('role', 'menu');
      menu.setAttribute('aria-label', 'トマトのメニュー');

      if (isSleeping) {
        // 睡眠中は「おきる」だけを表示する
        const wakeItem = createMenuItem('おきる', () => {
          closeMenu();
          setSleeping(tomato, false);
        });
        menu.appendChild(wakeItem);
        activeMenuItem = null;
      } else {
        const juiceItem = createMenuItem(
          'とまとじゅーす',
          () => {
            if (isDrinking || isSleeping) {
              return;
            }
            const originRect = menu.getBoundingClientRect();
            closeMenu();
            startDrinking(originRect);
          },
          isDrinking
        );
        const sleepItem = createMenuItem('ねる', () => {
          closeMenu();
          setSleeping(tomato, true);
        });
        menu.appendChild(juiceItem);
        menu.appendChild(sleepItem);
        activeMenuItem = juiceItem;
      }

      menu.addEventListener('contextmenu', (event) => {
        event.preventDefault();
        event.stopPropagation();
      });

      document.body.appendChild(menu);

      activeMenu = menu;
      positionJuiceMenu(tomato, menu);

      // stopPropagation() する要素上やトマト自身のクリックでも閉じられるよう capture で監視
      document.addEventListener('pointerdown', handleOutsidePointerDown, true);
      document.addEventListener('keydown', handleKeyDown, true);
      window.addEventListener('resize', closeMenu);
      window.addEventListener('blur', closeMenu);
    }

    // トマト上で右クリックしたときだけ標準メニューを止めて専用メニューを表示する
    tomato.addEventListener('contextmenu', (event) => {
      event.preventDefault();
      event.stopPropagation();
      openMenu();
    });
  }

  /**
   * テキストを正規化する（空白をまとめて前後を削る）
   */
  function normalizeText(value) {
    return (value || '').replace(/\s+/g, ' ').trim();
  }

  /**
   * 一時的なステータス表示や記号・数値だけのノイズかを判定する
   */
  function isNoiseText(text) {
    if (!text) {
      return true;
    }
    if (/^[0-9:.,/%+\-–—\s()[\]・…!?！？]+$/.test(text)) {
      return true;
    }
    return /^(考え中|思考中|検索中|生成中|読み込み中|処理中|応答を生成中|応答を停止|コピーしました|Thinking|Searching|Generating|Loading|Stop responding|Stop generating|Copied)[.…・\s]*$/i.test(
      text
    );
  }

  /**
   * Shadow DOM 内も含めて要素が指定セレクタの配下にあるか調べる
   */
  function closestAcrossShadow(node, selector) {
    let current = node instanceof Element ? node : node && node.parentElement;
    while (current) {
      if (current.matches && current.matches(selector)) {
        return current;
      }
      if (current.parentElement) {
        current = current.parentElement;
        continue;
      }
      const root = current.getRootNode && current.getRootNode();
      if (root && root.host) {
        current = root.host;
        continue;
      }
      break;
    }
    return null;
  }

  /**
   * 会話エリア内かどうかをゆるやかに判定する（mainが無い構造でも動く）
   */
  function isInConversationArea(node) {
    if (closestAcrossShadow(node, 'main, [role="main"], [role="log"], [aria-live]')) {
      return true;
    }
    // main要素が存在する画面では、main外（サイドバー等）の変化は無視する
    return !document.querySelector('main, [role="main"]');
  }

  /**
   * テキストに独立した単語としての「トマト」「とまと」「tomato」が含まれるか判定する
   * （「ちょっとまとめ」「ひとまとめ」「ミニトマト」「tomatoes」等の部分一致を避ける）
   */
  function containsTomatoWord(text) {
    if (!text) {
      return false;
    }

    // 英語 tomato（前後に英数字が付かない独立単語）
    if (/(?<![A-Za-z0-9])tomato(?![A-Za-z0-9])/i.test(text)) {
      return true;
    }

    // カタカナ トマト（前後にカタカナ・長音が付かない独立単語）
    if (/(?<![ァ-ヶー])トマト(?![ァ-ヶー])/.test(text)) {
      return true;
    }

    // ひらがな とまと（「ちょっとまとめ」「ひとまとめ」等の部分一致を除外）
    const hiraganaMatches = text.matchAll(/(?<![ぁ-ゖー])とまと([ぁ-ゖァ-ヶー]{0,2})/g);
    for (const match of hiraganaMatches) {
      const after = match[1] || '';
      // 直後がひらがな・カタカナでない（例: とまと！ / 「とまと」 / とまと。）
      if (!after) {
        return true;
      }
      // 助詞や丁寧な語尾が続くケースのみ許可（「まとめ」「まとまる」等は除外）
      if (
        /^(?:[はがをにのもへやでだねよかさ]|って|です|かな|かも|さん|ちゃん|くん)/.test(
          after
        )
      ) {
        return true;
      }
    }

    return false;
  }

  /**
   * 返答テキストから一言コメントと対応する動きを選ぶ（同じ言葉の連続を避ける）
   */
  function pickSpeechReaction(text, recentTexts) {
    const sample = text.slice(-1500);
    const scored = SPEECH_REACTIONS.map((item) => {
      let score = 0;
      item.patterns.forEach(({ regex, weight }) => {
        const matches = sample.match(regex);
        if (matches) {
          score += Math.min(matches.length, 3) * weight;
        }
      });

      // 直近で使った言葉は少し下げて同じ言葉ばかりにならないようにする
      const recentIndex = recentTexts.indexOf(item.text);
      const penalty = recentIndex === -1 ? 0 : (recentTexts.length - recentIndex) * 1.5;

      return {
        item,
        score,
        adjusted: score - penalty
      };
    });

    // 実際にキーワードがヒットした候補を優先
    const matched = scored
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.adjusted - a.adjusted);

    if (matched.length > 0) {
      return {
        ...matched[0].item,
        score: matched[0].score
      };
    }

    // 該当語が少ない返答では直近で使っていない表現をランダムに選ぶ
    const unused = SPEECH_REACTIONS.filter((item) => !recentTexts.includes(item.text));
    const pool = unused.length > 0 ? unused : SPEECH_REACTIONS;
    return {
      ...pool[randomInt(0, pool.length - 1)],
      score: 0
    };
  }

  /**
   * 吹き出しをトマトの近く（画面内に収まる位置）に配置する
   */
  function positionSpeechBubble(tomato, bubble) {
    if (!tomato.isConnected || !bubble.isConnected) {
      return null;
    }

    const rect = tomato.getBoundingClientRect();
    const tomatoCenterX = rect.left + rect.width / 2;

    const bubbleWidth = bubble.offsetWidth || 100;
    const bubbleHeight = bubble.offsetHeight || 34;

    let left = tomatoCenterX - bubbleWidth / 2;
    let top;
    let placeBelow = false;

    if (rect.top >= bubbleHeight + SPEECH_GAP + SPEECH_VIEWPORT_MARGIN) {
      top = rect.top - bubbleHeight - SPEECH_GAP;
    } else {
      top = rect.bottom + SPEECH_GAP;
      placeBelow = true;
    }

    const maxLeft = Math.max(
      SPEECH_VIEWPORT_MARGIN,
      window.innerWidth - bubbleWidth - SPEECH_VIEWPORT_MARGIN
    );
    const maxTop = Math.max(
      SPEECH_VIEWPORT_MARGIN,
      window.innerHeight - bubbleHeight - SPEECH_VIEWPORT_MARGIN
    );

    left = Math.round(Math.min(Math.max(SPEECH_VIEWPORT_MARGIN, left), maxLeft));
    top = Math.round(Math.min(Math.max(SPEECH_VIEWPORT_MARGIN, top), maxTop));

    // 吹き出しのしっぽがトマト中央を指すように位置を調整する
    const tailOffset = Math.round(
      Math.min(Math.max(16, tomatoCenterX - left), Math.max(16, bubbleWidth - 16))
    );

    bubble.classList.toggle('is-below', placeBelow);
    bubble.style.left = `${left}px`;
    bubble.style.top = `${top}px`;
    bubble.style.setProperty('--tail-left', `${tailOffset}px`);

    return { left, top, placeBelow };
  }

  /**
   * 変更されたノードから、返答全体または段落のコンテナを探す
   */
  function findReplyContainer(node) {
    const aiContainer = closestAcrossShadow(node, AI_MESSAGE_SELECTORS);
    if (aiContainer && !closestAcrossShadow(aiContainer, USER_MESSAGE_SELECTOR)) {
      return aiContainer;
    }

    const turnContainer = closestAcrossShadow(
      node,
      'article, [role="article"], [role="listitem"], [data-testid*="message"], [data-testid*="turn"], [data-testid*="response"]'
    );
    if (turnContainer && !closestAcrossShadow(turnContainer, USER_MESSAGE_SELECTOR)) {
      const len = normalizeText(turnContainer.innerText || turnContainer.textContent).length;
      if (len > 0 && len < 12000) {
        return turnContainer;
      }
    }

    const block = closestAcrossShadow(node, 'p, li, h1, h2, h3, blockquote, div[dir="auto"]');
    if (block && !closestAcrossShadow(block, USER_MESSAGE_SELECTOR)) {
      return block;
    }

    return null;
  }

  /**
   * 吹き出しテキスト取得用に、対象の返答コンテナや段落の本文を返す
   */
  function getSampleBlockText(node) {
    const container = findReplyContainer(node);
    if (container) {
      return normalizeText(container.innerText || container.textContent).slice(-2000);
    }
    const raw =
      node.nodeType === Node.TEXT_NODE
        ? node.nodeValue
        : node.innerText || node.textContent;
    return normalizeText(raw).slice(-1000);
  }

  /**
   * 複数の要素・テキストから返答本文を重複を抑えながらまとめる
   */
  function buildTurnText(replyContainer, blockMap, fallbackText) {
    if (replyContainer && replyContainer.isConnected) {
      const text = normalizeText(replyContainer.innerText || replyContainer.textContent);
      if (text.length > 0 && text.length < 12000) {
        return text.slice(-2500);
      }
    }

    const parts = [];
    blockMap.forEach((value, el) => {
      if (!el.isConnected) {
        blockMap.delete(el);
        return;
      }
      if (value) {
        parts.push(value);
      }
    });

    const joined = normalizeText(parts.join(' '));
    return (joined || fallbackText || '').slice(-2500);
  }

  /**
   * Copilotの文章生成中の動きと、返答内容に応じたリアクション・吹き出しを別管理で動かす
   */
  function setupConversationReaction(tomato) {
    if (typeof cleanupConversationObserver === 'function') {
      cleanupConversationObserver();
      cleanupConversationObserver = null;
    }

    const existingBubble = document.getElementById(SPEECH_BUBBLE_ID);
    if (existingBubble) {
      existingBubble.remove();
    }

    const startupIgnoreUntil = Date.now() + STARTUP_IGNORE_MS;
    const textLengthCache = new WeakMap();
    const observedRoots = new WeakSet();
    const reactedSpecialSignatures = new Set();
    const reactedFinalSignatures = new Set();

    // 共通の会話監視状態
    let lastUserInputText = '';
    let lastUserSubmitAt = 0;
    let streamEndTimer = null;
    let isStreaming = false;
    let activeReplyContainer = null;
    const turnBlocks = new Map();
    let latestRawText = '';

    // 処理1: 文章生成中のランダムな動き（streamMotion）
    let streamMoveTimer = null;
    let lastStreamMove = '';

    // 処理2: 返答内容に応じたリアクションと吹き出し（contentReaction）
    let contentReactionActive = false;
    let contentMoveTimer = null;
    let bubbleTimer = null;
    let bubbleRemoveTimer = null;
    let specialHeartTimer = null;
    let activeBubble = null;
    let specialTriggeredForTurn = false;
    let midStreamSpokenForTurn = false;
    let finalReactedForTurn = false;
    const recentSpeeches = [];

    function isBusyWithUserAction() {
      return (
        !tomato.isConnected ||
        tomato.classList.contains('is-dragging') ||
        tomato.classList.contains('is-drinking') ||
        tomato.classList.contains('is-petted')
      );
    }

    function clearStreamClasses() {
      STREAM_CLASSES.forEach((className) => tomato.classList.remove(className));
    }

    function clearContentClasses() {
      REACT_CLASSES.forEach((className) => tomato.classList.remove(className));
    }

    function rememberSpeech(text) {
      const idx = recentSpeeches.indexOf(text);
      if (idx !== -1) {
        recentSpeeches.splice(idx, 1);
      }
      recentSpeeches.push(text);
      if (recentSpeeches.length > 4) {
        recentSpeeches.shift();
      }
    }

    function createSignature(text) {
      const normalized = normalizeText(text);
      return `${normalized.length}:${normalized.slice(0, 60)}:${normalized.slice(-40)}`;
    }

    function formatDebugPreview(text) {
      const normalized = normalizeText(text);
      if (!normalized) {
        return '(空文字)';
      }
      // ユーザー入力文や連絡先らしき文字列はConsoleに出力しない
      if (lastUserInputText && normalized === lastUserInputText) {
        return '(ユーザー入力文と一致するため省略)';
      }
      const safePreview = normalized
        .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]')
        .replace(/\b\d{2,4}[-.\s]\d{2,4}[-.\s]\d{3,4}\b/g, '[number]');
      return safePreview.slice(0, 100);
    }

    function getBusyReason() {
      if (!tomato.isConnected) return 'tomato未接続';
      if (tomato.classList.contains('is-dragging')) return 'ドラッグ中';
      if (tomato.classList.contains('is-drinking')) return 'ジュース飲用中';
      if (tomato.classList.contains('is-petted')) return 'なで中';
      return '';
    }

    function hideSpeechBubble() {
      if (bubbleTimer !== null) {
        window.clearTimeout(bubbleTimer);
        bubbleTimer = null;
      }
      if (bubbleRemoveTimer !== null) {
        window.clearTimeout(bubbleRemoveTimer);
        bubbleRemoveTimer = null;
      }
      if (activeBubble) {
        activeBubble.remove();
        activeBubble = null;
      }
    }

    function showSpeechBubble(text, durationMs, isSpecial) {
      if (isSleeping) {
        return;
      }
      if (!document.body || !tomato.isConnected) {
        console.log(
          `トマト[DEBUG] 吹き出し表示スキップ: body=${Boolean(document.body)}, tomatoConnected=${tomato.isConnected}`
        );
        return;
      }

      hideSpeechBubble();

      const bubble = document.createElement('div');
      bubble.id = SPEECH_BUBBLE_ID;
      bubble.setAttribute('aria-live', 'polite');
      bubble.setAttribute('role', 'status');
      if (isSpecial) {
        bubble.classList.add('is-special');
      }
      bubble.textContent = text;

      document.body.appendChild(bubble);
      activeBubble = bubble;
      const pos = positionSpeechBubble(tomato, bubble);
      const computed = window.getComputedStyle(bubble);
      console.log(
        `トマト吹き出し表示: "${text}" (left=${pos ? pos.left : '?'}, top=${pos ? pos.top : '?'}, special=${Boolean(isSpecial)}, size=${bubble.offsetWidth}x${bubble.offsetHeight}, display=${computed.display}, visibility=${computed.visibility}, opacity=${computed.opacity})`
      );

      bubbleTimer = window.setTimeout(() => {
        bubbleTimer = null;
        if (activeBubble === bubble) {
          bubble.classList.add('is-hiding');
          bubbleRemoveTimer = window.setTimeout(() => {
            bubbleRemoveTimer = null;
            if (activeBubble === bubble) {
              bubble.remove();
              activeBubble = null;
            }
          }, 260);
        }
      }, durationMs);
    }

    // --- 処理1: 文章生成中の動き ---
    function stopStreamMotion() {
      isStreaming = false;
      if (streamMoveTimer !== null) {
        window.clearTimeout(streamMoveTimer);
        streamMoveTimer = null;
      }
      clearStreamClasses();
    }

    function runStreamStep() {
      if (isSleeping || !isStreaming) {
        return;
      }

      if (contentReactionActive || isBusyWithUserAction()) {
        // 内容リアクションやユーザー操作中は生成中のランダム動きを一時停止
        streamMoveTimer = window.setTimeout(runStreamStep, 260);
        return;
      }

      const candidates = STREAM_MOVES.filter((move) => move !== lastStreamMove);
      const nextMove = candidates[randomInt(0, candidates.length - 1)];
      lastStreamMove = nextMove;

      clearStreamClasses();
      void tomato.offsetWidth;
      tomato.classList.add(`${TALK_CLASS_PREFIX}${nextMove}`);

      streamMoveTimer = window.setTimeout(() => {
        streamMoveTimer = null;
        tomato.classList.remove(`${TALK_CLASS_PREFIX}${nextMove}`);
        runStreamStep();
      }, STREAM_DURATIONS_MS[nextMove]);
    }

    function startStreamMotion(reason) {
      if (isSleeping || isStreaming) {
        return;
      }
      isStreaming = true;
      console.log(`トマト: 文章生成中を検知（${reason}）`);
      runStreamStep();
    }

    // --- 処理2: 返答内容に応じたリアクション・吹き出し ---
    function stopContentReactionMove() {
      contentReactionActive = false;
      if (contentMoveTimer !== null) {
        window.clearTimeout(contentMoveTimer);
        contentMoveTimer = null;
      }
      clearContentClasses();
    }

    function playContentMove(moveName) {
      stopContentReactionMove();
      clearStreamClasses();

      if (isSleeping || isBusyWithUserAction()) {
        return;
      }

      contentReactionActive = true;
      const className = `${REACT_CLASS_PREFIX}${moveName}`;
      void tomato.offsetWidth;
      tomato.classList.add(className);

      contentMoveTimer = window.setTimeout(() => {
        contentMoveTimer = null;
        tomato.classList.remove(className);
        contentReactionActive = false;
      }, REACT_DURATIONS_MS[moveName] || 1100);
    }

    function triggerTomatoSpecial(signature) {
      if (isSleeping) {
        return;
      }
      specialTriggeredForTurn = true;
      finalReactedForTurn = true;
      if (signature) {
        reactedSpecialSignatures.add(signature);
        reactedFinalSignatures.add(signature);
      }

      if (specialHeartTimer !== null) {
        window.clearTimeout(specialHeartTimer);
        specialHeartTimer = null;
      }

      console.log('トマト特別反応: とまと！');

      if (!isBusyWithUserAction()) {
        showSpeechBubble('とまと！', SPEECH_SPECIAL_DURATION_MS, true);
        playContentMove('special');
        spawnHearts(tomato);
        specialHeartTimer = window.setTimeout(() => {
          specialHeartTimer = null;
          if (tomato.isConnected) {
            spawnHearts(tomato);
          }
        }, 380);
      } else {
        console.log(`トマト[DEBUG] 特別反応スキップ: ${getBusyReason()}`);
      }
    }

    function triggerContentReaction(fullText, isFinal) {
      if (isSleeping) {
        return;
      }
      const cleaned = normalizeText(fullText);
      if (cleaned.length < 2) {
        console.log(
          `トマト[DEBUG] triggerContentReactionスキップ（2文字未満 / ${isFinal ? '完成' : '途中'}）: ${cleaned.length}文字`
        );
        return;
      }

      const signature = createSignature(cleaned);
      console.log(
        `トマト返答取得（${isFinal ? '完成' : '途中'} / ${cleaned.length}文字）: ${formatDebugPreview(cleaned)}`
      );

      // 最優先：「トマト」「とまと」「tomato」への特別な反応（1返答につき1回）
      if (
        !specialTriggeredForTurn &&
        !reactedSpecialSignatures.has(signature) &&
        containsTomatoWord(cleaned)
      ) {
        triggerTomatoSpecial(signature);
        return;
      }

      if (specialTriggeredForTurn) {
        console.log('トマト[DEBUG] 通常リアクションスキップ: このターンは特別反応済み');
        return;
      }

      if (isFinal) {
        if (finalReactedForTurn || reactedFinalSignatures.has(signature)) {
          console.log(
            `トマト[DEBUG] 最終リアクションスキップ: finalReacted=${finalReactedForTurn}, duplicateSig=${reactedFinalSignatures.has(signature)}`
          );
          return;
        }
        finalReactedForTurn = true;
        reactedFinalSignatures.add(signature);
      } else if (midStreamSpokenForTurn) {
        console.log('トマト[DEBUG] 途中リアクションスキップ: このターンは途中反応済み');
        return;
      }

      const reaction = pickSpeechReaction(cleaned, recentSpeeches);

      // 生成途中は「はっきり特徴が一致したとき」だけ先行リアクションする
      if (!isFinal && reaction.score < 3) {
        console.log(
          `トマト[DEBUG] 途中リアクション見送り: score=${reaction.score}（候補="${reaction.text}"）`
        );
        return;
      }

      if (!isFinal) {
        midStreamSpokenForTurn = true;
      }

      rememberSpeech(reaction.text);
      console.log(
        `トマト内容リアクション: "${reaction.text}" / 動き=${reaction.move} / score=${reaction.score}`
      );

      if (!isBusyWithUserAction()) {
        showSpeechBubble(reaction.text, SPEECH_NORMAL_DURATION_MS, false);
        playContentMove(reaction.move);
      } else {
        console.log(`トマト[DEBUG] 吹き出し・動きスキップ: ${getBusyReason()}`);
      }
    }

    function resetTurnState() {
      activeReplyContainer = null;
      turnBlocks.clear();
      latestRawText = '';
      specialTriggeredForTurn = false;
      midStreamSpokenForTurn = false;
      finalReactedForTurn = false;
    }

    function handleStreamEnded() {
      streamEndTimer = null;
      if (isSleeping) {
        stopStreamMotion();
        resetTurnState();
        return;
      }
      const fullText = buildTurnText(activeReplyContainer, turnBlocks, latestRawText);
      const containerInfo = activeReplyContainer
        ? `${activeReplyContainer.tagName.toLowerCase()}(connected=${activeReplyContainer.isConnected}, hasShadow=${Boolean(activeReplyContainer.shadowRoot)}, textLen=${normalizeText(activeReplyContainer.innerText || activeReplyContainer.textContent).length})`
        : 'none';
      console.log(
        `トマト[DEBUG] buildTurnText結果: ${fullText.length}文字 / container=${containerInfo} / blockMap=${turnBlocks.size}件 / latestRaw=${latestRawText.length}文字 / preview=${formatDebugPreview(fullText)}`
      );

      // 1. 生成中のランダム動きを終了
      stopStreamMotion();

      // 2. 完成した返答内容で最終リアクション＆吹き出しを実行
      if (fullText) {
        triggerContentReaction(fullText, true);
      } else {
        console.log('トマト: 返答テキストを取得できませんでした');
      }

      // 3. 次回の返答に向けてターン状態をリセット
      resetTurnState();
      console.log('トマト: 返答処理終了');
    }

    function clearAllTimers() {
      if (streamEndTimer !== null) {
        window.clearTimeout(streamEndTimer);
        streamEndTimer = null;
      }
      stopStreamMotion();
      stopContentReactionMove();
      if (specialHeartTimer !== null) {
        window.clearTimeout(specialHeartTimer);
        specialHeartTimer = null;
      }
      hideSpeechBubble();
    }

    function isRecentUserEcho(text) {
      if (!lastUserInputText || !text) {
        return false;
      }
      if (Date.now() - lastUserSubmitAt > USER_SUBMIT_GUARD_MS) {
        return false;
      }
      return text === lastUserInputText;
    }

    function isCopilotTextNode(node, text) {
      if (!text || isNoiseText(text) || isRecentUserEcho(text)) {
        return false;
      }
      if (closestAcrossShadow(node, IGNORED_AREA_SELECTOR)) {
        return false;
      }
      if (closestAcrossShadow(node, USER_MESSAGE_SELECTOR)) {
        return false;
      }
      if (closestAcrossShadow(node, AI_MESSAGE_SELECTORS)) {
        return true;
      }
      return isInConversationArea(node);
    }

    function onStreamActivity(hits) {
      if (isSleeping || Date.now() < startupIgnoreUntil || !tomato.isConnected) {
        return;
      }

      if (streamEndTimer !== null) {
        window.clearTimeout(streamEndTimer);
      }
      streamEndTimer = window.setTimeout(handleStreamEnded, STREAM_END_WAIT_MS);

      // すべての変更ノードを反映して取りこぼしを防ぐ
      hits.forEach(({ node, text }) => {
        latestRawText = text;
        const container = findReplyContainer(node);
        if (container) {
          if (
            container.matches(AI_MESSAGE_SELECTORS) ||
            container.matches('article, [role="article"], [role="listitem"], [data-testid*="message"], [data-testid*="turn"], [data-testid*="response"]')
          ) {
            activeReplyContainer = container;
          } else if (!activeReplyContainer) {
            activeReplyContainer = container;
          }
          turnBlocks.set(container, normalizeText(container.innerText || container.textContent));
        } else {
          const sampleText = getSampleBlockText(node);
          if (sampleText) {
            turnBlocks.set(node, sampleText);
          }
        }
      });

      const currentText = buildTurnText(activeReplyContainer, turnBlocks, latestRawText);

      // 処理1: 生成中の動き
      startStreamMotion(hits[0].reason);

      // 処理2: 生成途中でも「トマト」反応と強い特徴のコメントを即時確認
      if (!specialTriggeredForTurn && containsTomatoWord(currentText)) {
        triggerContentReaction(currentText, false);
        return;
      }

      if (!midStreamSpokenForTurn && currentText.length >= SPEECH_MID_STREAM_MIN_CHARS) {
        triggerContentReaction(currentText, false);
      }
    }

    function inspectAddedNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = normalizeText(node.nodeValue);
        const prevLen = textLengthCache.get(node) || 0;
        textLengthCache.set(node, text.length);
        if (text.length > 0 && text.length !== prevLen && isCopilotTextNode(node, text)) {
          return { node, text };
        }
        return null;
      }

      if (node instanceof Element) {
        if (node.matches && node.matches(EXTENSION_ELEMENT_SELECTOR)) {
          return null;
        }
        if (node.shadowRoot) {
          observeRoot(node.shadowRoot);
        }
        node.querySelectorAll?.('*').forEach((child) => {
          if (child.shadowRoot) {
            observeRoot(child.shadowRoot);
          }
        });

        if (closestAcrossShadow(node, IGNORED_AREA_SELECTOR)) {
          return null;
        }
        if (closestAcrossShadow(node, USER_MESSAGE_SELECTOR)) {
          return null;
        }

        const text = normalizeText(node.innerText || node.textContent);
        if (text.length > 0 && isCopilotTextNode(node, text)) {
          return { node, text };
        }
      }

      return null;
    }

    function handleMutations(mutations) {
      if (Date.now() < startupIgnoreUntil) {
        return;
      }

      const hits = [];

      for (let i = 0; i < mutations.length; i++) {
        const mutation = mutations[i];

        if (mutation.type === 'characterData') {
          const text = normalizeText(mutation.target.nodeValue);
          const prevLen = textLengthCache.get(mutation.target) || 0;
          textLengthCache.set(mutation.target, text.length);

          if (
            text.length !== prevLen &&
            text.length > 0 &&
            isCopilotTextNode(mutation.target, text)
          ) {
            hits.push({ reason: '文字更新', node: mutation.target, text });
          }
        } else if (mutation.type === 'childList') {
          for (let j = 0; j < mutation.addedNodes.length; j++) {
            const match = inspectAddedNode(mutation.addedNodes[j]);
            if (match) {
              hits.push({ reason: '要素追加', node: match.node, text: match.text });
            }
          }
        }
      }

      if (hits.length > 0) {
        onStreamActivity(hits);
      }
    }

    const observer = new MutationObserver(handleMutations);

    function observeRoot(root) {
      if (!root || observedRoots.has(root)) {
        return;
      }
      observedRoots.add(root);
      observer.observe(root, {
        childList: true,
        subtree: true,
        characterData: true
      });

      root.querySelectorAll?.('*').forEach((el) => {
        if (el.shadowRoot) {
          observeRoot(el.shadowRoot);
        }
      });
    }

    function handleUserInput(event) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      if (target.matches('textarea, input[type="text"], input:not([type])')) {
        lastUserInputText = normalizeText(target.value);
      } else if (target.matches('[contenteditable="true"], [role="textbox"]')) {
        lastUserInputText = normalizeText(target.innerText || target.textContent);
      }
    }

    function handleUserKeyDown(event) {
      if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
        const target = event.target;
        if (
          target instanceof Element &&
          target.matches('textarea, input[type="text"], input:not([type]), [contenteditable="true"], [role="textbox"]')
        ) {
          handleUserInput(event);
          lastUserSubmitAt = Date.now();
        }
      }
    }

    function handleUserClick(event) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const button = target.closest('button');
      if (!button) {
        return;
      }
      const label = normalizeText(
        `${button.getAttribute('aria-label') || ''} ${button.getAttribute('title') || ''} ${button.textContent || ''}`
      );
      if (/送信|send|submit/i.test(label) && lastUserInputText) {
        lastUserSubmitAt = Date.now();
      }
    }

    function handleTomatoPointerDown() {
      hideSpeechBubble();
      stopContentReactionMove();
    }

    observeRoot(document.body);
    tomato.addEventListener('pointerdown', handleTomatoPointerDown);
    document.addEventListener('input', handleUserInput, true);
    document.addEventListener('keydown', handleUserKeyDown, true);
    document.addEventListener('click', handleUserClick, true);
    console.log('トマト会話監視を開始しました');

    stopConversationReactionsForSleep = () => {
      clearAllTimers();
      resetTurnState();
      clearReactionClasses(tomato);
    };

    cleanupConversationObserver = () => {
      observer.disconnect();
      clearAllTimers();
      clearReactionClasses(tomato);
      stopConversationReactionsForSleep = null;
      tomato.removeEventListener('pointerdown', handleTomatoPointerDown);
      document.removeEventListener('input', handleUserInput, true);
      document.removeEventListener('keydown', handleUserKeyDown, true);
      document.removeEventListener('click', handleUserClick, true);
    };
  }

  /**
   * トマトの画像要素を作成して画面に表示する
   */
  function createTomato() {
    if (!document.body || document.getElementById(TOMATO_ID)) {
      return;
    }

    const tomato = document.createElement('img');
    tomato.id = TOMATO_ID;
    tomato.src = chrome.runtime.getURL(IMAGE_PATH);
    tomato.alt = 'トマトのキャラクター';
    tomato.title = 'ドラッグして移動できます（右クリックでメニュー）';
    tomato.draggable = false;

    setupPetting(tomato);
    document.body.appendChild(tomato);
    setupJuice(tomato);
    makeDraggable(tomato);
    setupConversationReaction(tomato);
    if (isSleeping) {
      tomato.classList.add(SLEEP_CLASS);
      showSleepOverlay(tomato);
    }

    tomato.onload = () => {
      console.log('トマト画像の読み込み成功！');
    };

    tomato.onerror = () => {
      console.error('トマト画像の読み込み失敗！');
    };
  }

  /**
   * ページ更新（SPA再描画）などで消された場合に再表示する
   */
  function observeBody() {
    if (!document.body) {
      return;
    }

    const observer = new MutationObserver(() => {
      if (!document.getElementById(TOMATO_ID)) {
        createTomato();
      }
    });

    observer.observe(document.body, { childList: true });
  }

  function init() {
    if (document.body) {
      createTomato();
      observeBody();
    } else {
      document.addEventListener(
        'DOMContentLoaded',
        () => {
          createTomato();
          observeBody();
        },
        { once: true }
      );
    }
  }

  init();
})();
