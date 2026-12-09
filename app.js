(() => {
  'use strict';

  const PRODUCT_SPECS = {
    'nh-sl200': {
      code: 'Mã: NH-SL200',
      title: 'Máy Năng Lượng Mặt Trời Nguyên Hiền 200L — 20 Ống Φ58',
      rows: [
        ['Dung tích bình', '200 Lít (Phù hợp 4–6 người)'],
        ['Số ống thu nhiệt', '20 ống chân không φ58 lõi đỏ'],
        ['Ruột bình', 'Inox SUS 304 chuẩn an toàn thực phẩm'],
        ['Giữ nhiệt', 'Lớp bảo ôn Polyurethane 55mm giữ nhiệt 72 giờ'],
        ['Bảo hành', '5 năm bình bảo ôn']
      ]
    },
    'nh-ro90': {
      code: 'Mã: NH-RO90',
      title: 'Máy Lọc Nước RO Âm Tủ 9 Lõi Tinh Khiết',
      rows: [
        ['Công suất lọc', '10 Lít/giờ (3–5 người)'],
        ['Số cấp lọc', '9 lõi (3 lọc thô + Màng RO Mỹ + 5 lõi khoáng)'],
        ['Bình áp', '8 Lít thép sơn tĩnh điện'],
        ['Bảo hành', '36 tháng linh kiện điện']
      ]
    },
    'nh-hk20': {
      code: 'Mã: NH-HK20',
      title: 'Máy Lọc Nước Tủ Đứng Hydrogen Nóng Nguội',
      rows: [
        ['Công suất lọc', '20 Lít/giờ (Gia đình đông / Văn phòng)'],
        ['Chế độ nước', 'Nóng 85–95°C & Nước tinh khiết Hydrogen'],
        ['Vỏ tủ', 'Kính cường lực tràn viền sang trọng'],
        ['Bảo hành', '36 tháng chính hãng']
      ]
    },
    'nh-sl160': {
      code: 'Mã: NH-SL160',
      title: 'Máy Năng Lượng Mặt Trời 160L Inox 304',
      rows: [
        ['Dung tích bình', '160 Lít (3–4 người)'],
        ['Số ống thu nhiệt', '16 ống chân không φ58'],
        ['Khung chân đế', 'Hợp kim nhôm định hình chống gỉ'],
        ['Bảo hành', '5 năm bình bảo ôn']
      ]
    },
    'nh-sl260': {
      code: 'Mã: NH-SL260',
      title: 'Máy Năng Lượng Mặt Trời 260L Công Suất Lớn',
      rows: [
        ['Dung tích bình', '260 Lít (6–9 người / Biệt thự)'],
        ['Số ống thu nhiệt', '24 ống chân không φ58'],
        ['Độ dày ruột bình', 'Inox SUS 304 dày 0.5mm'],
        ['Bảo hành', '5 năm bình bảo ôn']
      ]
    },
    'nh-lt1500': {
      code: 'Mã: NH-LT02',
      title: 'Hệ Thống Lọc Tổng Đầu Nguồn 2 Cột Inox 304',
      rows: [
        ['Công suất lọc', '1.000 – 1.500 Lít/giờ toàn nhà'],
        ['Vật liệu lọc', 'Than hoạt tính, cát thạch anh, hạt làm mềm Cation'],
        ['Tác dụng', 'Khử phèn, clo, làm mềm nước bảo vệ thiết bị'],
        ['Bảo hành', '24 tháng']
      ]
    }
  };

  window.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSearchToggle();
    initCatalogFilters();
    initSpecModal();
    initQuickQuote();
  });

  function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      drawer.hidden = isOpen;
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      });
    });
  }

  function initSearchToggle() {
    const toggle = document.getElementById('search-toggle');
    const drop = document.getElementById('search-bar-drop');
    const input = document.getElementById('search-input');
    if (!toggle || !drop) return;

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      drop.hidden = isOpen;
      if (!isOpen && input) input.focus();
    });
  }

  function initCatalogFilters() {
    const cards = document.querySelectorAll('.p-card');
    const filterButtons = document.querySelectorAll('[data-filter-type]');
    const jumpLinks = document.querySelectorAll('[data-jump-cat]');
    const statusEl = document.getElementById('filter-status');
    const emptyEl = document.getElementById('empty-state');
    const resetBtn = document.getElementById('reset-filters');
    const searchInput = document.getElementById('search-input');
    const searchSubmit = document.getElementById('search-submit');
    const mobileSearchInput = document.getElementById('mobile-search-input');

    const state = { category: 'all', capacity: 'all', query: '' };

    function norm(s) {
      return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    }

    function render() {
      let count = 0;
      const q = norm(state.query.trim());

      cards.forEach((card) => {
        const okCat = state.category === 'all' || card.dataset.category === state.category;
        const okCap = state.capacity === 'all' || card.dataset.capacity === state.capacity;
        const okQuery = !q || norm(`${card.dataset.search} ${card.textContent}`).includes(q);
        const show = okCat && okCap && okQuery;
        card.hidden = !show;
        if (show) count += 1;
      });

      if (statusEl) statusEl.textContent = `Hiển thị ${count} sản phẩm`;
      if (emptyEl) emptyEl.hidden = count > 0;
    }

    function setCategory(val) {
      state.category = val;
      document.querySelectorAll('[data-filter-type="category"]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.filterValue === val);
      });
      render();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.filterType;
        const val = btn.dataset.filterValue;
        if (!type || !val) return;
        state[type] = val;
        document.querySelectorAll(`[data-filter-type="${type}"]`).forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        render();
      });
    });

    jumpLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const cat = link.dataset.jumpCat;
        if (cat) setCategory(cat);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.query = searchInput.value;
        render();
      });
    }

    if (searchSubmit && searchInput) {
      searchSubmit.addEventListener('click', () => {
        state.query = searchInput.value;
        render();
        document.getElementById('san-pham')?.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (mobileSearchInput) {
      mobileSearchInput.addEventListener('input', () => {
        state.query = mobileSearchInput.value;
        render();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.category = 'all';
        state.capacity = 'all';
        state.query = '';
        if (searchInput) searchInput.value = '';
        if (mobileSearchInput) mobileSearchInput.value = '';
        filterButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.filterValue === 'all'));
        render();
      });
    }
  }

  function initSpecModal() {
    const modal = document.getElementById('spec-modal');
    const codeEl = document.getElementById('modal-code');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');
    const closeBtn = document.getElementById('modal-close');
    if (!modal || !codeEl || !titleEl || !bodyEl || !closeBtn) return;

    document.querySelectorAll('.btn--detail').forEach((btn) => {
      btn.addEventListener('click', () => {
        const data = PRODUCT_SPECS[btn.dataset.productId];
        if (!data) return;
        codeEl.textContent = data.code;
        titleEl.textContent = data.title;
        bodyEl.innerHTML = `<table><tbody>${data.rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>`;
        modal.hidden = false;
      });
    });

    closeBtn.addEventListener('click', () => { modal.hidden = true; });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  }

  function initQuickQuote() {
    const form = document.getElementById('quick-quote-form');
    const feedback = document.getElementById('quote-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = document.getElementById('q-phone')?.value.trim();
      if (!phone) return;
      feedback.textContent = `Đã tiếp nhận SĐT ${phone}. Kỹ thuật viên sẽ liên hệ tư vấn trong 5 phút!`;
      feedback.hidden = false;
      form.reset();
    });
  }
})();
