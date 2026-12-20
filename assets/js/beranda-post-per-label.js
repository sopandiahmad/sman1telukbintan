(function() {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function renderLabelSection(json, config) {
    const targetContainer = typeof config.target === 'string'
      ? document.getElementById(config.target)
      : config.target;

    if (!targetContainer || !json.feed) return;

    const entries = json.feed.entry || [];
    const labelName = (config.label || '').trim();
    const hasLabel = labelName.length > 0;

    const headingText = config.title || (hasLabel ? `${labelName} Terbaru` : 'Postingan Terbaru');
    const emptyText = config.emptyText || (hasLabel ? `Belum ada ${labelName.toLowerCase()} terbaru.` : 'Belum ada postingan terbaru.');
    const buttonText = config.buttonText || (hasLabel ? `Lihat Semua ${labelName} &#187;` : 'Lihat Semua Postingan &#187;');
    const buttonUrl = config.buttonUrl || (hasLabel ? `/search/label/${encodeURIComponent(labelName)}` : '/search');
    const placeholderText = hasLabel ? labelName : 'Postingan';

    const itemsHtml = entries.map(entry => {
      const altLink = entry.link ? entry.link.find(l => l.rel === 'alternate') : null;
      const postUrl = altLink ? altLink.href : '#';
      const postTitle = entry.title ? entry.title.$t : 'Tanpa Judul';
      let thumbnail = `https://placehold.co/320x200/00448a/ffffff?text=${encodeURIComponent(placeholderText)}`;

      if (entry.media$thumbnail) {
        thumbnail = entry.media$thumbnail.url.replace(/\/s\d+(-c)?\/?/, '/s320/');
      } else if (entry.content && entry.content.$t) {
        const imgMatch = entry.content.$t.match(/<img[^>]+src=["']([^"']+)["']/i);
        if (imgMatch && imgMatch[1]) {
          thumbnail = imgMatch[1];
          if (thumbnail.includes('.blogspot.com') || thumbnail.includes('.googleusercontent.com')) {
            thumbnail = thumbnail
              .replace(/\/s\d+(-c)?\/?/, '/s320/')
              .replace(/\/w\d+-h\d+(-c)?\/?/, '/s320/');
          }
        }
      }

      const postContent = ('content' in entry) ? entry.content.$t : ('summary' in entry) ? entry.summary.$t : '';
      const strippedContent = postContent.replace(/<.*?>/g, '');
      const words = strippedContent.trim().split(/\s+/).filter(Boolean);
      const snippet = words.length > 0 ? words.slice(0, 20).join(' ') + '...' : '';

      let postDate = '';
      if (entry.published && entry.published.$t) {
        const date = new Date(entry.published.$t);
        postDate = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
      }

      return `
        <li class="post-list-by-label-item">
          <a href="${postUrl}" title="${escapeHtml(postTitle)}">
            <img src="${thumbnail}" alt="${escapeHtml(postTitle)}" loading="lazy"/>
          </a>
          <div class="post-list-content-wrapper">
            <h4><a href="${postUrl}" title="${escapeHtml(postTitle)}">${escapeHtml(postTitle)}</a></h4>
            ${postDate ? `<span>${escapeHtml(postDate)}</span>` : ''}
            <p class="post-list-snippet">${escapeHtml(snippet)}</p>
            <a class="read-more" href="${postUrl}" title="${escapeHtml(postTitle)}">Selengkapnya &#187;</a>
          </div>
        </li>
      `;
    }).join('');

    targetContainer.className = 'post-list-section';
    targetContainer.innerHTML = `
      <h2>${escapeHtml(headingText)}</h2>
      <ul class="post-list">
        ${itemsHtml || `<li>${escapeHtml(emptyText)}</li>`}
      </ul>
      <p style="text-align: center; margin-top: 20px;">
        <a href="${buttonUrl}" class="cta-button">${buttonText}</a>
      </p>
    `;
  }

  window.labelCallbacks = window.labelCallbacks || {};

  function initDynamicLabelSections() {
    const sections = document.querySelectorAll('[data-beranda-post-per-label]');

    sections.forEach((section, index) => {
      const label = (section.getAttribute('data-label') || '').trim();
      const title = section.getAttribute('data-title') || ''; // Biarkan kosong agar fallback di renderLabelSection bekerja
      const maxResults = section.getAttribute('data-max') || '5';
      const callbackName = `renderLabelSection_${index}_${Date.now()}`;

      window.labelCallbacks[callbackName] = function(json) {
        renderLabelSection(json, {
          target: section,
          label: label,
          title: title
        });
        delete window.labelCallbacks[callbackName];
      };

      const labelPath = label ? `/-/${encodeURIComponent(label)}` : '';
      const feedUrl = `/feeds/posts/default${labelPath}?alt=json-in-script&max-results=${maxResults}&callback=labelCallbacks.${callbackName}`;
      const script = document.createElement('script');
      script.src = feedUrl;
      document.body.appendChild(script);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDynamicLabelSections);
  } else {
    initDynamicLabelSections();
  }
})();