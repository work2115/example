document.addEventListener('DOMContentLoaded', () => {
  // 1. 글자 크기 조절 (접근성)
  const root = document.documentElement;
  let currentSize = 16;

  document.getElementById('font-increase')?.addEventListener('click', () => {
    currentSize = Math.min(20, currentSize + 1);
    root.style.fontSize = `${currentSize}px`;
  });

  document.getElementById('font-decrease')?.addEventListener('click', () => {
    currentSize = Math.max(14, currentSize - 1);
    root.style.fontSize = `${currentSize}px`;
  });

  document.getElementById('font-reset')?.addEventListener('click', () => {
    currentSize = 16;
    root.style.fontSize = '16px';
  });

  // 2. 모바일 메뉴 토글
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');

  menuBtn?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. 교육과정 분야별 필터링
  const filterBtns = document.querySelectorAll('.filter-btn');
  const programCards = document.querySelectorAll('.program-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      programCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // 4. FAQ 아코디언
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((q) => {
    q.addEventListener('click', () => {
      const expanded = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', String(!expanded));
      const answer = q.nextElementSibling;
      if (answer) {
        answer.hidden = expanded;
      }
    });
  });

  // 5. 공지사항 상세 모달
  const modal = document.getElementById('notice-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDate = document.getElementById('modal-date');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.notice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      modalTitle.textContent = btn.dataset.title || '';
      modalDate.textContent = btn.dataset.date || '';
      modalBody.textContent = btn.dataset.body || '';
      modal.hidden = false;
    });
  });

  modalClose?.addEventListener('click', () => {
    modal.hidden = true;
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.hidden = true;
    }
  });
});
