(() => {
  const config = window.KAREN_CONFIG || {};
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const form = document.querySelector('#quote-form');
  const note = document.querySelector('#form-note');
  const phoneTarget = document.querySelector('#contact-phone');
  const whatsappLink = document.querySelector('#contact-whatsapp');
  const yearTarget = document.querySelector('#current-year');

  if (yearTarget) yearTarget.textContent = new Date().getFullYear();
  if (phoneTarget && config.phoneDisplay) {
    phoneTarget.textContent = config.phoneDisplay;
    if (config.phoneInternational) phoneTarget.href = `tel:${config.phoneInternational}`;
  }
  if (whatsappLink && config.whatsappNumber) {
    whatsappLink.href = `https://wa.me/${encodeURIComponent(config.whatsappNumber)}`;
  }

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'باز کردن منو' : 'بستن منو');
      nav.classList.toggle('is-open', !isOpen);
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'باز کردن منو');
      });
    });
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const service = String(data.get('service') || 'مشخص نشده');
      const message = String(data.get('message') || '').trim();

      if (!config.whatsappNumber) {
        if (note) note.textContent = 'ارسال واتساپ هنوز تنظیم نشده است. لطفاً از راه ارتباطی دیگری استفاده کنید.';
        return;
      }

      const body = [
        'سلام، برای ثبت سفارش با کارن پیام می‌دهم.',
        `نام: ${name}`,
        `شماره تماس: ${phone}`,
        `موضوع سفارش: ${service}`,
        `توضیحات: ${message || 'ندارد'}`
      ].join('\n');
      const url = `https://wa.me/${encodeURIComponent(config.whatsappNumber)}?text=${encodeURIComponent(body)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      if (note) note.textContent = 'پیام آماده شد؛ لطفاً آن را در واتساپ ارسال کنید.';
    });
  }

  // Render only real, supplied project photos. Never invent portfolio work.
  const portfolioGrid = document.querySelector('#portfolio-grid');
  const portfolioEmpty = document.querySelector('#portfolio-empty');
  const portfolioItems = Array.isArray(config.portfolioItems) ? config.portfolioItems : [];

  if (portfolioGrid && portfolioEmpty) {
    const validItems = portfolioItems.filter((item) => item && item.title && item.image);
    if (validItems.length) {
      portfolioEmpty.hidden = true;
      validItems.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'portfolio-card';

        const imageLink = document.createElement('a');
        imageLink.className = 'portfolio-photo';
        imageLink.href = item.image;
        imageLink.target = '_blank';
        imageLink.rel = 'noopener noreferrer';
        imageLink.setAttribute('aria-label', `نمایش تصویر ${item.title}`);

        const image = document.createElement('img');
        image.src = item.image;
        image.alt = item.alt || item.title;
        image.loading = 'lazy';
        image.decoding = 'async';
        imageLink.appendChild(image);

        const details = document.createElement('div');
        details.className = 'portfolio-card-details';
        const title = document.createElement('h3');
        title.textContent = item.title;
        details.appendChild(title);

        if (item.category) {
          const category = document.createElement('span');
          category.className = 'portfolio-category';
          category.textContent = item.category;
          details.appendChild(category);
        }
        if (item.description) {
          const description = document.createElement('p');
          description.textContent = item.description;
          details.appendChild(description);
        }
        card.append(imageLink, details);
        portfolioGrid.appendChild(card);
      });
    }
  }

})();
