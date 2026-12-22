(() => {
  'use strict';

  const CLEAN_CLASS = 'wiki-clean-mode';
  const BUTTON_ID = 'wiki-clean-toggle-btn';
  const LABEL_SHOW_EDIT = '編集したくなったら表示';
  const LABEL_HIDE_EDIT = 'すっきり表示に戻す';
  const TITLE_SHOW_EDIT = '非表示にした編集リンクやサイドバー・目次を元に戻します';
  const TITLE_HIDE_EDIT = '編集リンクを隠し、サイドバー・目次を小さく整理した表示に戻します';

  const root = document.documentElement;
  if (!root || root.dataset.wikiCleanInitialized === 'true') {
    return;
  }
  root.dataset.wikiCleanInitialized = 'true';

  // 描画前にすっきり表示を適用し、編集リンクの一瞬の表示を防ぐ
  root.classList.add(CLEAN_CLASS);

  function updateButtonState(button, isCleanMode) {
    button.textContent = isCleanMode ? LABEL_SHOW_EDIT : LABEL_HIDE_EDIT;
    button.setAttribute('aria-pressed', String(!isCleanMode));
    button.title = isCleanMode ? TITLE_SHOW_EDIT : TITLE_HIDE_EDIT;
  }

  function mountToggleButton() {
    if (!document.body || document.getElementById(BUTTON_ID)) {
      return;
    }

    const button = document.createElement('button');
    button.id = BUTTON_ID;
    button.type = 'button';

    updateButtonState(button, root.classList.contains(CLEAN_CLASS));

    button.addEventListener('click', () => {
      const isCleanMode = root.classList.toggle(CLEAN_CLASS);
      updateButtonState(button, isCleanMode);
    });

    document.body.appendChild(button);
  }

  if (document.body) {
    mountToggleButton();
  } else {
    document.addEventListener('DOMContentLoaded', mountToggleButton, { once: true });
  }
})();
