(function() {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  window.asideCallbacks = window.asideCallbacks || {};

  function initDynamicAsides() {
    const containers = document.querySelectorAll('[data-aside-post-list]');

    containers.forEach((container, index) => {
      const label = container.getAttribute('data-label') || '';
      const title = container.getAttribute('data-title') || (label || 'Terbaru');
      const maxResults = container.getAttribute('data-max') || '5';
      const emptyText = container.getAttribute('data-empty') || `Belum ada ${title.toLowerCase()} terbaru.`;
      
      const callbackName = `renderAside_${index}_${Date.now()}`;

      window.asideCallbacks[callbackName] = function(json) {
        if (!json.feed) return;

        const entries = json.feed.entry || [];
        const itemsHtml = entries.map(entry => {
          const altLink = entry.link ? entry.link.find(l => l.rel === 'alternate') : null;
          const postUrl = altLink ? altLink.href : '#';
          const postTitle = entry.title ? entry.title.$t : 'Tanpa Judul';

          return `
            <li>
              <a href="${postUrl}" title="${escapeHtml(postTitle)}">${escapeHtml(postTitle)}</a>
            </li>
          `;
        }).join('');

        container.innerHTML = `
          <h3>${escapeHtml(title)}</h3>
          <ul>
            ${itemsHtml || `<li>${escapeHtml(emptyText)}</li>`}
          </ul>
        `;

        delete window.asideCallbacks[callbackName];
      };

      const labelPath = label ? `/-/${encodeURIComponent(label)}` : '';
      const feedUrl = `/feeds/posts/default${labelPath}?alt=json-in-script&max-results=${maxResults}&callback=asideCallbacks.${callbackName}`;

      const script = document.createElement('script');
      script.src = feedUrl;
      document.body.appendChild(script);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDynamicAsides);
  } else {
    initDynamicAsides();
  }
})();