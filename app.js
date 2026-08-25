(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('[data-header]');
  const progressBar = document.querySelector('.scroll-progress span');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const heroImage = document.querySelector('.hero-image');

  const serviceData = {
    commercialPlumbing: {
      index: '01 / 04',
      label: 'Reliable services for active sites',
      title: 'Commercial plumbing',
      description: 'Licensed plumbing and hydraulic delivery for commercial and industrial environments, coordinated around programme, compliance and other trades.',
      items: ['Water, sanitary and drainage', 'HVAC and gas plumbing', 'Construction plumbing'],
      image: 'assets/commercial-plumbing.jpg',
      alt: 'Commercial plumbing and hydraulic pipe installation',
      link: 'Discuss commercial plumbing'
    },
    commercialBuilding: {
      index: '02 / 04',
      label: 'Construction that works around business',
      title: 'Commercial construction',
      description: 'Commercial building, upgrades and refurbishments delivered with practical staging, trade coordination and clear site communication.',
      items: ['Commercial building works', 'Refurbishments and upgrades', 'Programme and trade coordination'],
      image: 'assets/office-fitout.jpg',
      alt: 'Completed modern commercial office construction and fit-out',
      link: 'Discuss commercial construction'
    },
    residentialBuilding: {
      index: '03 / 04',
      label: 'Built around the way you live',
      title: 'Residential construction',
      description: 'Residential building and plumbing planned together for renovations, extensions and high-use spaces across South Australian homes.',
      items: ['Renovations and extensions', 'Kitchens, bathrooms and laundries', 'Multi-storey plumbing'],
      image: 'assets/residential-renovation.jpg',
      alt: 'Bright completed residential kitchen and living renovation',
      link: 'Discuss residential construction'
    },
    fitouts: {
      index: '04 / 04',
      label: 'Purposeful spaces with less disruption',
      title: 'Fit-outs + refurbishments',
      description: 'Construction and plumbing brought together for workplaces, amenities and commercial interiors that need a coordinated result.',
      items: ['Office and workplace fit-outs', 'Commercial amenities', 'Building services coordination'],
      image: 'assets/office-fitout.jpg',
      alt: 'Completed modern commercial office fit-out',
      link: 'Discuss a fit-out'
    }
  };

  const journeyData = {
    scope: {
      label: 'Stage 01',
      title: 'Understand the project before pricing it.',
      description: 'DVC captures what you want to change, what must stay, your timing and the decisions needed before work begins.',
      items: ['Site conversation and brief', 'Clear inclusions and assumptions', 'Next-step ownership'],
      stage: 'Brief captured',
      percent: 18,
      update: 'Project brief recorded',
      note: 'Site notes, photos and required decisions captured in one place.',
      owner: 'DVC estimator',
      next: 'Confirm site visit',
      image: 'assets/progress-team-review.jpg',
      alt: 'Higgsfield concept of a commercial construction team reviewing plans in full PPE',
      photoLabel: 'Project alignment · This week',
      photoTitle: 'Scope and services reviewed'
    },
    plan: {
      label: 'Stage 02',
      title: 'Turn the brief into one coordinated plan.',
      description: 'Scope, selections, approvals and plumbing requirements are aligned before site activity creates avoidable pressure.',
      items: ['Selections and documentation', 'Trade and material sequence', 'Approval responsibilities'],
      stage: 'Pre-construction',
      percent: 36,
      update: 'Selections and sequence aligned',
      note: 'Outstanding decisions are visible with an owner and due date.',
      owner: 'DVC project lead',
      next: 'Final scope approval',
      image: 'assets/progress-team-review.jpg',
      alt: 'Higgsfield concept of a commercial construction team reviewing plans in full PPE',
      photoLabel: 'Planning update · This week',
      photoTitle: 'Plans and services coordinated'
    },
    build: {
      label: 'Stage 03',
      title: 'Keep the site moving and the client informed.',
      description: 'Short field updates become an inviting visual record of work completed, people on site, decisions required and what happens next.',
      items: ['Presentable progress photography', 'People and workmanship in view', 'Building and plumbing coordination'],
      stage: 'Construction underway',
      percent: 64,
      update: 'First-fix milestone complete',
      note: 'Framing, services and safe working progress captured while details are fresh.',
      owner: 'DVC site lead',
      next: 'Services coordination',
      image: 'assets/progress-residential-framing.jpg',
      alt: 'Higgsfield concept of two construction workers framing a residential extension in full PPE',
      photoLabel: 'Site progress · Today',
      photoTitle: 'Framing and set-out taking shape'
    },
    handover: {
      label: 'Stage 04',
      title: 'Finish with the evidence and details in order.',
      description: 'Handover information is organised as the project moves so closeout feels controlled rather than rushed.',
      items: ['Completion inspection', 'Outstanding-item visibility', 'Handover records'],
      stage: 'Handover ready',
      percent: 96,
      update: 'Completion pack prepared',
      note: 'Final checks, records and remaining items are presented clearly.',
      owner: 'DVC project lead',
      next: 'Client handover',
      image: 'assets/progress-commercial-plumbing.jpg',
      alt: 'Higgsfield concept of a plumber installing commercial pipework in full PPE',
      photoLabel: 'Final services review · Today',
      photoTitle: 'Installation checked and recorded'
    }
  };

  const setList = (element, values) => {
    element.replaceChildren(...values.map((value) => {
      const item = document.createElement('li');
      item.textContent = value;
      return item;
    }));
  };

  const setupTabs = (buttons, activate) => {
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => activate(button));
      button.addEventListener('keydown', (event) => {
        if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = buttons.length - 1;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % buttons.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + buttons.length) % buttons.length;
        buttons[nextIndex].focus();
        activate(buttons[nextIndex]);
      });
    });
  };

  const updateHeader = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    header?.classList.toggle('scrolled', scrollTop > 24);
    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percentage = scrollable > 0 ? Math.min(100, (scrollTop / scrollable) * 100) : 0;
      progressBar.style.width = `${percentage}%`;
    }
  };

  let scrollFrame = null;
  window.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      updateHeader();
      scrollFrame = null;
    });
  }, { passive: true });
  updateHeader();

  const setMenuState = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  };

  menuToggle?.addEventListener('click', () => setMenuState(menuToggle.getAttribute('aria-expanded') !== 'true'));
  mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuState(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) setMenuState(false);
  });

  const revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        instance.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    revealItems.forEach((item) => observer.observe(item));
  }

  const serviceButtons = [...document.querySelectorAll('.service-tabs [role="tab"]')];
  const servicePanel = document.getElementById('service-panel');
  const serviceImage = document.getElementById('service-image');
  const serviceIndex = document.getElementById('service-index');
  const serviceLabel = document.getElementById('service-label');
  const serviceTitle = document.getElementById('service-title');
  const serviceDescription = document.getElementById('service-description');
  const serviceList = document.getElementById('service-list');
  const serviceLink = servicePanel?.querySelector('.text-link');

  const activateService = (button) => {
    const data = serviceData[button.dataset.service];
    if (!data || !serviceImage) return;
    serviceButtons.forEach((item) => {
      const active = item === button;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    servicePanel?.setAttribute('aria-labelledby', button.id);
    serviceImage.classList.add('changing');
    window.setTimeout(() => {
      serviceImage.src = data.image;
      serviceImage.alt = data.alt;
      serviceIndex.textContent = data.index;
      serviceLabel.textContent = data.label;
      serviceTitle.textContent = data.title;
      serviceDescription.textContent = data.description;
      setList(serviceList, data.items);
      if (serviceLink) serviceLink.firstChild.textContent = `${data.link} `;
      serviceImage.classList.remove('changing');
    }, reduceMotion ? 0 : 180);
  };
  setupTabs(serviceButtons, activateService);

  const journeyButtons = [...document.querySelectorAll('.journey-tabs [role="tab"]')];
  const journeyLabel = document.getElementById('journey-label');
  const journeyTitle = document.getElementById('journey-title');
  const journeyDescription = document.getElementById('journey-description');
  const journeyList = document.getElementById('journey-list');
  const dashboardStage = document.getElementById('dashboard-stage');
  const dashboardPercent = document.getElementById('dashboard-percent');
  const dashboardBar = document.getElementById('dashboard-bar');
  const dashboardUpdate = document.getElementById('dashboard-update');
  const dashboardNote = document.getElementById('dashboard-note');
  const dashboardOwner = document.getElementById('dashboard-owner');
  const dashboardNext = document.getElementById('dashboard-next');
  const portalMainImage = document.getElementById('portal-main-image');
  const portalPhotoLabel = document.getElementById('portal-photo-label');
  const portalPhotoTitle = document.getElementById('portal-photo-title');
  const portalGalleryButtons = [...document.querySelectorAll('[data-portal-image]')];

  const activateJourney = (button) => {
    const data = journeyData[button.dataset.stage];
    if (!data) return;
    journeyButtons.forEach((item) => {
      const active = item === button;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    journeyLabel.textContent = data.label;
    journeyTitle.textContent = data.title;
    journeyDescription.textContent = data.description;
    setList(journeyList, data.items);
    dashboardStage.textContent = data.stage;
    dashboardPercent.textContent = `${data.percent}%`;
    dashboardBar.style.width = `${data.percent}%`;
    dashboardUpdate.textContent = data.update;
    dashboardNote.textContent = data.note;
    dashboardOwner.textContent = data.owner;
    dashboardNext.textContent = data.next;
    if (portalMainImage) {
      portalMainImage.src = data.image;
      portalMainImage.alt = data.alt;
    }
    if (portalPhotoLabel) portalPhotoLabel.textContent = data.photoLabel;
    if (portalPhotoTitle) portalPhotoTitle.textContent = data.photoTitle;
  };
  setupTabs(journeyButtons, activateJourney);

  portalGalleryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      portalGalleryButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      if (!portalMainImage) return;
      const applyImage = () => {
        portalMainImage.src = button.dataset.portalImage;
        portalMainImage.alt = button.dataset.portalAlt;
        if (portalPhotoLabel) portalPhotoLabel.textContent = button.dataset.portalLabel;
        if (portalPhotoTitle) portalPhotoTitle.textContent = button.dataset.portalTitle;
        portalMainImage.classList.remove('changing');
      };
      portalMainImage.classList.add('changing');
      window.setTimeout(applyImage, reduceMotion ? 0 : 140);
    });
  });

  if (!reduceMotion && heroImage && window.matchMedia('(min-width: 961px)').matches) {
    document.querySelector('.hero')?.addEventListener('pointermove', (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 10;
      const y = (event.clientY / window.innerHeight - 0.5) * 7;
      heroImage.style.transform = `scale(1.045) translate(${x * -0.25}px, ${y * -0.25}px)`;
    });
    document.querySelector('.hero')?.addEventListener('pointerleave', () => {
      heroImage.style.transform = 'scale(1.03)';
    });
  }

  const form = document.getElementById('project-form');
  const success = document.getElementById('form-success');
  const toast = document.getElementById('toast');
  let toastTimer;

  const showToast = () => {
    if (!toast) return;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 3200);
  };

  const validateField = (field, errorElement, check, message) => {
    const valid = check(field.value.trim());
    field.setAttribute('aria-invalid', String(!valid));
    if (errorElement) errorElement.textContent = valid ? '' : message;
    return valid;
  };

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name');
    const phone = document.getElementById('phone');
    const nameError = document.getElementById('name-error');
    const phoneError = document.getElementById('phone-error');
    const nameValid = validateField(name, nameError, (value) => value.length >= 2, 'Please enter your name.');
    const phoneValid = validateField(phone, phoneError, (value) => value.replace(/\D/g, '').length >= 8, 'Please enter a valid phone number.');
    if (!nameValid || !phoneValid) {
      (nameValid ? phone : name).focus();
      return;
    }
    success.hidden = false;
    success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    showToast();
  });

  ['name', 'phone'].forEach((id) => {
    const field = document.getElementById(id);
    field?.addEventListener('blur', () => {
      if (field.getAttribute('aria-invalid') !== 'true') return;
      const error = document.getElementById(`${id}-error`);
      const check = id === 'name' ? (value) => value.length >= 2 : (value) => value.replace(/\D/g, '').length >= 8;
      const message = id === 'name' ? 'Please enter your name.' : 'Please enter a valid phone number.';
      validateField(field, error, check, message);
    });
  });
})();
