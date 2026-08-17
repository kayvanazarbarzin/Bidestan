(() => {
  'use strict';

  const icons = {
    phone: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M21.6 8.5 14 12.4c-3.6 1.9-5.1 6.2-3.7 10 7 19.4 21.7 34.1 41.1 41.1 3.8 1.4 8.1-.1 10-3.7l3.9-7.6a4.7 4.7 0 0 0-1.3-5.9l-9.3-7.4a4.7 4.7 0 0 0-6 .1l-5.4 4.4a38 38 0 0 1-17-17l4.4-5.4a4.7 4.7 0 0 0 .1-6L23.5 9.8a4.7 4.7 0 0 0-1.9-1.3Z"/>
      </svg>`,
    calendar: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="8" y="13" width="48" height="43" rx="8"/>
        <path d="M8 25h48M20 7v12M44 7v12"/>
        <path d="M19 34h7v7h-7zM29 34h7v7h-7zM39 34h7v7h-7zM19 44h7v7h-7zM29 44h7v7h-7z"/>
      </svg>`,
    office: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M11 55V14a5 5 0 0 1 5-5h25a5 5 0 0 1 5 5v41"/>
        <path d="M46 25h7v30M7 55h50"/>
        <path d="M20 18h7M32 18h7M20 28h7M32 28h7M20 38h7M32 38h7"/>
        <path d="M25 55V46h8v9"/>
      </svg>`,
    arrow: `
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`
  };

  const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  function renderServices() {
    const grid = document.querySelector('#servicesGrid');
    const count = document.querySelector('#servicesCount');
    if (!grid || !Array.isArray(window.BIDESTAN_SERVICES)) return;

    if (count) {
      count.textContent = new Intl.NumberFormat('fa-IR').format(window.BIDESTAN_SERVICES.length) + ' سامانه فعال';
    }

    grid.innerHTML = window.BIDESTAN_SERVICES.map((service, index) => {
      const visual = service.image
        ? `<img class="service-logo" src="${escapeHtml(service.image)}" alt="لوگوی ${escapeHtml(service.title)}" loading="eager">`
        : `<span class="service-icon" aria-hidden="true">${icons[service.icon] || icons.office}</span>`;

      return `
        <article class="service-card accent-${escapeHtml(service.accent || 'green')}" style="--delay:${index * 70}ms">
          <div class="service-top">
            <div class="service-visual">${visual}</div>
            <span class="service-tag">سامانه داخلی</span>
          </div>
          <div class="service-content">
            <p class="service-subtitle" lang="en">${escapeHtml(service.subtitle)}</p>
            <h3>${escapeHtml(service.title)}</h3>
            <p class="service-description">${escapeHtml(service.description)}</p>
          </div>
          <a class="service-link" href="${escapeHtml(service.url)}" target="_blank" rel="noopener noreferrer" aria-label="ورود به ${escapeHtml(service.title)} در تب جدید">
            <span>ورود به سامانه</span>
            <span class="link-arrow">${icons.arrow}</span>
          </a>
        </article>`;
    }).join('');

    if (!grid.dataset.clickBound) {
      grid.dataset.clickBound = 'true';
      grid.addEventListener('click', (event) => {
        if (event.target.closest('.service-link')) return;
        const card = event.target.closest('.service-card');
        const link = card && card.querySelector('.service-link');
        if (link) window.open(link.href, '_blank', 'noopener');
      });
    }
  }

  function updateClock() {
    const now = new Date();
    const timeEl = document.querySelector('#currentTime');
    const dateEl = document.querySelector('#currentDate');
    if (timeEl) {
      timeEl.textContent = new Intl.DateTimeFormat('fa-IR', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).format(now);
    }
    if (dateEl) {
      try {
        dateEl.textContent = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        }).format(now);
      } catch (_) {
        dateEl.textContent = new Intl.DateTimeFormat('fa-IR', {
          year: 'numeric', month: 'long', day: 'numeric'
        }).format(now);
      }
    }
  }

  function setYear() {
    const year = document.querySelector('#year');
    if (year) year.textContent = new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date());
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    updateClock();
    setYear();
    setInterval(updateClock, 1000);
  });
})();
