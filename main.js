/**
 * Atlas College - Official Website Main Script
 * Handles UI interactions, mobile drawer, course filtering,
 * gallery lightbox, enquiry modals, form validation, and WhatsApp integration.
 */

document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppIntegration();
  initSocialLinks();
  initNavDropdowns();
  initStickyHeader();
  initMobileNavigation();
  initCourseFiltering();
  initGalleryLightbox();
  initModals();
  initForms();
  initDynamicConfig();
});

/* --------------------------------------------------------------------------
   1. DYNAMIC CONFIGURATION & WHATSAPP INTEGRATION
   -------------------------------------------------------------------------- */
function initDynamicConfig() {
  const cfg = window.ATLAS_CONFIG;
  if (!cfg) return;

  // Update text placeholders if present
  document.querySelectorAll('[data-config="schoolName"]').forEach(el => el.textContent = cfg.schoolName);
  document.querySelectorAll('[data-config="fullAddress"]').forEach(el => el.textContent = cfg.location.fullAddress);
  document.querySelectorAll('[data-config="phonePrimary"]').forEach(el => {
    el.textContent = cfg.contact.phonePrimary;
    if (el.tagName === 'A') el.href = `tel:${cfg.contact.phoneTel}`;
  });
  document.querySelectorAll('[data-config="phoneSecondary"]').forEach(el => {
    el.textContent = cfg.contact.phoneSecondary;
    if (el.tagName === 'A') el.href = `tel:${cfg.contact.phoneSecondary.replace(/\s+/g, '')}`;
  });
  document.querySelectorAll('[data-config="emailGeneral"]').forEach(el => {
    el.textContent = cfg.contact.emailGeneral;
    if (el.tagName === 'A') el.href = `mailto:${cfg.contact.emailGeneral}`;
  });
  document.querySelectorAll('[data-config="emailAdmissions"]').forEach(el => {
    el.textContent = cfg.contact.emailAdmissions;
    if (el.tagName === 'A') el.href = `mailto:${cfg.contact.emailAdmissions}`;
  });
  document.querySelectorAll('[data-config="workingDays"]').forEach(el => el.textContent = cfg.contact.workingHours.days);
  document.querySelectorAll('[data-config="workingHours"]').forEach(el => el.textContent = cfg.contact.workingHours.hours);
  document.querySelectorAll('[data-config="workingShifts"]').forEach(el => el.textContent = cfg.contact.workingHours.shifts);
  document.querySelectorAll('[data-config="currentYear"]').forEach(el => el.textContent = new Date().getFullYear());
}

/* Shared helpers: one place builds every WhatsApp URL */
function getWhatsAppNumber() {
  const cfg = window.ATLAS_CONFIG;
  const raw = (cfg && cfg.contact && cfg.contact.whatsappNumber) || "252614339900";
  return String(raw).replace(/[^0-9]/g, '');
}

function buildWhatsAppUrl(message) {
  const base = `https://wa.me/${getWhatsAppNumber()}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/* Open WhatsApp from inside a click/submit handler. Must be called synchronously
   (not inside setTimeout/confirm), otherwise browsers treat it as a popup and block it. */
function openWhatsApp(message) {
  const url = buildWhatsAppUrl(message);
  const win = window.open(url, '_blank', 'noopener');
  if (!win) window.location.href = url; // popup blocked -> open in same tab
}

function initWhatsAppIntegration() {
  const cfg = window.ATLAS_CONFIG;
  const defaultMsg = (cfg && cfg.contact && cfg.contact.whatsappDefaultMessage) ||
    "Hello Atlas College, I would like to enquire about your courses and admission requirements.";
  const waUrl = buildWhatsAppUrl(defaultMsg);

  document.querySelectorAll('.whatsapp-link, [data-action="whatsapp"], #floatingWhatsAppBtn').forEach(link => {
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
}

/* Facebook / TikTok links come from ATLAS_CONFIG.social.
   Any element with data-social="facebook" or data-social="tiktok" is wired up;
   if a link is empty in config.js, the icon is hidden instead of leading nowhere. */
function initSocialLinks() {
  const social = (window.ATLAS_CONFIG && window.ATLAS_CONFIG.social) || {};
  document.querySelectorAll('[data-social]').forEach(el => {
    const url = (social[el.getAttribute('data-social')] || '').trim();
    if (!url) {
      el.style.display = 'none';
      return;
    }
    el.href = url;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });
}

/* Media dropdown: hover on desktop (CSS), click/keyboard support here */
function initNavDropdowns() {
  document.querySelectorAll('.has-dropdown').forEach(item => {
    const trigger = item.querySelector('.nav-dropdown-toggle');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const open = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.has-dropdown.open').forEach(item => {
      if (!item.contains(e.target)) {
        item.classList.remove('open');
        const t = item.querySelector('.nav-dropdown-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      }
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.has-dropdown.open').forEach(i => i.classList.remove('open'));
  });
}

/* --------------------------------------------------------------------------
   2. STICKY HEADER & ACTIVE NAV
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Highlight active link based on current page URL
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const mediaPages = ['media.html', 'gallery.html', 'news.html', 'events.html'];
  if (mediaPages.includes(currentPath)) {
    document.querySelectorAll('.nav-dropdown-toggle, .mobile-nav-group-label').forEach(el => el.classList.add('active'));
  }
  document.querySelectorAll('.nav-link, .mobile-nav-link, .nav-dropdown-link').forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* --------------------------------------------------------------------------
   3. MOBILE DRAWER NAVIGATION
   -------------------------------------------------------------------------- */
function initMobileNavigation() {
  const toggleBtn = document.getElementById('menuToggle');
  const closeBtn = document.getElementById('mobileCloseBtn');
  const overlay = document.getElementById('mobileOverlay');

  if (!toggleBtn) return;

  const openDrawer = () => {
    document.body.classList.add('mobile-nav-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    document.body.classList.remove('mobile-nav-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  // Close when clicking nav links
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('mobile-nav-open')) {
      closeDrawer();
    }
  });
}

/* --------------------------------------------------------------------------
   4. COURSE FILTERING
   -------------------------------------------------------------------------- */
function initCourseFiltering() {
  const filterBtns = document.querySelectorAll('.course-filters .filter-btn');
  const courseCards = document.querySelectorAll('.course-card');

  if (!filterBtns.length || !courseCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      courseCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue || (category && category.includes(filterValue))) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. GALLERY LIGHTBOX
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('galleryLightboxModal');
  if (!modal || !galleryItems.length) return;

  const lightboxImg = modal.querySelector('.lightbox-image');
  const lightboxCaption = modal.querySelector('.lightbox-caption-text');
  const lightboxCounter = modal.querySelector('.lightbox-counter');
  const closeBtn = modal.querySelector('.lightbox-close');
  const prevBtn = modal.querySelector('.lightbox-prev');
  const nextBtn = modal.querySelector('.lightbox-next');

  let currentIndex = 0;
  const itemsData = [];

  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    const title = item.querySelector('h4') ? item.querySelector('h4').textContent : '';
    const desc = item.querySelector('p') ? item.querySelector('p').textContent : '';

    itemsData.push({
      src: img ? (img.getAttribute('data-full') || img.src) : '',
      alt: img ? img.alt : '',
      caption: title ? `${title} — ${desc}` : desc
    });

    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  const openLightbox = (index) => {
    currentIndex = index;
    updateLightbox();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  const updateLightbox = () => {
    const item = itemsData[currentIndex];
    if (!item) return;

    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} of ${itemsData.length}`;
  };

  const nextItem = () => {
    currentIndex = (currentIndex + 1) % itemsData.length;
    updateLightbox();
  };

  const prevItem = () => {
    currentIndex = (currentIndex - 1 + itemsData.length) % itemsData.length;
    updateLightbox();
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (nextBtn) nextBtn.addEventListener('click', nextItem);
  if (prevBtn) prevBtn.addEventListener('click', prevItem);

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('lightbox-container')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextItem();
    if (e.key === 'ArrowLeft') prevItem();
  });
}

/* --------------------------------------------------------------------------
   6. MODALS (ENROL NOW & COURSE ENQUIRY)
   -------------------------------------------------------------------------- */
function initModals() {
  const enrolModal = document.getElementById('enrolModal');
  const courseModal = document.getElementById('courseEnquiryModal');

  // Trigger buttons for Enrollment
  document.querySelectorAll('[data-action="open-enrol-modal"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (enrolModal) {
        enrolModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Trigger buttons for Course Enquiry
  document.querySelectorAll('[data-action="enquire-course"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const courseName = btn.getAttribute('data-course-name') || 'Selected Course';
      if (courseModal) {
        const titleInput = courseModal.querySelector('input[name="course_interest"]');
        const titleBadge = courseModal.querySelector('.enquiry-course-badge');
        if (titleInput) titleInput.value = courseName;
        if (titleBadge) titleBadge.textContent = courseName;
        courseModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Close modals
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(modal => {
        modal.classList.remove('active');
      });
      document.body.style.overflow = '';
    }
  });
}

/* --------------------------------------------------------------------------
   7. FORM VALIDATION & HANDLING
   -------------------------------------------------------------------------- */
function initForms() {
  // Contact Form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = contactForm.querySelector('[name="name"]').value.trim();
      const email = contactForm.querySelector('[name="email"]').value.trim();
      const phone = contactForm.querySelector('[name="phone"]').value.trim();
      const subject = contactForm.querySelector('[name="subject"]').value.trim();
      const message = contactForm.querySelector('[name="message"]').value.trim();

      if (!name || !phone || !message) {
        showToast('Please fill in your name, phone number, and message.', 'error');
        return;
      }

      showToast(`Thank you, ${name}! Your message has been received. Our team will contact you shortly.`, 'success');
      
      // WhatsApp Forward Option
      const waMsg = (
        `*New Message from Atlas College Website*\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email || 'Not specified'}\n` +
        `Subject: ${subject || 'General Enquiry'}\n` +
        `Message: ${message}`
      );

      openWhatsApp(waMsg);

      contactForm.reset();
    });
  }

  // Admission Application Form (sent through WhatsApp)
  const admissionForm = document.getElementById('admissionForm');
  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (n) => (admissionForm.querySelector(`[name="${n}"]`).value || '').trim();
      const data = {
        name: val('full_name'), phone: val('phone'), sex: val('sex'),
        guardian: val('guardian_name'), guardianPhone: val('guardian_phone'),
        course: val('course'), session: val('session'),
        education: val('education'), comment: val('comment')
      };
      const phoneOk = (v) => v.replace(/[^0-9]/g, '').length >= 7;

      if (!data.name || !data.sex || !data.guardian || !data.course || !data.session || !data.education) {
        showToast('Please complete all required fields marked *.', 'error');
        return;
      }
      if (!phoneOk(data.phone) || !phoneOk(data.guardianPhone)) {
        showToast('Please enter valid phone numbers for you and your guardian.', 'error');
        return;
      }

      const waMsg =
        `*New Admission Application - Atlas College*\n` +
        `Full Name: ${data.name}\n` +
        `Tel: ${data.phone}\n` +
        `Sex: ${data.sex}\n` +
        `Guardian Name: ${data.guardian}\n` +
        `Guardian Tel: ${data.guardianPhone}\n` +
        `Course: ${data.course}\n` +
        `Session: ${data.session}\n` +
        `Level of Education: ${data.education}\n` +
        `Comment: ${data.comment || 'None'}`;

      showToast('Opening WhatsApp. Press Send there to submit your application.', 'success');
      openWhatsApp(waMsg);
      admissionForm.reset();
    });
  }

  // Enrolment Form
  const enrolForm = document.getElementById('enrolForm');
  if (enrolForm) {
    enrolForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = enrolForm.querySelector('[name="student_name"]').value.trim();
      const phone = enrolForm.querySelector('[name="phone"]').value.trim();
      const course = enrolForm.querySelector('[name="course"]').value;
      const shift = enrolForm.querySelector('[name="shift"]').value;

      if (!name || !phone) {
        showToast('Please provide your full name and phone number.', 'error');
        return;
      }

      const modal = document.getElementById('enrolModal');
      if (modal) modal.classList.remove('active');
      document.body.style.overflow = '';

      showToast(`Admission enquiry registered for ${name}! We will call you shortly.`, 'success');

      // WhatsApp Registration confirmation
      const waMsg = (
        `*Admission Application - Atlas College*\n` +
        `Student Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Course of Interest: ${course}\n` +
        `Preferred Shift: ${shift}\n` +
        `I would like to complete my registration.`
      );

      openWhatsApp(waMsg);

      enrolForm.reset();
    });
  }

  // Course Enquiry Modal Form
  const courseModalForm = document.getElementById('courseEnquiryForm');
  if (courseModalForm) {
    courseModalForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const courseName = courseModalForm.querySelector('[name="course_interest"]').value;
      const name = courseModalForm.querySelector('[name="enquirer_name"]').value.trim();
      const phone = courseModalForm.querySelector('[name="enquirer_phone"]').value.trim();

      if (!name || !phone) {
        showToast('Please enter your name and phone number.', 'error');
        return;
      }

      const modal = document.getElementById('courseEnquiryModal');
      if (modal) modal.classList.remove('active');
      document.body.style.overflow = '';

      showToast(`Thank you, ${name}! Your inquiry for ${courseName} was received.`, 'success');

      const waMsg = (
        `Hello Atlas College, my name is ${name} (${phone}). I would like more information, class schedules, and fees for: *${courseName}*.`
      );

      openWhatsApp(waMsg);

      courseModalForm.reset();
    });
  }
}

/* --------------------------------------------------------------------------
   8. TOAST NOTIFICATION UTILITY
   -------------------------------------------------------------------------- */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      ${type === 'success' ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>' : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'}
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}
