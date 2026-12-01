// Open the containing release for any retained historical bookmark.
(function () {
  'use strict';
  function openHistoryBookmark() {
    if (!location.hash) return;
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
    var target = document.getElementById(id);
    if (!target) return;
    if (/^v\d+-history$/.test(target.id)) {
      target = document.getElementById(target.id.replace('-history', '-release')) || target;
    }
    var needsScroll = false;
    var ancestor = target;
    while (ancestor) {
      if (ancestor.tagName === 'DETAILS') {
        needsScroll = true;
        ancestor.open = true;
      }
      ancestor = ancestor.parentElement;
    }
    if (needsScroll) requestAnimationFrame(function () { target.scrollIntoView(); });
  }
  openHistoryBookmark();
  window.addEventListener('hashchange', openHistoryBookmark);
})();
