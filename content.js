chrome.storage.local.get(['keywords', 'whitelist', 'mode'], (data) => {
  const keywords = data.keywords || [];
  if (keywords.length === 0) return;

  const currentUrl = window.location.hostname.toLowerCase();
  const whitelist = data.whitelist || [];
  
  // Check if current site is whitelisted
  if (whitelist.some(site => site && currentUrl.includes(site.toLowerCase()))) {
    return;
  }

  const mode = data.mode;

  // Tier 3: Blur Entire Page
  if (mode === 'blur-page') {
    const bodyText = document.body.innerText.toLowerCase();
    if (keywords.some(kw => bodyText.includes(kw))) {
      document.documentElement.style.filter = 'blur(20px)';
      document.documentElement.style.pointerEvents = 'none';
      return;
    }
  }

  // Tier 1 & 2: Element Scraping
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while (node = walk.nextNode()) {
    const text = node.nodeValue.toLowerCase();
    if (keywords.some(kw => text.includes(kw))) {
      if (mode === 'text-block') {
        keywords.forEach(kw => {
          const regex = new RegExp(kw, 'gi');
          node.nodeValue = node.nodeValue.replace(regex, '[CONTENT SHADED]');
        });
      } else if (mode === 'blur-passage') {
        const parent = node.parentElement;
        if (parent && !['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.tagName)) {
          parent.style.filter = 'blur(6px)';
        }
      }
    }
  }
});