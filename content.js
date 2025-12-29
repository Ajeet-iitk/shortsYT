// Remove Shorts elements from YouTube

function removeShortsElements() {
  // Remove Shorts shelf on homepage
  const shortsShelf = document.querySelectorAll('ytd-reel-shelf-renderer');
  shortsShelf.forEach(el => el.remove());
  
  // Remove Shorts tab in sidebar
  const shortsLinks = document.querySelectorAll('a[href="/shorts"], a[title="Shorts"]');
  shortsLinks.forEach(el => {
    const parent = el.closest('ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer');
    if (parent) parent.remove();
  });
  
  // Remove Shorts button from mobile/tablet views
  const shortsTabs = document.querySelectorAll('[tab-identifier="FEshorts"]');
  shortsTabs.forEach(el => el.remove());
  
  // Remove individual Shorts videos from feeds
  const shortsVideos = document.querySelectorAll('ytd-rich-item-renderer, ytd-grid-video-renderer, ytd-video-renderer');
  shortsVideos.forEach(el => {
    const thumbnail = el.querySelector('ytd-thumbnail');
    if (thumbnail) {
      const overlays = thumbnail.querySelectorAll('ytd-thumbnail-overlay-time-status-renderer');
      overlays.forEach(overlay => {
        if (overlay.textContent.includes('SHORTS') || overlay.querySelector('[aria-label*="Shorts"]')) {
          el.remove();
        }
      });
    }
    
    // Check for shorts URL in links
    const link = el.querySelector('a[href*="/shorts/"]');
    if (link) el.remove();
  });
  
  // Remove Shorts from search results
  const reelItems = document.querySelectorAll('ytd-reel-item-renderer');
  reelItems.forEach(el => el.remove());
}

// Run immediately
removeShortsElements();

// Watch for dynamic content loading
const observer = new MutationObserver((mutations) => {
  removeShortsElements();
});

// Start observing when DOM is ready
if (document.body) {
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
} else {
  document.addEventListener('DOMContentLoaded', () => {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  });
}

// Also run on URL changes (YouTube is a single-page app)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    setTimeout(removeShortsElements, 500);
  }
}).observe(document.querySelector('title'), {
  subtree: true,
  characterData: true,
  childList: true
});