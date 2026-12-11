const sman1telukbintan = {
  config: {
    mainStyleId: 'sman1telukbintan-main-css',
    cssContent: `
:root {
    --primary-color: #00448A;
    --secondary-color: #0EA5E9;
    --background-light: #F8FAFC;
    --background-dark: #031B33;
    --text-dark: #1E293B;
    --text-light: #FFFFFF;
    --accent-color: #F59E0B;
}
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
body {
    line-height: 1.6;
    color: var(--text-dark);
    background-color: var(--background-light);
    padding-top: 80px;
}
a {
    text-decoration: none;
    color: var(--primary-color);
}
header {
    background-color: var(--primary-color);
    color: var(--text-light);
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: fixed;
    width: 100%;
    top: 0;
    left: 0;
    z-index: 1000;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    height: 80px;
}
.logo {
    display: flex;
    align-items: center;
    cursor: pointer;
}
.logo img {
    height: 70px;
    padding: 2px;
}
.logo h1 {
    font-size: 1.6em;
    margin: 0 10px;
    color: var(--text-light);
    line-height: normal;
}
nav ul {
    list-style: none;
    display: flex;
}
nav ul li {
    position: relative;
}
nav ul li a {
    color: var(--text-light);
    padding: 25px 20px;
    display: block;
    transition: background-color 0.3s;
}
nav ul li a:hover {
    background-color: rgba(255, 255, 255, 0.2);
}
.dropdown-search {
    position: absolute;
    top: calc(100% + 5px);
    right: 0;
    background: white;
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    width: 280px;
    display: none;
    z-index: 1001;
}
.dropdown-search.active {
    display: block;
}
.dropdown-search::before {
    content: "";
    position: absolute;
    top: -6px;
    right: 10px;
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-bottom: 6px solid white;
}
.dropdown-search input {
    width: 100%;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 6px;
}
.mobile-overlay {
    position: fixed;
    top: 80px;
    left: 0;
    width: 100%;
    height: calc(100% - 80px);
    background: rgba(0, 0, 0, 0.6);
    display: none;
    opacity: 0;
    transition: opacity 0.3s ease;
}
.mobile-overlay.active {
    display: block;
    opacity: 1;
}
.dropdown-content {
    display: none;
    position: absolute;
    background-color: var(--text-light);
    min-width: 180px;
    box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
    z-index: 1;
    border-top: 3px solid var(--secondary-color);
    overflow: hidden;
}
.dropdown-content a {
    color: var(--text-dark);
    padding: 12px 16px;
    display: block;
    text-align: left;
}
.dropdown-content a:hover {
    background-color: var(--background-light);
    border-top: 1px dotted var(--text-dark);
    border-bottom: 1px dotted var(--text-dark);
    padding: 11px 16px;
}
.dropdown-content a:first-child:hover {
    background-color: var(--background-light);
    border-top: none;
    border-bottom: 1px dotted var(--text-dark);
    padding: 12px 16px 11px;
}
.dropdown-content a:last-child:hover {
    background-color: var(--background-light);
    border-top: 1px dotted var(--text-dark);
    border-bottom: none;
    padding: 11px 16px 12px;
}
.dropdown:hover .dropdown-content {
    display: block;
}
.menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    cursor: pointer;
    color: var(--text-light);
    width: 35px;
    height: 35px;
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 6px;
    background-color: rgba(255, 255, 255, 0.1);
}
#menuToggle { display: none; }
main {
    padding: 20px;
    max-width: 1200px;
    margin: auto;
}
.cta-button {
    display: inline-block;
    background-color: var(--secondary-color);
    color: var(--text-light);
    padding: 10px 25px;
    border-radius: 5px;
    font-weight: bold;
    transition: background-color 0.3s;
}
.cta-button:hover {
    background-color: #1e7e34;
}
.slider-container {
    width: 100%;
    overflow: hidden;
    border-radius: 8px;
    margin-bottom: 30px;
    position: relative;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    height: 400px;
}
.slider-wrapper {
    display: flex;
    transition: transform 0.5s ease-in-out;
    height: 100%;
}
.slider-item {
    min-width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    background-size: cover;
    background-position: center;
    color: var(--text-light);
}
.slider-item a {
    color: var(--text-light);
}
.slider-item::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.4);
}
.slider-caption {
    position: relative;
    z-index: 1;
    text-align: center;
    padding: 20px;
    max-width: 80%;
    max-height: 85%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.slider-caption h3 {
    line-height: 1.25;
    margin-bottom: 0;
    text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
}
.slider-caption p {
    font-size: 1.1em;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
}
.slider-nav-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background-color: rgba(0, 0, 0, 0.5);
    color: white;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 1.5em;
    z-index: 10;
    border-radius: 5px;
    transition: background-color 0.3s;
}
.slider-nav-button:hover {
    background-color: rgba(0, 0, 0, 0.7);
}
.prev { left: 10px; }
.next { right: 10px; }
.galeri-carousel-wrapper {
    display: flex;
    margin-top:20px;
    overflow-x: scroll;
    overflow-y: hidden;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    -ms-overflow-style: none;
}
.galeri-carousel-wrapper::-webkit-scrollbar { display: none; }
.galeri-carousel-wrapper.is-dragging {
    cursor: grabbing;
    scroll-snap-type: none;
}
.galeri-carousel-wrapper:not(.is-dragging) { cursor: grab; }
.galeri-carousel-item {
    flex-shrink: 0;
    width: 250px;
    height: 180px;
    background-size: cover;
    background-position: center;
    border-radius: 8px;
    margin-right: 10px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s;
}
.galeri-carousel-item:hover { transform: scale(1.02); }
.info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
}
.info-block {
    background-color: var(--text-light);
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s;
    border-left: 5px solid var(--accent-color);
}
.info-block:hover { transform: translateY(-5px); }
.info-block h3 {
    color: var(--primary-color);
    margin-bottom: 10px;
}
.post-list-section {
    background-color: #e9ecef;
    padding: 30px;
    border-radius: 8px;
    margin-bottom: 30px;
}
.post-list-section h2 {
    color: var(--primary-color);
    text-align: center;
    margin-bottom: 20px;
}
.post-list {
    list-style: none;
    padding: 0;
    margin-top: 20px;
}
.post-list li {
    background-color: var(--text-light);
    padding: 15px;
    border-left: 4px solid var(--secondary-color);
    border-radius: 8px;
    font-size: 0.95em;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
    display: flex;
    align-items: flex-start;
    gap: 15px;
    margin-bottom: 20px;
    overflow: hidden;
    transition: box-shadow 0.3s;
}
.post-list li:hover { box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); }
.post-list li img {
    width: 150px;
    height: 100px;
    flex-shrink: 0;
    object-fit: cover;
    border-radius: 5px;
    margin-bottom: 0;
}
.post-list-content-wrapper {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
}
.post-list li h4 {
    font-size: 1.1em;
    margin-bottom: 5px;
    color: var(--primary-color);
}
.post-list li span {
    font-size: 0.85em;
    color: #6c757d;
    margin-bottom: 5px;
    display: block;
}
.post-list li p {
    margin-bottom: 10px;
    flex-grow: 1;
}
.post-list li .read-more {
    font-size: 0.9em;
    font-weight: bold;
    color: var(--secondary-color);
    align-self: flex-start;
    margin-top: auto;
}
.sambutan-container {
    display: flex;
    align-items: flex-start;
    gap: 30px;
    background-color: var(--text-light);
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}
.kepsek-photo {
    flex-shrink: 0;
    text-align: center;
}
.kepsek-photo img {
    width: 150px;
    height: 180px;
    object-fit: cover;
    border-radius: 5px;
    border: 3px solid var(--secondary-color);
}
.kepsek-name {
    margin-top: 5px;
    font-weight: bold;
    color: var(--secondary-color);
}
.sambutan-text p {
    margin-bottom: 10px;
    text-align: justify;
}
.special-message {
    padding: 0;
    margin: 0 0 30px 0;
    overflow: hidden;
    position: relative;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(0, 68, 138, 0.15);
}
.message-wrapper {
    display: flex;
    transition: transform 0.8s ease-in-out;
    width: 100%;
}
.message-item {
    flex-shrink: 0;
    width: 100%;
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--background-dark) 100%);
    border-left: 6px solid var(--accent-color);
    color: var(--text-light);
    padding: 22px 30px;
    text-align: center;
    min-height: 110px;
}
.message-item h3 {
    color: #FFFFFF;
    font-size: 1.25em;
    font-weight: 700;
    margin-bottom: 8px;
    letter-spacing: 0.5px;
}
.message-item p {
    color: #E2E8F0;
    font-size: 0.95em;
    margin-bottom: 12px;
}
.message-item .cta-button {
    margin-top: 5px;
    background-color: var(--accent-color);
    color: var(--background-dark);
    padding: 8px 20px;
    font-size: 0.9em;
    border-radius: 6px;
    border: none;
    transition: transform 0.2s, background-color 0.2s;
}
.message-item .cta-button:hover {
    background-color: #D97706;
    color: #FFFFFF;
    transform: translateY(-2px);
}
.message-nav-button {
    display: flex;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(255, 255, 255, 0.15);
    color: #FFFFFF;
    border: 1px solid rgba(255, 255, 255, 0.3);
    cursor: pointer;
    z-index: 20;
    font-size: 1.1em;
    border-radius: 50%;
    width: 36px;
    height: 36px;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    backdrop-filter: blur(4px);
}
.message-nav-button:hover {
    background: var(--accent-color);
    color: var(--background-dark);
    border-color: var(--accent-color);
}
.message-nav-button.prev-message { left: 12px; }
.message-nav-button.next-message { right: 12px; }
.single-post-layout {
    display: flex;
    gap: 30px;
    align-items: flex-start;
}
.post-main-content {
    flex: 3;
    background-color: var(--text-light);
    padding: 30px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
.post-sidebar {
    flex: 1;
    background-color: #f0f0f0;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    position: sticky;
    top: 90px;
}
.breadcrumb {
    margin-bottom: 10px;
    font-size: 0.9em;
    color: #6c757d;
}
.breadcrumb a { color: var(--primary-color); }
.breadcrumb span { margin: 0 5px; }
h2.post-title {
    font-size: 2.2em;
    line-height: 1.2;
    color: var(--primary-color);
    font-weight: 800;
    text-align: left;
    margin-top: 0;
    margin-bottom: 20px;
    padding-bottom: 15px;
    width:100%;
    border-bottom: 4px solid var(--accent-color);
    display: inline-block;
    max-width: 100%;
}
.post-body img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    display:block;
    margin:15px auto;
    max-height: 600px;
    object-fit: cover;
}
.post-body p {
    margin-bottom: 1.5em;
    text-align: left;
}
.post-body ul, .post-body ol {
    padding-left: 1em;
    margin-bottom: 1em;
}
.post-body .post-list{ padding-left:0; }
.post-meta {
    margin-bottom: 30px;
    padding-bottom: 15px;
    border-bottom: 1px solid #ddd;
    font-size: 0.9em;
    color: #6c757d;
    display:block;
}
.post-sidebar h3 {
    color: var(--primary-color);
    margin-bottom: 15px;
    border-bottom: 2px solid var(--accent-color);
    padding-bottom: 5px;
}
.post-sidebar ul { list-style: none; padding: 0; }
.post-sidebar li { margin-bottom: 10px; }
.post-sidebar a {
    display: block;
    color: var(--text-dark);
    font-size: 0.95em;
    transition: color 0.3s;
}
.post-sidebar a:hover {
    color: var(--secondary-color);
    text-decoration: underline;
}
.map-container {
    width: 100%;
    margin: 20px auto;
    max-width: 800px;
}
.social-links {
    margin-top: 15px;
    display: flex;
    justify-content: center;
    gap: 20px;
}
.social-links a {
    font-size: 24px;
    color: var(--primary-color);
    transition: color 0.3s;
}
.social-links a:hover { color: var(--secondary-color); }
footer {
    background-color: var(--text-dark);
    color: var(--text-light);
    text-align: center;
    padding: 20px;
    font-size: 0.9em;
    margin-top: 30px;
}
table { border-collapse:collapse; }
th, td {
    border:1px solid #333;
    font-size:inherit;
    padding: 5px;
    word-break: normal;
}
.noborder th, .noborder td { border: none; }
.frame-container {
    height: 0;
    overflow: hidden;
    padding-bottom: 56.25%;
    padding-top: 30px;
    position: relative;
}
.frame-container iframe, .frame-container object, .frame-container embed {
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}

@media (max-width: 992px) {
    header { height: 60px; padding: 5px 20px; }
    body { padding-top: 60px; }
    .logo img { height: 50px; }
    .logo h1 { font-size: 1.2em; margin: 0 8px; }
    nav ul {
        display: none;
        flex-direction: column;
        position: absolute;
        top: 60px;
        right: 0;
        width: 220px;
        max-width: 85%;
        background-color: var(--background-dark);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        z-index:1;
        height: calc(100vh - 60px);
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
    }
    nav ul li a { padding: 12px 20px; border-bottom:1px dotted white; }
    nav ul.active { display: flex; }
    #menuToggle { display: flex; }
    .mobile-overlay {
        top: 60px;
        height: calc(100% - 60px);
        background: rgba(0, 0, 0, 0.5);
    }
    #navMenu.active ~ .mobile-overlay {
        display: block;
        opacity: 1;
    }
    .single-post-layout { flex-direction: column; }
    .post-main-content, .post-sidebar { flex: none; width: 100%; }
    .post-main-content { margin-bottom: 30px; }
    .post-sidebar { position: static; top: auto; }
    .dropdown-link { display: flex !important; justify-content: space-between; align-items: center; }
    .dropdown:hover .dropdown-content, .dropdown-content.active {
        position: static;
        display: none;
        width: 100%;
        border-top: none;
    }
    .dropdown.open .dropdown-content {
        display: block;
        position: static;
        border-top: none;
    }
    .dropdown-content a { background-color: rgba(0, 0, 0, 0.1); }
    .dropdown > a::after {
        content: '\\25BC';
        font-size: 10px;
        margin-left: 5px;
        transition: transform 0.3s;
    }
    .dropdown.open > a::after { content: '\\25B2'; }
    .slider-container { height: 250px; }
    .info-grid { grid-template-columns: 1fr; }
    .sambutan-container { flex-direction: column; align-items: center; text-align: center; }
    .sambutan-text { text-align: center; }
    .sambutan-text p { text-align: left; }
    .map-container { margin-left: auto; margin-right: auto; }
}

@media (max-width: 768px) {
    .logo h1 { font-size: 1.1em; margin: 0 5px; }
    .post-list li { flex-direction: column; align-items: stretch; }
    .post-list li img { width: 100%; height: 180px; }
    .post-list-snippet{ display:none; }
    h2.post-title {
        font-size: 1.6em;
        text-align: center;
        padding-bottom: 10px;
        margin-bottom: 15px;
        border-bottom: 3px solid var(--accent-color);
    }
    .post-meta { text-align:center; }
    .post-body img { max-height: 450px; }
}
`
  },

  init() {
    this.injectCSS();
    this.initNavigation();
    this.initMainSlider();
    this.initMessageCarousel();
    this.initGalleryDragScroll();
    this.showPageLayout();
  },

  injectCSS() {
    let styleElem = document.getElementById(this.config.mainStyleId);
    if (!styleElem) {
      styleElem = document.createElement('style');
      styleElem.id = this.config.mainStyleId;
      document.head.appendChild(styleElem);
    }
    styleElem.textContent = this.config.cssContent;
  },

  showPageLayout() {
    ['header', 'main', 'footer'].forEach(id => {
      const element = document.getElementById(id);
      if (element) element.style.display = 'block';
    });
  },

  initNavigation() {
    const logo = document.querySelector('.logo');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const dropdowns = document.querySelectorAll('.dropdown');
    const searchToggle = document.getElementById('searchToggle');
    const dropdownSearchForm = document.getElementById('dropdownSearchForm');

    if (logo) {
      logo.addEventListener('click', () => {
        window.location.href = '/';
      });
    }

    const closeMenuAndDropdowns = () => {
      if (navMenu) navMenu.classList.remove('active');
      if (dropdownSearchForm) dropdownSearchForm.classList.remove('active');
      if (mobileOverlay) mobileOverlay.classList.remove('active');
      dropdowns.forEach(d => {
        d.classList.remove('open');
        const content = d.querySelector('.dropdown-content');
        if (content) content.style.display = 'none';
      });
    };

    if (searchToggle && dropdownSearchForm) {
      searchToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
        }
        const isActive = dropdownSearchForm.classList.toggle('active');

        if (mobileOverlay) {
          mobileOverlay.classList.toggle('active', isActive);
        }

        if (isActive) {
          const input = dropdownSearchForm.querySelector('input[type="search"]');
          if (input) input.focus();
        }
      });

      document.addEventListener('click', (e) => {
        if (!dropdownSearchForm.contains(e.target) && !searchToggle.contains(e.target)) {
          dropdownSearchForm.classList.remove('active');
          if (mobileOverlay && (!navMenu || !navMenu.classList.contains('active'))) {
            mobileOverlay.classList.remove('active');
          }
        }
      });
    }

    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dropdownSearchForm && dropdownSearchForm.classList.contains('active')) {
          dropdownSearchForm.classList.remove('active');
        }
        const isActive = navMenu.classList.toggle('active');
        if (mobileOverlay) {
          mobileOverlay.classList.toggle('active', isActive);
        }
      });

      if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMenuAndDropdowns);
      }

      dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.dropdown-link');
        if (link) {
          link.addEventListener('click', (e) => {
            if (window.innerWidth <= 992) {
              e.preventDefault();
              dropdowns.forEach(other => {
                if (other !== dropdown) {
                  other.classList.remove('open');
                  const otherContent = other.querySelector('.dropdown-content');
                  if (otherContent) otherContent.style.display = 'none';
                }
              });

              dropdown.classList.toggle('open');
              const content = dropdown.querySelector('.dropdown-content');
              if (content) {
                content.style.display = dropdown.classList.contains('open') ? 'block' : 'none';
              }
            }
          });
        }
      });

      navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          if (window.innerWidth <= 992 && !link.classList.contains('dropdown-link')) {
            closeMenuAndDropdowns();
          }
        });
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 992) {
          navMenu.classList.remove('active');
          dropdowns.forEach(dropdown => {
            dropdown.classList.remove('open');
            const content = dropdown.querySelector('.dropdown-content');
            if (content) content.style.display = '';
          });
          if (mobileOverlay && (!dropdownSearchForm || !dropdownSearchForm.classList.contains('active'))) {
            mobileOverlay.classList.remove('active');
          }
        }
      });
    }
  },

  initMainSlider() {
    const sliderWrapper = document.querySelector('.slider-wrapper');
    if (!sliderWrapper) return;

    const sliderItems = document.querySelectorAll('.slider-item');
    const prevButton = document.querySelector('.slider-container .prev');
    const nextButton = document.querySelector('.slider-container .next');
    const sliderContainer = document.querySelector('.slider-container');
    
    let currentIndex = 0;
    const totalItems = sliderItems.length;
    let autoSlideInterval;

    const updateSliderPosition = () => {
      if (totalItems > 0) {
        sliderWrapper.style.transform = `translateX(${-currentIndex * 100}%)`;
      }
    };

    if (totalItems > 1 && prevButton && nextButton) {
      const nextSlide = () => {
        currentIndex = (currentIndex + 1) % totalItems;
        updateSliderPosition();
      };

      const prevSlide = () => {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateSliderPosition();
      };

      nextButton.addEventListener('click', nextSlide);
      prevButton.addEventListener('click', prevSlide);

      autoSlideInterval = setInterval(nextSlide, 5000);

      if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        sliderContainer.addEventListener('mouseleave', () => {
          clearInterval(autoSlideInterval);
          autoSlideInterval = setInterval(nextSlide, 5000);
        });
      }

      window.addEventListener('resize', updateSliderPosition);
    }
  },

  initMessageCarousel() {
    const wrapper = document.getElementById('messageWrapper');
    const prevBtn = document.getElementById('prevMessage');
    const nextBtn = document.getElementById('nextMessage');

    if (!wrapper || !prevBtn || !nextBtn) return;

    const items = wrapper.querySelectorAll('.message-item');
    const totalItems = items.length;
    let currentIdx = 0;
    let autoSlideInterval;

    if (totalItems <= 1) {
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
      return;
    }

    const updateCarousel = () => {
      wrapper.style.transform = `translateX(${-currentIdx * 100}%)`;
    };

    const startAutoSlide = () => {
      clearInterval(autoSlideInterval);
      autoSlideInterval = setInterval(() => {
        currentIdx = (currentIdx + 1) % totalItems;
        updateCarousel();
      }, 7000);
    };

    const manualAdvance = (direction) => {
      clearInterval(autoSlideInterval);
      if (direction === 'next') {
        currentIdx = (currentIdx + 1) % totalItems;
      } else {
        currentIdx = (currentIdx === 0) ? totalItems - 1 : currentIdx - 1;
      }
      updateCarousel();
      setTimeout(startAutoSlide, 15000);
    };

    prevBtn.addEventListener('click', () => manualAdvance('prev'));
    nextBtn.addEventListener('click', () => manualAdvance('next'));

    updateCarousel();
    startAutoSlide();
  },

  initGalleryDragScroll() {
    const slider = document.querySelector('.galeri-carousel-wrapper');
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      slider.classList.add('is-dragging');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.classList.remove('is-dragging');
    });

    slider.addEventListener('mouseup', () => {
      isDown = false;
      slider.classList.remove('is-dragging');
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2;
      slider.scrollLeft = scrollLeft - walk;
    });
  }
};

document.addEventListener('DOMContentLoaded', () => sman1telukbintan.init());