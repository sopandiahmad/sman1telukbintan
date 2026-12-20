(function() {
  const PER_PAGE = 5;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  window.fetchRecentPostsPage = function(page) {
    const startIndex = (page - 1) * PER_PAGE + 1;

    const oldScript = document.getElementById('recent-posts-jsonp-script');
    if (oldScript) oldScript.remove();

    const rootElement = document.getElementById('beranda-terbaru-root');
    if (rootElement) {
      rootElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const script = document.createElement('script');
    script.id = 'recent-posts-jsonp-script';
    script.src = `/feeds/posts/default?alt=json-in-script&start-index=${startIndex}&max-results=${PER_PAGE}&callback=showRecentPosts`;
    document.body.appendChild(script);
  };

  window.showRecentPosts = function(json) {
    const targetContainer = document.getElementById('beranda-terbaru-root');
    if (!targetContainer || !json.feed) return;

    const totalResults = json.feed.openSearch$totalResults ? parseInt(json.feed.openSearch$totalResults.$t, 10) : 0;
    const startIndex = json.feed.openSearch$startIndex ? parseInt(json.feed.openSearch$startIndex.$t, 10) : 1;
    const currentPage = Math.floor((startIndex - 1) / PER_PAGE) + 1;
    const totalPages = Math.ceil(totalResults / PER_PAGE) || 1;

    const entries = json.feed.entry || [];

    const itemsHtml = entries.map(entry => {
      const altLink = entry.link ? entry.link.find(l => l.rel === 'alternate') : null;
      const postUrl = altLink ? altLink.href : '#';
      const postTitle = entry.title ? entry.title.$t : 'Tanpa Judul';

      let thumbnail = 'https://placehold.co/320x200/00448a/ffffff?text=Terbaru';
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

    let paginationHtml = '';
    if (totalPages > 1) {
      paginationHtml = `
        <div class="pagination-wrapper" style="display: flex; justify-content: center; align-items: center; gap: 12px; margin-top: 25px; flex-wrap: wrap;">
          <button class="cta-button" 
                  style="padding: 8px 16px; font-size: 0.85em; ${currentPage <= 1 ? 'opacity: 0.5; cursor: not-allowed;' : 'cursor: pointer;'}"
                  ${currentPage <= 1 ? 'disabled' : `onclick="fetchRecentPostsPage(${currentPage - 1})"`}>
            &#171; Prev
          </button>
          
          <span style="font-size: 0.9em; font-weight: bold; color: var(--primary-color);">
            ${currentPage}/${totalPages}
          </span>
          
          <button class="cta-button" 
                  style="padding: 8px 16px; font-size: 0.85em; ${currentPage >= totalPages ? 'opacity: 0.5; cursor: not-allowed;' : 'cursor: pointer;'}"
                  ${currentPage >= totalPages ? 'disabled' : `onclick="fetchRecentPostsPage(${currentPage + 1})"`}>
            Next &#187;
          </button>
        </div>
      `;
    }

    targetContainer.innerHTML = `
      <h2>Terbaru</h2>
      <ul id="post-terbaru-beranda" class="post-list">
        ${itemsHtml || '<li>Belum ada postingan terbaru.</li>'}
      </ul>
      ${paginationHtml}
    `;
  };

  var script = document.createElement('script');
  script.src = '/feeds/posts/default?alt=json-in-script&max-results=5&callback=showRecentPosts';
  document.body.appendChild(script);
})();