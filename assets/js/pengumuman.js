(function() {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  window.showSpecialMessages = function(json) {
    const targetContainer = document.getElementById('special-message-root');
    if (!targetContainer || !json.feed || !json.feed.entry) return;

    const itemsHtml = json.feed.entry.map(entry => {
      const altLink = entry.link ? entry.link.find(l => l.rel === 'alternate') : null;
      const postUrl = altLink ? altLink.href : '#';
      const postTitle = entry.title ? entry.title.$t : 'Pengumuman';
      const postContent = ('content' in entry) ? entry.content.$t : ('summary' in entry) ? entry.summary.$t : '';
      const strippedContent = postContent.replace(/<.*?>/g, '');
      const words = strippedContent.trim().split(/\s+/).filter(Boolean);
      const snippet = words.length > 0 ? words.slice(0, 10).join(' ') + '...' : 'Klik tombol untuk detail selengkapnya.';

      return `
        <div class="message-item">
          <h3>${escapeHtml(postTitle)}</h3>
          <p>${escapeHtml(snippet)}</p>
          <a href="${postUrl}" class="cta-button">Lihat Detail</a>
        </div>
      `;
    }).join('');

    targetContainer.className = 'special-message';
    targetContainer.id = 'specialMessage';
  
    targetContainer.innerHTML = `
      <div class="message-wrapper" id="messageWrapper">
        ${itemsHtml}
      </div>
      <button class="message-nav-button prev-message" id="prevMessage" aria-label="Sebelumnya">&#10094;</button>
      <button class="message-nav-button next-message" id="nextMessage" aria-label="Berikutnya">&#10095;</button>
    `;

    if (typeof sman1telukbintan !== 'undefined' && typeof sman1telukbintan.initMessageCarousel === 'function') {
      sman1telukbintan.initMessageCarousel();
    }
  };

  var script = document.createElement('script');
  script.src = '/feeds/posts/default/-/Pengumuman?alt=json-in-script&max-results=3&callback=showSpecialMessages';
  document.body.appendChild(script);
})();