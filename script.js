(() => {
  'use strict';

  const config = window.KAREN_CONFIG || {};
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const phoneDisplay = String(config.phoneDisplay || '۰۹۱۲ ۰۸۶ ۳۷۷۱');
  const phoneInternational = String(config.phoneInternational || '+989120863771').replace(/[^\d+]/g, '');
  const whatsappNumber = String(config.whatsappNumber || '989120863771').replace(/\D/g, '');

  function updateContactLinks() {
    $$('[data-phone-link]').forEach((link) => {
      link.href = `tel:${phoneInternational}`;
    });
    $$('[data-phone-display]').forEach((node) => {
      node.textContent = phoneDisplay;
    });
    $$('[data-whatsapp-link]').forEach((link) => {
      link.href = `https://wa.me/${encodeURIComponent(whatsappNumber)}`;
    });
  }

  const yearTarget = $('#current-year');
  if (yearTarget) yearTarget.textContent = String(new Date().getFullYear());
  updateContactLinks();

  function isSafeInstagramUrl(value) {
    try {
      const url = new URL(String(value || '').trim());
      return url.protocol === 'https:' && /(^|\.)instagram\.com$/i.test(url.hostname);
    } catch (_error) {
      return false;
    }
  }

  function updateInstagramLinks() {
    const instagramUrl = String(config.instagramUrl || '').trim();
    const ready = isSafeInstagramUrl(instagramUrl);
    $$('[data-instagram-link]').forEach((link) => {
      if (!ready) {
        link.hidden = true;
        link.removeAttribute('href');
        return;
      }
      link.hidden = false;
      link.href = instagramUrl;
    });
  }
  updateInstagramLinks();

  // Mobile navigation: keep its visual state and accessible state in sync.
  const menuButton = $('.menu-toggle');
  const nav = $('.main-nav');

  function setMenuOpen(open, returnFocus = false) {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
    nav.classList.toggle('is-open', open);
    if (returnFocus) menuButton.focus();
  }

  if (menuButton && nav) {
    const sectionLinks = $$('a[href^="#"]', nav).map((link) => ({ link, section: $(link.getAttribute('href')) }))
      .filter((item) => item.section && !item.section.hidden);

    if ('IntersectionObserver' in window && sectionLinks.length) {
      const sectionObserver = new IntersectionObserver((entries) => {
        const current = entries.filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!current) return;
        sectionLinks.forEach(({ link, section }) => {
          if (section === current.target) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }, { rootMargin: '-24% 0px -64% 0px', threshold: [0, 0.15, 0.35, 0.6] });
      sectionLinks.forEach(({ section }) => sectionObserver.observe(section));
    }

    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      setMenuOpen(open);
    });

    $$('a', nav).forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false, true);
      }
    });

    document.addEventListener('click', (event) => {
      if (menuButton.getAttribute('aria-expanded') !== 'true') return;
      const target = event.target;
      if (target instanceof Element && !nav.contains(target) && !menuButton.contains(target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    });
  }

  // Smart client-side quote builder. No backend, database, cookies or browser storage.
  const quoteForm = $('#quote-form');
  const quoteName = $('#customer-name');
  const quotePhone = $('#customer-phone');
  const serviceSelect = $('#service-type');
  const quoteDetails = $('#quote-details');
  const quoteExtraDetails = $('#quote-extra-details');
  const quotePreview = $('#quote-preview');
  const quotePreviewText = $('#quote-preview-text');
  const copyQuoteButton = $('#copy-quote');
  const whatsappSendLink = $('#whatsapp-send');
  const quoteStatus = $('#form-status');

  const quoteFields = {
    width: $('#quote-width'),
    height: $('#quote-height'),
    unit: $('#quote-unit'),
    quantity: $('#quote-quantity'),
    location: $('#quote-location'),
    installation: $('#quote-install'),
    design: $('#quote-design'),
    message: $('#customer-message')
  };

  const optionalValidationFields = [
    { field: quoteFields.width, errorId: 'width-error', message: 'عرض را به‌صورت عدد مثبت وارد کنید.' },
    { field: quoteFields.height, errorId: 'height-error', message: 'ارتفاع را به‌صورت عدد مثبت وارد کنید.' },
    { field: quoteFields.quantity, errorId: 'quantity-error', message: 'تعداد باید یک عدد صحیح مثبت باشد.' }
  ];
  const locationErrorId = 'location-error';
  const messageErrorId = 'message-error';

  const numeralMap = {
    '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
    '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
    '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
    '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9'
  };

  function toEnglishDigits(value) {
    return String(value == null ? '' : value).replace(/[۰-۹٠-٩]/g, (digit) => numeralMap[digit]);
  }

  function toPersianDigits(value) {
    return String(value == null ? '' : value).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);
  }

  // ITU-T numbering plan for Iran, CRA communication of 24 Aug 2026.
  // Mobile NSN prefixes: 900-905, 91, 920-923, 93, 990-994, 99510, 99550,
  // 996, 9981, 9982, 99830-99832, 99888, 99900-99903, 9991, 99921,
  // 99930-99934, 9995, 99969, 99977, 9998, 9999.
  function isAllocatedIranianMobileNsn(nsn) {
    if (!/^9\d{9}$/.test(nsn)) return false;
    if (/^9(?:0[0-5]|1\d|2[0-3]|3\d|9[0-4]|96)/.test(nsn)) return true;
    if (/^995(?:10|50)/.test(nsn)) return true;
    if (/^99(?:81|82|888)/.test(nsn)) return true;
    if (/^9983[0-2]/.test(nsn)) return true;
    if (/^999(?:0[0-3]|1\d|21|3[0-4]|5\d|69|77|8\d|9\d)/.test(nsn)) return true;
    return false;
  }

  function describeIranianMobileIssue(value) {
    const raw = String(value == null ? '' : value).trim();
    if (!raw) return 'شماره موبایل را وارد کنید؛ نمونه: ۰۹۱۲۳۴۵۶۷۸۹.';
    const converted = toEnglishDigits(raw);
    if (/[A-Za-z\u0600-\u06FF]/.test(converted)) return 'شماره موبایل فقط باید رقم باشد؛ نمونه: ۰۹۱۲۳۴۵۶۷۸۹.';
    let digits = converted.replace(/\D/g, '');
    if (digits.startsWith('0098')) digits = digits.slice(4);
    else if (digits.startsWith('98') && (digits.length === 12 || digits.length === 13)) digits = digits.slice(2);
    if (digits.length === 10 && digits.startsWith('9')) digits = `0${digits}`;
    if (/^0(?:1[1-9]|2[1-9]|3[1-9]|4[1-9]|5[1-9]|6[1-9]|7[1-9]|8[1-9])/.test(digits) || /^0[1-8]/.test(digits)) {
      return 'شماره ثابت پذیرفته نمی‌شود. شماره موبایل ایران را وارد کنید؛ نمونه: ۰۹۱۲۳۴۵۶۷۸۹.';
    }
    if (/^09\d{9}$/.test(digits) && !isAllocatedIranianMobileNsn(digits.slice(1))) {
      return 'پیش‌شماره این موبایل در طرح شماره‌گذاری ایران تخصیص داده نشده است.';
    }
    return 'شماره موبایل معتبر نیست؛ نمونه: ۰۹۱۲۳۴۵۶۷۸۹.';
  }

  function normalizeIranianMobile(value) {
    const raw = String(value == null ? '' : value).trim();
    if (!raw) return null;
    const converted = toEnglishDigits(raw);
    if (/[A-Za-z\u0600-\u06FF]/.test(converted)) return null;
    const hadPlus = converted.trim().startsWith('+');
    let digits = converted.replace(/\D/g, '');
    if (!digits) return null;
    if (hadPlus && digits.startsWith('00')) return null;
    if (digits.startsWith('0098')) digits = digits.slice(4);
    else if (digits.startsWith('98') && (digits.length === 12 || digits.length === 13)) digits = digits.slice(2);
    if (digits.length === 10 && digits.startsWith('9')) digits = `0${digits}`;
    if (!/^09\d{9}$/.test(digits)) return null;
    if (!isAllocatedIranianMobileNsn(digits.slice(1))) return null;
    return {
      national: digits,
      international: `+98${digits.slice(1)}`,
      whatsapp: `98${digits.slice(1)}`
    };
  }

  function formatIranianMobileDisplay(phone) {
    if (!phone || !phone.national) return '—';
    const national = phone.national;
    return toPersianDigits(`${national.slice(0, 4)} ${national.slice(4, 7)} ${national.slice(7)}`);
  }

  function cleanLine(value) {
    return String(value || '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
  }

  function setQuoteStatus(message, state = 'info') {
    if (!quoteStatus) return;
    quoteStatus.textContent = message;
    quoteStatus.dataset.state = state;
  }

  function readNumber(input) {
    if (!input) return null;
    const raw = toEnglishDigits(input.value).trim().replace(/[٫,]/g, '.');
    if (!raw) return null;
    // Deliberately accept decimal notation only; exponent and hexadecimal forms are not measurements.
    if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw)) return null;
    const value = Number(raw);
    return Number.isFinite(value) && value > 0 ? value : null;
  }

  function readQuantity(input) {
    if (!input) return null;
    const raw = toEnglishDigits(input.value).trim();
    if (!raw) return null;
    if (!/^\d+$/.test(raw)) return null;
    const value = Number(raw);
    return Number.isSafeInteger(value) && value >= 1 ? value : null;
  }

  function formatPersianMeasurement(value) {
    const formatted = Number.isInteger(value) ? String(value) : String(value).replace('.', '٫');
    return toPersianDigits(formatted);
  }

  function getService() {
    return serviceSelect ? serviceSelect.value : '';
  }

  function updateServiceFields(openDetails = false) {
    if (!serviceSelect || !quoteDetails) return;
    const service = getService();
    const unsure = service === 'هنوز مطمئن نیستم';
    const hasService = !!service;
    quoteDetails.hidden = !hasService;

    const sizeFields = $('#quote-size-fields');
    const quantityField = $('#quote-quantity-field');
    const locationField = $('#quote-location-field');
    const installField = $('#quote-install-field');
    const designField = $('#quote-design-field');
    const choiceFields = $('.quote-choice-grid');
    const unsureNote = $('#quote-unsure-note');

    if (sizeFields) sizeFields.hidden = unsure || !hasService;
    if (quantityField) quantityField.hidden = unsure || !hasService;
    if (locationField) locationField.hidden = !hasService;
    if (installField) installField.hidden = unsure || !hasService;
    if (designField) designField.hidden = unsure || !hasService;
    if (choiceFields) choiceFields.hidden = unsure || !hasService;
    if (unsureNote) unsureNote.hidden = !unsure;
    if (unsure || !hasService) clearOptionalFieldErrors();

    const hints = {
      'پلکسی': 'برای پلکسی، ابعاد تقریبی، تعداد و نیاز به نصب به بررسی سفارش کمک می‌کند.',
      'استیکر': 'برای استیکر، ابعاد و محل اجرا کمک می‌کند متریال و شیوه نصب بهتر بررسی شود.',
      'مش': 'برای مش، اندازه سطح و محل نصب اطلاعات مفیدی برای بررسی سفارش است.',
      'تابلو و حروف': 'برای تابلو و حروف، ابعاد تقریبی، محل اجرا و نیاز به نصب را در صورت اطلاع وارد کنید.',
      'سایر خدمات': 'هر مقدار از ابعاد، تعداد یا محل اجرا را که می‌دانید وارد کنید.',
      'هنوز مطمئن نیستم': 'اشکالی ندارد؛ برای شروع فقط نام و شماره تماس کافی است. می‌توانید محدوده یا توضیح کوتاهی هم اضافه کنید.'
    };
    const hint = $('#quote-service-hint');
    if (hint) hint.textContent = hints[service] || 'برای برآورد دقیق‌تر می‌توانید چند مورد اختیاری را اضافه کنید.';

    if (quoteExtraDetails && openDetails && hasService) quoteExtraDetails.open = true;
    if (quotePreview) quotePreview.hidden = !hasService;
    updateQuotePreview();
  }

  function buildQuoteMessage() {
    const service = getService();
    const name = cleanLine(quoteName && quoteName.value);
    const phone = normalizeIranianMobile(quotePhone && quotePhone.value);
    const lines = [
      'سلام، برای استعلام قیمت از کارن پیام می‌دهم.',
      `نام: ${name || '—'}`,
      `شماره تماس: ${phone ? formatIranianMobileDisplay(phone) : cleanLine(quotePhone && quotePhone.value) || '—'}`,
      `خدمت موردنظر: ${service || 'هنوز انتخاب نشده'}`
    ];

    if (service && service !== 'هنوز مطمئن نیستم') {
      const width = readNumber(quoteFields.width);
      const height = readNumber(quoteFields.height);
      const unit = quoteFields.unit ? quoteFields.unit.value : 'سانتی‌متر';
      if (width || height) {
        const dimensionParts = [];
        if (width) dimensionParts.push(`عرض ${formatPersianMeasurement(width)} ${unit}`);
        if (height) dimensionParts.push(`ارتفاع ${formatPersianMeasurement(height)} ${unit}`);
        lines.push(`ابعاد تقریبی: ${dimensionParts.join('، ')}`);
      }

      const quantity = readQuantity(quoteFields.quantity);
      if (quantity !== null) lines.push(`تعداد: ${toPersianDigits(quantity)}`);

      if (quoteFields.installation && quoteFields.installation.value) {
        lines.push(`نیاز به نصب: ${quoteFields.installation.value}`);
      }
      if (quoteFields.design && quoteFields.design.value) {
        lines.push(`نیاز به طراحی: ${quoteFields.design.value}`);
      }
    }

    const location = cleanLine(quoteFields.location && quoteFields.location.value);
    if (location) lines.push(`محدوده اجرای پروژه: ${location}`);

    const message = cleanLine(quoteFields.message && quoteFields.message.value);
    if (message) lines.push(`توضیحات تکمیلی: ${message}`);

    lines.push('لطفاً برای بررسی و اعلام برآورد راهنمایی‌ام کنید.');
    return lines.join('\n');
  }

  function setInlineFieldError(field, errorId, message) {
    const errorNode = errorId ? $(`#${errorId}`) : null;
    if (errorNode) errorNode.textContent = message || '';
    if (field) {
      if (message) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }
  }

  function clearOptionalFieldErrors() {
    optionalValidationFields.forEach(({ field, errorId }) => {
      if (!field) return;
      field.setCustomValidity('');
      setInlineFieldError(field, errorId, '');
    });
  }

  function validateOptionalField(field, errorId, message) {
    if (!field) return true;
    const raw = toEnglishDigits(field.value).trim();
    const valid = !raw || (field === quoteFields.quantity ? readQuantity(field) !== null : readNumber(field) !== null);
    field.setCustomValidity(valid ? '' : message);
    setInlineFieldError(field, errorId, valid ? '' : message);
    return valid;
  }

  function validateLocationField() {
    const field = quoteFields.location;
    if (!field) return true;
    const value = cleanLine(field.value);
    const valid = !value || (value.length >= 2 && value.length <= 120);
    const message = valid ? '' : 'محدوده اجرا را با حداقل دو نویسه وارد کنید.';
    field.setCustomValidity(message);
    setInlineFieldError(field, locationErrorId, message);
    return valid;
  }

  function validateMessageField() {
    const field = quoteFields.message;
    if (!field) return true;
    const value = cleanLine(field.value);
    const valid = !value || (value.length >= 3 && value.length <= 700);
    const message = valid ? '' : 'توضیح تکمیلی را با حداقل سه نویسه بنویسید یا خالی بگذارید.';
    field.setCustomValidity(message);
    setInlineFieldError(field, messageErrorId, message);
    return valid;
  }

  function areOptionalFieldsValid() {
    if (!getService() || getService() === 'هنوز مطمئن نیستم') return true;
    return optionalValidationFields.every(({ field }) => {
      if (!field || !String(field.value || '').trim()) return true;
      return field === quoteFields.quantity ? readQuantity(field) !== null : readNumber(field) !== null;
    });
  }

  function isQuoteValid(showMessage = true) {
    if (!quoteForm) return false;
    const nameValue = cleanLine(quoteName && quoteName.value);
    const normalizedPhone = normalizeIranianMobile(quotePhone && quotePhone.value);
    const service = getService();

    if (quoteName) {
      quoteName.setCustomValidity(nameValue.length >= 2 ? '' : 'نام را با حداقل دو حرف وارد کنید.');
      setInlineFieldError(quoteName, 'name-error', nameValue.length >= 2 ? '' : 'نام را با حداقل دو حرف وارد کنید.');
    }
    if (quotePhone) {
      const phoneIssue = normalizedPhone ? '' : describeIranianMobileIssue(quotePhone && quotePhone.value);
      quotePhone.setCustomValidity(phoneIssue);
      setInlineFieldError(quotePhone, 'phone-error', phoneIssue);
    }
    if (serviceSelect) {
      serviceSelect.setCustomValidity(service ? '' : 'لطفاً خدمت موردنظر را انتخاب کنید یا «هنوز مطمئن نیستم» را بزنید.');
      setInlineFieldError(serviceSelect, 'service-error', service ? '' : 'یک خدمت انتخاب کنید یا «هنوز مطمئن نیستم» را بزنید.');
    }

    let optionalFieldsValid = true;
    if (service && service !== 'هنوز مطمئن نیستم') {
      optionalValidationFields.forEach(({ field, errorId, message }) => {
        if (field && !validateOptionalField(field, errorId, message)) optionalFieldsValid = false;
      });
    } else {
      clearOptionalFieldErrors();
    }
    if (!validateLocationField()) optionalFieldsValid = false;
    if (!validateMessageField()) optionalFieldsValid = false;

    const valid = nameValue.length >= 2 && !!normalizedPhone && !!service && optionalFieldsValid;
    if (!valid && showMessage) {
      setQuoteStatus(
        optionalFieldsValid
          ? 'برای آماده‌کردن متن درخواست، نام، شماره موبایل معتبر و نوع خدمت را تکمیل کنید.'
          : 'لطفاً مقدار ابعاد یا تعداد را بررسی کنید.',
        'error'
      );
      const firstInvalid = [quoteName, quotePhone, serviceSelect, ...optionalValidationFields.map(({ field }) => field), quoteFields.location, quoteFields.message]
        .find((field) => field && field.getAttribute('aria-invalid') === 'true' && !field.closest('[hidden]'));
      if (firstInvalid) {
        const closedDetails = firstInvalid.closest('details:not([open])');
        if (closedDetails) closedDetails.open = true;
        firstInvalid.focus();
      }
    }
    return valid;
  }

  function updateQuotePreview() {
    if (!quoteForm || !quotePreviewText || !serviceSelect) return;
    if (!getService()) {
      quotePreviewText.textContent = 'پس از انتخاب خدمت، پیش‌نمایش پیام اینجا نمایش داده می‌شود.';
      if (whatsappSendLink) { whatsappSendLink.removeAttribute('aria-disabled'); whatsappSendLink.href = '#quote-form'; }
      if (copyQuoteButton) copyQuoteButton.disabled = true;
      return;
    }

    const message = buildQuoteMessage();
    quotePreviewText.textContent = message;
    const locationValue = cleanLine(quoteFields.location && quoteFields.location.value);
    const messageValue = cleanLine(quoteFields.message && quoteFields.message.value);
    const valid = cleanLine(quoteName && quoteName.value).length >= 2 &&
      !!normalizeIranianMobile(quotePhone && quotePhone.value) &&
      !!getService() && areOptionalFieldsValid() &&
      (!locationValue || (locationValue.length >= 2 && locationValue.length <= 120)) &&
      (!messageValue || (messageValue.length >= 3 && messageValue.length <= 700));

    if (valid && quoteStatus && quoteStatus.dataset.state === 'error') setQuoteStatus('', 'info');
    if (copyQuoteButton) copyQuoteButton.disabled = !valid;
    if (whatsappSendLink) {
      whatsappSendLink.removeAttribute('aria-disabled');
      whatsappSendLink.href = valid
        ? `https://wa.me/${encodeURIComponent(whatsappNumber)}?text=${encodeURIComponent(message)}`
        : '#quote-form';
    }
  }

  if (quoteForm && quoteName && quotePhone && serviceSelect) {
    serviceSelect.addEventListener('change', () => {
      updateServiceFields(false);
      setInlineFieldError(serviceSelect, 'service-error', '');
      updateQuotePreview();
      setQuoteStatus('', 'info');
    });

    quoteName.addEventListener('input', () => {
      if (cleanLine(quoteName.value).length >= 2) setInlineFieldError(quoteName, 'name-error', '');
    });
    quotePhone.addEventListener('input', () => {
      if (normalizeIranianMobile(quotePhone.value)) setInlineFieldError(quotePhone, 'phone-error', '');
    });

    [quoteName, quotePhone, quoteFields.width, quoteFields.height, quoteFields.unit,
      quoteFields.quantity, quoteFields.location, quoteFields.installation,
      quoteFields.design, quoteFields.message].filter(Boolean).forEach((field) => {
      field.addEventListener('input', updateQuotePreview);
      field.addEventListener('change', updateQuotePreview);
    });

    optionalValidationFields.forEach(({ field, errorId, message }) => {
      if (!field) return;
      const refreshError = () => {
        if (field.getAttribute('aria-invalid') === 'true') validateOptionalField(field, errorId, message);
        updateQuotePreview();
      };
      field.addEventListener('input', refreshError);
      field.addEventListener('change', refreshError);
    });

    [quoteFields.location, quoteFields.message].filter(Boolean).forEach((field) => {
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          if (field === quoteFields.location) validateLocationField();
          else validateMessageField();
        }
        updateQuotePreview();
      });
    });

    // Keep the persistent mobile contact bar out of the way while the quote form is in use.
    quoteForm.addEventListener('focusin', () => document.body.classList.add('form-interacting'));
    quoteForm.addEventListener('focusout', (event) => {
      if (!quoteForm.contains(event.relatedTarget)) document.body.classList.remove('form-interacting');
    });

    quotePhone.addEventListener('blur', () => {
      const normalized = normalizeIranianMobile(quotePhone.value);
      if (normalized) {
        const digits = normalized.national;
        quotePhone.value = toPersianDigits(`${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`);
        quotePhone.setCustomValidity('');
        quotePhone.removeAttribute('aria-invalid');
      }
      updateQuotePreview();
    });

    // Selecting a service card takes the visitor to the form with that service preselected.
    $$('[data-quote-service]').forEach((link) => {
      link.addEventListener('click', () => {
        const requestedService = link.getAttribute('data-quote-service') || '';
        const optionExists = Array.from(serviceSelect.options).some((option) => option.value === requestedService);
        if (!optionExists) return;
        serviceSelect.value = requestedService;
        updateServiceFields(true);
        updateQuotePreview();
        setQuoteStatus(`خدمت «${requestedService}» انتخاب شد. اطلاعات ضروری را تکمیل کنید.`, 'info');
      });
    });

    if (copyQuoteButton) {
      copyQuoteButton.addEventListener('click', async () => {
        if (!isQuoteValid(true)) return;
        const text = buildQuoteMessage();
        try {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            await navigator.clipboard.writeText(text);
          } else {
            throw new Error('Clipboard API unavailable');
          }
          setQuoteStatus('متن درخواست کپی شد؛ هنوز برای کارن ارسال نشده است.', 'success');
        } catch (_error) {
          const helper = document.createElement('textarea');
          helper.value = text;
          helper.setAttribute('readonly', '');
          helper.style.position = 'fixed';
          helper.style.opacity = '0';
          helper.style.pointerEvents = 'none';
          document.body.appendChild(helper);
          helper.select();
          let copied = false;
          try {
            copied = document.execCommand('copy');
          } catch (_copyError) {
            copied = false;
          }
          helper.remove();
          setQuoteStatus(
            copied
              ? 'متن درخواست کپی شد؛ هنوز برای کارن ارسال نشده است.'
              : 'کپی خودکار انجام نشد. متن پیش‌نمایش را انتخاب و دستی کپی کنید.',
            copied ? 'success' : 'warning'
          );
        }
      });
    }

    if (whatsappSendLink) {
      whatsappSendLink.addEventListener('click', (event) => {
        if (!isQuoteValid(true)) {
          event.preventDefault();
          return;
        }
        const message = buildQuoteMessage();
        whatsappSendLink.href = `https://wa.me/${encodeURIComponent(whatsappNumber)}?text=${encodeURIComponent(message)}`;
        setQuoteStatus(
          'متن برای واتساپ آماده است. پس از باز شدن واتساپ، پیام را بررسی و دکمه ارسال را خودتان بزنید. باز شدن واتساپ به معنی ثبت یا ارسال سفارش نیست.',
          'info'
        );
      });
    }

    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (isQuoteValid(true)) {
        setQuoteStatus('برای ادامه، متن را کپی کنید یا واتساپ را باز کنید؛ هیچ اطلاعاتی از این صفحه به‌صورت خودکار ارسال یا ذخیره نمی‌شود.', 'info');
      }
    });

    updateServiceFields(false);
    updateQuotePreview();

    // Allow service detail pages to preselect a quote service through a URL query.
    // Example: /?service=استیکر#contact. No customer data is read or stored.
    const requestedServiceFromUrl = new URLSearchParams(window.location.search).get('service');
    if (requestedServiceFromUrl) {
      const matchingOption = Array.from(serviceSelect.options).find((option) => option.value === requestedServiceFromUrl);
      if (matchingOption) {
        serviceSelect.value = matchingOption.value;
        updateServiceFields(true);
        updateQuotePreview();
        setQuoteStatus(`خدمت «${matchingOption.value}» از صفحه خدمات انتخاب شد. اطلاعات ضروری را تکمیل کنید.`, 'info');
      }
    }
  }

  // Professional portfolio: data-driven, local assets only, and real-project approval gated.
  const portfolioSection = $('#portfolio');
  const portfolioGrid = $('#portfolio-grid');
  const portfolioEmpty = $('#portfolio-empty');
  const portfolioFilters = $('#portfolio-filters');
  const portfolioCount = $('#portfolio-count');
  const portfolioLinks = $$('[data-portfolio-link], a[href="#portfolio"]');
  const rawPortfolioItems = Array.isArray(window.KAREN_PORTFOLIO)
    ? window.KAREN_PORTFOLIO
    : (Array.isArray(config.portfolioItems) ? config.portfolioItems : []);

  const detailDialog = $('#portfolio-detail-dialog');
  const detailMedia = $('#portfolio-detail-media');
  const detailCopy = $('#portfolio-detail-copy');
  const detailTitle = $('#portfolio-detail-title');
  const lightboxDialog = $('#portfolio-lightbox');
  const lightboxImage = $('#portfolio-lightbox-image');
  const lightboxCaption = $('#portfolio-lightbox-caption');
  const lightboxCount = $('#portfolio-lightbox-count');
  const lightboxPrev = $('#portfolio-lightbox-prev');
  const lightboxNext = $('#portfolio-lightbox-next');
  const lightboxStage = $('#portfolio-lightbox-stage');
  const swipeHint = $('#portfolio-swipe-hint');

  let activeProject = null;
  let activeImageIndex = 0;
  let detailReturnFocus = null;
  let lightboxReturnFocus = null;
  let touchStartX = null;
  let activeFilter = 'all';
  let availablePortfolioProjects = [];

  function isSafePortfolioPath(path) {
    return typeof path === 'string' &&
      /^assets\/portfolio\/[A-Za-z0-9._/-]+\.(?:avif|webp|png|jpe?g)$/i.test(path) &&
      !path.includes('..') && !path.includes('\\');
  }

  function normalizeSrcset(entries) {
    if (!Array.isArray(entries)) return '';
    return entries
      .filter((entry) => entry && isSafePortfolioPath(entry.src) && Number.isInteger(Number(entry.width)) && Number(entry.width) > 0)
      .map((entry) => `${entry.src} ${Number(entry.width)}w`)
      .join(', ');
  }

  function normalizePortfolioImage(rawImage, fallbackAlt = '') {
    if (typeof rawImage === 'string') rawImage = { src: rawImage };
    if (!rawImage || typeof rawImage !== 'object' || !isSafePortfolioPath(rawImage.src)) return null;
    const image = {
      src: rawImage.src,
      alt: typeof rawImage.alt === 'string' && rawImage.alt.trim() ? rawImage.alt.trim() : fallbackAlt,
      caption: typeof rawImage.caption === 'string' ? rawImage.caption.trim() : '',
      width: Number.isInteger(Number(rawImage.width)) && Number(rawImage.width) > 0 ? Number(rawImage.width) : 1200,
      height: Number.isInteger(Number(rawImage.height)) && Number(rawImage.height) > 0 ? Number(rawImage.height) : 900,
      avif: isSafePortfolioPath(rawImage.avif) ? rawImage.avif : '',
      srcset: normalizeSrcset(rawImage.srcset),
      avifSrcset: normalizeSrcset(rawImage.avifSrcset)
    };
    return image;
  }

  function normalizePortfolioProject(rawProject) {
    if (!rawProject || typeof rawProject !== 'object') return null;
    if (rawProject.isRealProject !== true || rawProject.permissionToPublish !== true ||
        rawProject.privacyReviewed !== true || rawProject.published !== true) return null;
    const title = typeof rawProject.title === 'string' ? rawProject.title.trim() : '';
    const id = typeof rawProject.id === 'string' ? rawProject.id.trim() : '';
    if (!title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) return null;

    const serviceType = typeof rawProject.serviceType === 'string' ? rawProject.serviceType.trim() : '';
    const rawImages = Array.isArray(rawProject.images) ? rawProject.images : [];
    const images = rawImages.map((image) => normalizePortfolioImage(image, title)).filter(Boolean);
    const cover = normalizePortfolioImage(rawProject.cover || rawProject.image || images[0], title);
    if (!cover) return null;

    const before = rawProject.beforeAfter && normalizePortfolioImage(rawProject.beforeAfter.before, `${title}؛ پیش از اجرا`);
    const after = rawProject.beforeAfter && normalizePortfolioImage(rawProject.beforeAfter.after, `${title}؛ پس از اجرا`);
    const beforeAfter = before && after ? { before, after } : null;
    const galleryImages = [];
    [cover, ...images, ...(beforeAfter ? [before, after] : [])].forEach((image) => {
      if (image && !galleryImages.some((existing) => existing.src === image.src)) galleryImages.push(image);
    });

    return {
      id,
      title,
      serviceType,
      materials: Array.isArray(rawProject.materials) ? rawProject.materials.filter((value) => typeof value === 'string' && value.trim()).map((value) => value.trim()) : [],
      description: typeof rawProject.description === 'string' ? rawProject.description.trim() : '',
      location: typeof rawProject.location === 'string' ? rawProject.location.trim() : '',
      executionDetails: Array.isArray(rawProject.executionDetails) ? rawProject.executionDetails.filter((value) => typeof value === 'string' && value.trim()).map((value) => value.trim()) : [],
      cover,
      galleryImages,
      beforeAfter
    };
  }

  function makePortfolioPicture(imageData, options = {}) {
    const picture = document.createElement('picture');
    if (imageData.avif || imageData.avifSrcset) {
      const source = document.createElement('source');
      source.type = 'image/avif';
      if (imageData.avifSrcset) source.srcset = imageData.avifSrcset;
      else source.srcset = imageData.avif;
      picture.appendChild(source);
    }
    const image = document.createElement('img');
    image.src = imageData.src;
    if (imageData.srcset) image.srcset = imageData.srcset;
    image.sizes = options.sizes || '(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 360px';
    image.alt = imageData.alt || '';
    image.width = imageData.width;
    image.height = imageData.height;
    image.loading = options.loading || 'lazy';
    image.decoding = 'async';
    if (options.fetchPriority) image.fetchPriority = options.fetchPriority;
    picture.appendChild(image);
    return { picture, image };
  }

  function addPortfolioMeta(container, label, value) {
    if (!value || (Array.isArray(value) && !value.length)) return;
    const row = document.createElement('div');
    row.className = 'portfolio-meta-item';
    const term = document.createElement('dt');
    term.textContent = label;
    const description = document.createElement('dd');
    description.textContent = Array.isArray(value) ? value.join('، ') : value;
    row.append(term, description);
    container.appendChild(row);
  }

  function closeDialog(dialog) {
    if (dialog && dialog.open && typeof dialog.close === 'function') dialog.close();
    else if (dialog) dialog.removeAttribute('open');
  }

  function openPortfolioDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function renderPortfolioCard(project) {
    const card = document.createElement('article');
    card.className = 'portfolio-card';
    card.dataset.projectId = project.id;
    card.dataset.service = project.serviceType;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'portfolio-card-trigger';
    trigger.setAttribute('aria-label', `مشاهده جزئیات پروژه ${project.title}`);

    const media = document.createElement('span');
    media.className = 'portfolio-card-media';
    const rendered = makePortfolioPicture(project.cover);
    rendered.picture.classList.add('portfolio-card-picture');
    rendered.image.classList.add('portfolio-card-image');
    let fallbackIndex = project.galleryImages.findIndex((image) => image.src === project.cover.src);
    rendered.image.addEventListener('error', () => {
      rendered.picture.querySelectorAll('source').forEach((source) => source.remove());
      fallbackIndex += 1;
      if (fallbackIndex < project.galleryImages.length) {
        project.cover = project.galleryImages[fallbackIndex];
        rendered.image.srcset = '';
        rendered.image.src = project.cover.src;
        rendered.image.alt = project.cover.alt || project.title;
      } else {
        card.remove();
        availablePortfolioProjects = availablePortfolioProjects.filter((candidate) => candidate.id !== project.id);
        renderPortfolioFilters(availablePortfolioProjects);
        syncPortfolioVisibility();
      }
    });
    media.appendChild(rendered.picture);
    const openLabel = document.createElement('span');
    openLabel.className = 'portfolio-open-label';
    openLabel.textContent = 'مشاهده پروژه';
    media.appendChild(openLabel);

    const details = document.createElement('span');
    details.className = 'portfolio-card-details';
    const title = document.createElement('span');
    title.className = 'portfolio-card-title';
    title.textContent = project.title;
    details.appendChild(title);
    if (project.serviceType) {
      const category = document.createElement('span');
      category.className = 'portfolio-category';
      category.textContent = project.serviceType;
      details.appendChild(category);
    }
    if (project.description) {
      const description = document.createElement('span');
      description.className = 'portfolio-card-description';
      description.textContent = project.description;
      details.appendChild(description);
    }
    trigger.append(media, details);
    trigger.addEventListener('click', () => openProjectDetails(project, trigger));
    card.appendChild(trigger);
    portfolioGrid.appendChild(card);
  }

  function renderProjectDetails(project) {
    if (!detailMedia || !detailCopy || !detailTitle) return;
    detailMedia.replaceChildren();
    detailCopy.replaceChildren();
    detailTitle.textContent = project.title;
    detailCopy.appendChild(detailTitle);

    const gallery = document.createElement('div');
    gallery.className = 'portfolio-detail-gallery';
    const mainButton = document.createElement('button');
    mainButton.type = 'button';
    mainButton.className = 'portfolio-detail-main-image';
    mainButton.setAttribute('aria-label', 'نمایش تصویر بزرگ');
    const mainRendered = makePortfolioPicture(project.cover, { loading: 'eager', sizes: '(max-width: 700px) 92vw, 50vw' });
    mainRendered.image.classList.add('portfolio-detail-main-img');
    mainButton.appendChild(mainRendered.picture);
    mainButton.addEventListener('click', () => openPortfolioLightbox(project, project.galleryImages.findIndex((image) => image.src === project.cover.src), mainButton));
    mainRendered.image.addEventListener('error', () => mainButton.remove());
    gallery.appendChild(mainButton);

    if (project.galleryImages.length > 1) {
      const thumbs = document.createElement('div');
      thumbs.className = 'portfolio-detail-thumbs';
      project.galleryImages.forEach((imageData, index) => {
        if (imageData.src === project.cover.src) return;
        const thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.className = 'portfolio-detail-thumb';
        thumb.setAttribute('aria-label', `نمایش تصویر ${toPersianDigits(index + 1)}`);
        const rendered = makePortfolioPicture(imageData, { sizes: '110px' });
        rendered.image.alt = imageData.alt || project.title;
        rendered.image.addEventListener('error', () => {
          thumb.remove();
          project.galleryImages = project.galleryImages.filter((candidate) => candidate.src !== imageData.src);
        }, { once: true });
        thumb.appendChild(rendered.picture);
        thumb.addEventListener('click', () => openPortfolioLightbox(project, project.galleryImages.findIndex((candidate) => candidate.src === imageData.src), thumb));
        thumbs.appendChild(thumb);
      });
      gallery.appendChild(thumbs);
    }
    detailMedia.appendChild(gallery);

    const meta = document.createElement('dl');
    meta.className = 'portfolio-meta-list';
    addPortfolioMeta(meta, 'نوع خدمت', project.serviceType);
    addPortfolioMeta(meta, 'متریال', project.materials);
    addPortfolioMeta(meta, 'محدوده اجرا', project.location);
    if (meta.children.length) detailCopy.appendChild(meta);

    if (project.description) {
      const description = document.createElement('p');
      description.className = 'portfolio-detail-description';
      description.textContent = project.description;
      detailCopy.appendChild(description);
    }

    if (project.executionDetails.length) {
      const heading = document.createElement('h4');
      heading.className = 'portfolio-detail-subheading';
      heading.textContent = 'جزئیات اجرا';
      const list = document.createElement('ul');
      list.className = 'portfolio-execution-list';
      project.executionDetails.forEach((detail) => {
        const item = document.createElement('li');
        item.textContent = detail;
        list.appendChild(item);
      });
      detailCopy.append(heading, list);
    }

    if (project.beforeAfter) {
      const compare = document.createElement('section');
      compare.className = 'portfolio-before-after';
      const compareHeading = document.createElement('h4');
      compareHeading.textContent = 'مقایسه قبل و بعد اجرا';
      const frame = document.createElement('div');
      frame.className = 'portfolio-compare-frame';
      frame.style.setProperty('--compare-split', '50%');
      const beforeImage = makePortfolioPicture(project.beforeAfter.before, { loading: 'lazy', sizes: '(max-width: 700px) 92vw, 42vw' });
      const afterImage = makePortfolioPicture(project.beforeAfter.after, { loading: 'lazy', sizes: '(max-width: 700px) 92vw, 42vw' });
      beforeImage.image.classList.add('portfolio-compare-before');
      afterImage.picture.classList.add('portfolio-compare-after-wrap');
      afterImage.image.classList.add('portfolio-compare-after');
      const compareRange = document.createElement('input');
      compareRange.type = 'range';
      compareRange.min = '0';
      compareRange.max = '100';
      compareRange.value = '50';
      compareRange.step = '1';
      compareRange.dir = 'ltr';
      compareRange.className = 'portfolio-compare-range';
      compareRange.setAttribute('aria-label', 'میزان نمایش تصویر بعد از اجرا');
      compareRange.addEventListener('input', () => frame.style.setProperty('--compare-split', `${compareRange.value}%`));
      const beforeLabel = document.createElement('span');
      beforeLabel.className = 'portfolio-compare-label portfolio-compare-label-before';
      beforeLabel.textContent = 'قبل';
      const afterLabel = document.createElement('span');
      afterLabel.className = 'portfolio-compare-label portfolio-compare-label-after';
      afterLabel.textContent = 'بعد';
      frame.append(beforeImage.picture, afterImage.picture, beforeLabel, afterLabel, compareRange);
      const hideIfBroken = () => { compare.hidden = true; };
      beforeImage.image.addEventListener('error', hideIfBroken, { once: true });
      afterImage.image.addEventListener('error', hideIfBroken, { once: true });
      compare.append(compareHeading, frame);
      detailCopy.appendChild(compare);
    }

    const serviceOptionExists = serviceSelect && project.serviceType &&
      Array.from(serviceSelect.options).some((option) => option.value === project.serviceType);
    if (serviceOptionExists) {
      const orderButton = document.createElement('button');
      orderButton.type = 'button';
      orderButton.className = 'button button-primary portfolio-order-button';
      orderButton.textContent = 'سفارش مشابه این پروژه';
      orderButton.addEventListener('click', () => {
        serviceSelect.value = project.serviceType;
        if (quoteFields.message) {
          const projectNote = `درخواست مشابه پروژه «${project.title}»`;
          const currentMessage = cleanLine(quoteFields.message.value);
          if (!currentMessage.includes(projectNote)) {
            quoteFields.message.value = currentMessage ? `${currentMessage}\n${projectNote}` : projectNote;
          }
        }
        serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
        updateQuotePreview();
        closeDialog(detailDialog);
        const contactSection = $('#contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        serviceSelect.focus({ preventScroll: true });
      });
      detailCopy.appendChild(orderButton);
    }
  }

  function openProjectDetails(project, trigger) {
    activeProject = project;
    detailReturnFocus = trigger || null;
    renderProjectDetails(project);
    openPortfolioDialog(detailDialog);
  }

  function renderLightboxImage() {
    if (!activeProject || !activeProject.galleryImages.length || !lightboxImage) return;
    const imageData = activeProject.galleryImages[activeImageIndex];
    lightboxImage.onerror = () => {
      activeProject.galleryImages.splice(activeImageIndex, 1);
      if (!activeProject.galleryImages.length) {
        closeDialog(lightboxDialog);
        return;
      }
      activeImageIndex = Math.min(activeImageIndex, activeProject.galleryImages.length - 1);
      renderLightboxImage();
    };
    lightboxImage.src = imageData.src;
    lightboxImage.alt = imageData.alt || activeProject.title;
    lightboxImage.width = imageData.width;
    lightboxImage.height = imageData.height;
    lightboxCaption.textContent = imageData.caption || imageData.alt || activeProject.title;
    lightboxCount.textContent = `${toPersianDigits(activeImageIndex + 1)} از ${toPersianDigits(activeProject.galleryImages.length)}`;
    const multiple = activeProject.galleryImages.length > 1;
    lightboxPrev.hidden = !multiple;
    lightboxNext.hidden = !multiple;
    if (swipeHint) swipeHint.hidden = !multiple;
  }

  function openPortfolioLightbox(project, index, returnFocus) {
    if (!project || !project.galleryImages.length) return;
    activeProject = project;
    activeImageIndex = Math.max(0, Math.min(index, project.galleryImages.length - 1));
    lightboxReturnFocus = returnFocus || null;
    renderLightboxImage();
    openPortfolioDialog(lightboxDialog);
  }

  function moveLightbox(direction) {
    if (!activeProject || activeProject.galleryImages.length < 2) return;
    const count = activeProject.galleryImages.length;
    activeImageIndex = (activeImageIndex + direction + count) % count;
    renderLightboxImage();
  }

  function renderPortfolioFilters(projects) {
    if (!portfolioFilters) return;
    const categories = [...new Set(projects.map((project) => project.serviceType).filter(Boolean))];
    const filterNoLongerExists = activeFilter !== 'all' && !categories.includes(activeFilter);
    if (filterNoLongerExists) activeFilter = 'all';
    const shouldShow = projects.length >= 4 && categories.length >= 2;
    portfolioFilters.replaceChildren();
    portfolioFilters.hidden = !shouldShow;
    if (!shouldShow || filterNoLongerExists) {
      activeFilter = 'all';
      $$('.portfolio-card', portfolioGrid).forEach((card) => { card.hidden = false; });
    }
    if (!shouldShow) return;
    const options = [{ value: 'all', label: 'همه پروژه‌ها' }, ...categories.map((category) => ({ value: category, label: category }))];
    options.forEach((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'portfolio-filter-button';
      button.dataset.filter = option.value;
      button.textContent = option.label;
      button.setAttribute('aria-pressed', String(activeFilter === option.value));
      button.addEventListener('click', () => {
        activeFilter = option.value;
        $$('.portfolio-filter-button', portfolioFilters).forEach((filterButton) => {
          filterButton.setAttribute('aria-pressed', String(filterButton.dataset.filter === activeFilter));
        });
        $$('.portfolio-card', portfolioGrid).forEach((card) => {
          card.hidden = activeFilter !== 'all' && card.dataset.service !== activeFilter;
        });
        updatePortfolioCount();
      });
      portfolioFilters.appendChild(button);
    });
  }

  function updatePortfolioCount() {
    if (!portfolioCount || !portfolioGrid) return;
    const cards = $$('.portfolio-card', portfolioGrid);
    const visible = cards.filter((card) => !card.hidden);
    portfolioCount.hidden = cards.length === 0;
    portfolioCount.textContent = `${toPersianDigits(visible.length)} پروژه`;
  }

  function syncPortfolioVisibility() {
    if (!portfolioGrid || !portfolioSection) return;
    const cards = $$('.portfolio-card', portfolioGrid);
    const hasCards = cards.length > 0;
    portfolioSection.hidden = !hasCards;
    portfolioLinks.forEach((link) => { link.hidden = !hasCards; });
    if (portfolioEmpty) portfolioEmpty.hidden = true;
    if (!hasCards && portfolioFilters) portfolioFilters.hidden = true;
    updatePortfolioCount();
  }

  if (portfolioGrid && portfolioSection) {
    const validProjects = rawPortfolioItems.map(normalizePortfolioProject).filter(Boolean);
    availablePortfolioProjects = validProjects.slice();
    validProjects.forEach(renderPortfolioCard);
    renderPortfolioFilters(availablePortfolioProjects);
    syncPortfolioVisibility();

    if (detailDialog) {
      $$('[data-close-portfolio-detail]', detailDialog).forEach((button) => button.addEventListener('click', () => closeDialog(detailDialog)));
      detailDialog.addEventListener('click', (event) => { if (event.target === detailDialog) closeDialog(detailDialog); });
      detailDialog.addEventListener('close', () => {
        if (detailReturnFocus && document.contains(detailReturnFocus)) detailReturnFocus.focus();
      });
    }

    if (lightboxDialog) {
      $$('[data-close-portfolio-lightbox]', lightboxDialog).forEach((button) => button.addEventListener('click', () => closeDialog(lightboxDialog)));
      lightboxDialog.addEventListener('click', (event) => { if (event.target === lightboxDialog) closeDialog(lightboxDialog); });
      lightboxDialog.addEventListener('close', () => {
        if (lightboxReturnFocus && document.contains(lightboxReturnFocus)) lightboxReturnFocus.focus();
      });
      if (lightboxPrev) lightboxPrev.addEventListener('click', () => moveLightbox(-1));
      if (lightboxNext) lightboxNext.addEventListener('click', () => moveLightbox(1));
      document.addEventListener('keydown', (event) => {
        if (!lightboxDialog.open) return;
        if (event.key === 'ArrowLeft') { event.preventDefault(); moveLightbox(-1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); moveLightbox(1); }
      });
      if (lightboxStage) {
        lightboxStage.addEventListener('pointerdown', (event) => {
          if (event.pointerType === 'touch') touchStartX = event.clientX;
        });
        lightboxStage.addEventListener('pointerup', (event) => {
          if (touchStartX === null || event.pointerType !== 'touch') return;
          const delta = event.clientX - touchStartX;
          touchStartX = null;
          if (Math.abs(delta) > 48) moveLightbox(delta < 0 ? 1 : -1);
        });
        lightboxStage.addEventListener('pointercancel', () => { touchStartX = null; });
      }
    }
  }

})();
