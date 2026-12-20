(function() {
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  window.showGaleri = function(json) {
    const targetContainer = document.getElementById('galeri-root');
    if (!targetContainer || !json.feed || !json.feed.entry) return;

    const allImages = [];

    json.feed.entry.forEach(entry => {
      let imageUrl = null;
      let originalUrl = null;

      if (entry.media$thumbnail) {
        const rawUrl = entry.media$thumbnail.url;
        imageUrl = rawUrl.replace(/\/s\d+(-c)?\/?/, '/w500-h350-c/');
        originalUrl = rawUrl.replace(/\/s\d+(-c)?\/?/, '/s1600/');
      } else if (entry.content && entry.content.$t) {
        const imgMatch = entry.content.$t.match(/<img[^>]+src=["']([^"']+)["']/i);
        if (imgMatch && imgMatch[1]) {
          const src = imgMatch[1];
          imageUrl = src;
          originalUrl = src;

          if (src.includes('.blogspot.com') || src.includes('.googleusercontent.com')) {
            imageUrl = src
              .replace(/\/s\d+(-c)?\/?/, '/w500-h350-c/')
              .replace(/\/w\d+-h\d+(-c)?\/?/, '/w500-h350-c/');
            originalUrl = src
              .replace(/\/s\d+(-c)?\/?/, '/s1600/')
              .replace(/\/w\d+-h\d+(-c)?\/?/, '/s1600/');
          }
        }
      }

      if (imageUrl) {
        allImages.push({ thumb: imageUrl, full: originalUrl });
      }
    });

    const randomImages = shuffleArray(allImages).slice(0, 10);

    const itemsHtml = randomImages.map(img => `
      <div class="carousel-item galeri-carousel-item" 
           style="background-image: url('${img.thumb}');"
           data-full-url="${img.full}"
           title="Klik untuk Zoom">
      </div>
    `).join('');

    targetContainer.className = 'content-section';
    targetContainer.style.cssText = 'text-align: center; padding: 20px; margin-bottom: 30px; background-color: #dee2e6; border-radius: 8px;';
    
    targetContainer.innerHTML = `
      <h2>Galeri</h2>
      <div class="carousel-wrapper galeri-carousel-wrapper" id="galeri-carousel-wrapper">
        ${itemsHtml || '<p style="padding: 20px;">Tidak ada gambar galeri.</p>'}
      </div>
    `;

    const wrapper = document.getElementById('galeri-carousel-wrapper');
    if (wrapper && randomImages.length > 0) {
      initDragScroll(wrapper);
      initLightbox(wrapper);
    }
  };

  function initDragScroll(slider) {
    let isDown = false;
    let startX, startY, scrollLeft;
    const DRAG_THRESHOLD = 5;

    const handleStart = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.pageX;
      const clientY = e.touches ? e.touches[0].clientY : e.pageY;

      isDown = true;
      slider.classList.add('is-dragging');
      startX = clientX - slider.offsetLeft;
      startY = clientY;
      scrollLeft = slider.scrollLeft;
      slider.dataset.moved = 'false';
    };

    const handleMove = (e) => {
      if (!isDown) return;
      const clientX = e.touches ? e.touches[0].clientX : e.pageX;
      const clientY = e.touches ? e.touches[0].clientY : e.pageY;
      const currentX = clientX - slider.offsetLeft;
      const dx = Math.abs(currentX - startX);

      if (dx > DRAG_THRESHOLD) {
        if (e.cancelable) e.preventDefault();
        slider.dataset.moved = 'true';
        const walk = (currentX - startX) * 1.5;
        slider.scrollLeft = scrollLeft - walk;
      }
    };

    const handleEnd = () => {
      isDown = false;
      slider.classList.remove('is-dragging');
    };

    slider.addEventListener('mousedown', handleStart);
    slider.addEventListener('mouseleave', handleEnd);
    slider.addEventListener('mouseup', handleEnd);
    slider.addEventListener('mousemove', handleMove);

    slider.addEventListener('touchstart', handleStart, { passive: true });
    slider.addEventListener('touchend', handleEnd);
    slider.addEventListener('touchmove', handleMove, { passive: false });
  }

  function initLightbox(wrapper) {
    if (!document.getElementById('simpleLightbox')) {
      const lightboxHTML = `
        <div id="simpleLightbox" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 9999; display: none; justify-content: center; align-items: center; cursor: zoom-out;">
          <img id="lightboxImage" src="" style="max-width: 90%; max-height: 90%; object-fit: contain; cursor: pointer;" alt="Preview Galeri">
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', lightboxHTML);
    }

    const lightbox = document.getElementById('simpleLightbox');
    const lightboxImage = document.getElementById('lightboxImage');

    if (lightbox) {
      lightbox.onclick = () => {
        lightbox.style.display = 'none';
      };
    }

    const items = wrapper.querySelectorAll('.galeri-carousel-item');
    items.forEach(item => {
      item.addEventListener('click', (e) => {
        if (wrapper.dataset.moved === 'true') {
          wrapper.dataset.moved = 'false';
          return;
        }
        e.stopPropagation();
        const fullUrl = item.getAttribute('data-full-url');
        if (fullUrl && lightbox && lightboxImage) {
          lightboxImage.src = fullUrl;
          lightbox.style.display = 'flex';
        }
      });
    });
  }

  var script = document.createElement('script');
  script.src = '/feeds/posts/default/-/_galeri?alt=json-in-script&max-results=10&callback=showGaleri';
  document.body.appendChild(script);
})();