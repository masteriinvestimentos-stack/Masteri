(() => {
  const target = document.querySelector('[data-video-library]');
  const videos = Array.isArray(window.MASTERI_VIDEOS) ? window.MASTERI_VIDEOS.filter(v => v.path) : [];
  if (!target || !videos.length) return;
  target.replaceChildren(...videos.map((item) => {
    const card = document.createElement('article');
    card.className = 'vehicle-video-card';
    card.innerHTML = `<div class=\"vehicle-video-media\"><video controls preload=\"metadata\" playsinline src=\"${item.path}\" aria-label=\"${item.title}\"></video></div><div class=\"vehicle-video-copy\"><p class=\"vehicle-video-topic\">${item.topic}</p><h3>${item.title}</h3><p>${item.summary}</p></div>`;
    return card;
  }));
})();
