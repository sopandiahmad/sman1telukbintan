(function() {
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function autoFitTitles() {
    const titleElements = document.querySelectorAll('.slider-caption h3');
    let minFontSize = 2.0;
  
    titleElements.forEach(h3 => {
      const captionBox = h3.parentElement;
      let fontSize = 2.0;
      h3.style.fontSize = fontSize + 'rem';

      while (
        (h3.scrollHeight > captionBox.clientHeight || h3.scrollWidth > captionBox.clientWidth) &&
        fontSize > 0.65
      ) {
        fontSize -= 0.05;
        h3.style.fontSize = fontSize + 'rem';
      }
    
      if (fontSize < minFontSize) {
        minFontSize = fontSize;
      }
    });
  
    titleElements.forEach(h3 => {
      h3.style.fontSize = minFontSize + 'rem';
    });
  }

  window.showRandomSliderPosts = function(json) {
    const targetContainer = document.getElementById('main-slider-root');
    if (!targetContainer || !json.feed || !json.feed.entry) return;

    const allPostsData = json.feed.entry.map(entry => {
      const altLink = entry.link.find(l => l.rel === 'alternate');
      const postUrl = altLink ? altLink.href : '#';
      const postTitle = entry.title ? entry.title.$t : 'Tanpa Judul';

      let imageUrl = 'https://placehold.co/1200x600/00448a/ffffff?text=SMAN1TB';

      if (entry.media$thumbnail) {
        imageUrl = entry.media$thumbnail.url.replace(/\/s\d+(-c)?\/?/, '/s1600/');
      } else if (entry.content && entry.content.$t) {
        const imgMatch = entry.content.$t.match(/<img[^>]+src=["']([^"']+)["']/i);
        if (imgMatch && imgMatch[1]) {
          imageUrl = imgMatch[1];
          if (imageUrl.includes('.blogspot.com') || imageUrl.includes('.googleusercontent.com')) {
            imageUrl = imageUrl
              .replace(/\/s\d+(-c)?\/?/, '/s1600/')
              .replace(/\/w\d+-h\d+(-c)?\/?/, '/s1600/');
          }
        }
      }

      return {
        url: postUrl,
        title: postTitle,
        image: imageUrl
      };
    });

    const randomPosts = shuffleArray(allPostsData);

    const itemsHtml = randomPosts.map(post => `
      <div class="slider-item" style="background-image: url('${post.image}');">
        <div class="slider-caption">
          <h3><a href="${post.url}" title="${escapeHtml(post.title)}">${escapeHtml(post.title)}</a></h3>
        </div>
      </div>
    `).join('');

    targetContainer.className = 'slider-container';
    targetContainer.innerHTML = `
      <div class="slider-wrapper" id="random-slider-wrapper">
        ${itemsHtml}
      </div>
      <button class="slider-nav-button prev" aria-label="Sebelumnya">&#10094;</button>
      <button class="slider-nav-button next" aria-label="Berikutnya">&#10095;</button>
    `;
  
    if (document.readyState === 'interactive' || document.readyState === 'complete') {
      requestAnimationFrame(autoFitTitles);
    } else {
      document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(autoFitTitles));
    }
  
    window.addEventListener('load', autoFitTitles);
    window.addEventListener('resize', autoFitTitles);

    if (typeof sman1telukbintan !== 'undefined' && typeof sman1telukbintan.initMainSlider === 'function') {
      sman1telukbintan.initMainSlider();
    }
  };

  var script = document.createElement('script');
  script.src = '/feeds/posts/default/-/_slider?alt=json-in-script&max-results=5&callback=showRandomSliderPosts';
  document.body.appendChild(script);
})();