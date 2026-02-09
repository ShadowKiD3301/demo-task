(() => {
  const safeQueryAll = (selector) => Array.from(document.querySelectorAll(selector));

  const enableSmoothScroll = () => {
    const links = safeQueryAll('a[href^="#"]');
    if (!links.length) return;

    links.forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  const enableFaqAccordion = () => {
    const items = safeQueryAll('.faq-item, .accordion-item, [data-accordion-item]');
    if (!items.length) return;

    items.forEach((item) => {
      const trigger = item.querySelector('.faq-question, .accordion-trigger, [data-accordion-trigger]');
      const panel = item.querySelector('.faq-answer, .accordion-panel, [data-accordion-panel]');
      if (!trigger || !panel) return;

      trigger.setAttribute('aria-expanded', item.classList.contains('is-open') ? 'true' : 'false');
      panel.setAttribute('aria-hidden', item.classList.contains('is-open') ? 'false' : 'true');

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        panel.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      });
    });
  };

  const init = () => {
    enableSmoothScroll();
    enableFaqAccordion();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
