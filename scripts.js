/* scripts.js */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initTableFilters();
  initCurriculumTabs();
  initCurriculumAccordions();
  initHostelToggles();
  initGalleryFilters();
  initLightboxModal();
  initHotspotTabs();
});

/**
 * Mobile Navigation Menu Control
 */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav-menu');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      
      // Accessibility states
      const isOpen = mobileNav.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile nav when clicking a link
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/**
 * RIT Last Rank List Search & Filter (last-rank.html)
 */
function initTableFilters() {
  const searchInput = document.getElementById('rank-search');
  const branchFilter = document.getElementById('branch-filter');
  const tableRows = document.querySelectorAll('#rank-table-body tr');

  if (!searchInput && !branchFilter) return;

  function filterTable() {
    const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const selectedBranch = branchFilter ? branchFilter.value : '';

    tableRows.forEach(row => {
      const branchName = row.querySelector('.col-branch') ? row.querySelector('.col-branch').textContent.toLowerCase() : '';
      const branchCode = row.querySelector('.col-code') ? row.querySelector('.col-code').textContent.toLowerCase() : '';
      const branchCategory = row.dataset.branch || ''; // E.g., 'cse', 'ece'

      const matchesSearch = branchName.includes(searchQuery) || branchCode.includes(searchQuery);
      const matchesBranch = selectedBranch === '' || branchCategory === selectedBranch;

      if (matchesSearch && matchesBranch) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterTable);
  }

  if (branchFilter) {
    branchFilter.addEventListener('change', filterTable);
  }
}

/**
 * All Branches Curriculum Tabs (curriculum.html)
 */
function initCurriculumTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const contentSections = document.querySelectorAll('.syllabus-content');

  if (tabButtons.length === 0 || contentSections.length === 0) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetBranch = btn.dataset.branch;

      // Update active states on buttons
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Update visibility of content sections
      contentSections.forEach(section => {
        if (section.id === `syllabus-${targetBranch}`) {
          section.classList.add('active');
        } else {
          section.classList.remove('active');
        }
      });
    });
  });
}

/**
 * Curriculum Semester Accordions (curriculum.html)
 */
function initCurriculumAccordions() {
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');

  if (accordionTriggers.length === 0) return;

  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const content = item.querySelector('.accordion-content');
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Toggle state of clicked item
      if (isExpanded) {
        trigger.setAttribute('aria-expanded', 'false');
        item.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  window.addEventListener('resize', () => {
    const activeAccordions = document.querySelectorAll('.accordion-item.active');
    activeAccordions.forEach(item => {
      const content = item.querySelector('.accordion-content');
      if (content) {
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/**
 * Hostel Toggle (hostel.html)
 */
function initHostelToggles() {
  const toggleMen = document.getElementById('toggle-men');
  const toggleWomen = document.getElementById('toggle-women');
  const sectionMen = document.getElementById('hostel-men-section');
  const sectionWomen = document.getElementById('hostel-women-section');

  if (!toggleMen || !toggleWomen || !sectionMen || !sectionWomen) return;

  toggleMen.addEventListener('click', () => {
    toggleMen.classList.add('active');
    toggleWomen.classList.remove('active');
    sectionMen.classList.add('active');
    sectionWomen.classList.remove('active');
  });

  toggleWomen.addEventListener('click', () => {
    toggleWomen.classList.add('active');
    toggleMen.classList.remove('active');
    sectionWomen.classList.add('active');
    sectionMen.classList.remove('active');
  });
}

/**
 * Gallery Filters (gallery-life.html)
 */
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  if (filterBtns.length === 0 || galleryCards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;

      // Update active button styling
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter gallery cards with animation
      galleryCards.forEach(card => {
        const cardCategory = card.dataset.category;
        
        if (category === 'all' || cardCategory === category) {
          card.style.display = '';
          // Force reflow for fade-in slide animation trigger
          void card.offsetWidth;
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          // Delay display change to match transition speed
          setTimeout(() => {
            if (card.style.opacity === '0') {
              card.style.display = 'none';
            }
          }, 250);
        }
      });
    });
  });
}

/**
 * Lightbox Modal Logic (gallery-life.html)
 */
function initLightboxModal() {
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalTitle = document.getElementById('lightbox-title');
  const modalDesc = document.getElementById('lightbox-desc');
  
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  
  const galleryCards = document.querySelectorAll('.gallery-card');
  let currentActiveIndex = 0;
  let visibleCards = [];

  if (!modal || !modalImg || galleryCards.length === 0) return;

  // Open Lightbox
  function openLightbox(index) {
    // Re-evaluate visible cards based on filter settings
    visibleCards = Array.from(galleryCards).filter(card => card.style.display !== 'none');
    currentActiveIndex = visibleCards.indexOf(galleryCards[index]);
    
    if (currentActiveIndex === -1 && visibleCards.length > 0) {
      currentActiveIndex = 0;
    }
    
    updateLightboxContent();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop page scroll
  }

  // Close Lightbox
  function closeLightbox() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Update image and description content
  function updateLightboxContent() {
    if (visibleCards.length === 0) return;
    const card = visibleCards[currentActiveIndex];
    const img = card.querySelector('.gallery-img');
    const title = card.querySelector('.gallery-card-title').textContent;
    const desc = card.querySelector('.gallery-card-desc').textContent;

    modalImg.src = img.src;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
  }

  // Navigate slides
  function slidePrev() {
    if (visibleCards.length === 0) return;
    currentActiveIndex = (currentActiveIndex - 1 + visibleCards.length) % visibleCards.length;
    updateLightboxContent();
  }

  function slideNext() {
    if (visibleCards.length === 0) return;
    currentActiveIndex = (currentActiveIndex + 1) % visibleCards.length;
    updateLightboxContent();
  }

  // Bind clicks to gallery cards
  galleryCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  // Bind close buttons
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', slidePrev);
  if (nextBtn) nextBtn.addEventListener('click', slideNext);

  // Click outside image to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('lightbox-container')) {
      closeLightbox();
    }
  });

  // Keyboard navigation support
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') slidePrev();
    if (e.key === 'ArrowRight') slideNext();
  });
}

/**
 * Campus Hotspot Tabs Logic (gallery-life.html)
 */
function initHotspotTabs() {
  const hotspotTabs = document.querySelectorAll('.hotspot-tab-btn');
  const details = document.querySelectorAll('.hotspot-detail');

  if (hotspotTabs.length === 0 || details.length === 0) return;

  hotspotTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetHotspot = tab.dataset.hotspot;

      // Update tab active state
      hotspotTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Update detail visibility
      details.forEach(detail => {
        if (detail.id === `hotspot-${targetHotspot}`) {
          detail.classList.add('active');
        } else {
          detail.classList.remove('active');
        }
      });
    });
  });
}
