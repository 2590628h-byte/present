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

  let activeHeartCount = 0;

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
    const SVG_NS = 'http://www.w3.org/2000/svg';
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
   * トマトの周囲にハートをランダムに3〜5個出す
   */
  function spawnHearts(element) {
    if (!document.body || !element.isConnected) {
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
      const removeHeart = () => {
        if (removed) {
          return;
        }
        removed = true;
        heart.remove();
        activeHeartCount = Math.max(0, activeHeartCount - 1);
      };

      heart.addEventListener('animationend', removeHeart, { once: true });
      // animationendが発火しない環境向けの保険
      window.setTimeout(removeHeart, durationMs + delayMs + 250);

      document.body.appendChild(heart);
    }
  }

  /**
   * トマトをなでたときに弾ませてハートを出す
   */
  function setupPetting(element) {
    let lastReactionTime = 0;

    function playBounce() {
      element.classList.remove('is-petted');
      // クラスを付け直したときにアニメーションを最初から再生する
      void element.offsetWidth;
      element.classList.add('is-petted');
    }

    function stopPetting() {
      element.classList.remove('is-petted');
    }

    element.addEventListener('animationend', (event) => {
      if (event.animationName === 'copilot-tomato-bounce') {
        element.classList.remove('is-petted');
      }
    });

    // ドラッグ開始前に弾みアニメーションを止め、座標ずれを防ぐ
    element.addEventListener('pointerdown', stopPetting);

    element.addEventListener('pointermove', (event) => {
      // ドラッグ中やボタン押下中はなでる判定にしない
      if (
        !element.isConnected ||
        element.classList.contains('is-dragging') ||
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
      playBounce();
      spawnHearts(element);
    });

    element.addEventListener('pointerleave', stopPetting);
    element.addEventListener('pointercancel', stopPetting);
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
    tomato.onload = () => {
  console.log('トマト画像の読み込み成功！');
};

tomato.onerror = () => {
  console.error('トマト画像の読み込み失敗！');
};
    tomato.alt = 'トマトのキャラクター';
    tomato.title = 'ドラッグして移動できます';
    tomato.draggable = false;

    setupPetting(tomato);
    makeDraggable(tomato);
    document.body.appendChild(tomato);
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
