// スマホのじかん — Webサイト JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // モバイルナビゲーション トグル
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.textContent = links.classList.contains('open') ? '✕' : '☰';
    });

    // リンククリックで閉じる
    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.textContent = '☰';
      });
    });
  }

  // FAQ アコーディオン
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');

      // 他を閉じる
      document.querySelectorAll('.faq-item.open').forEach(el => {
        el.classList.remove('open');
      });

      // トグル
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
});
