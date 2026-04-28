document.addEventListener('DOMContentLoaded', () => {
  const kwInput = document.getElementById('keywords');
  const wlInput = document.getElementById('whitelist');
  const modeSelect = document.getElementById('mode');
  const statusDiv = document.getElementById('status');
  const clearBtn = document.getElementById('clear-all');

  function updateUI() {
    chrome.storage.local.get(['keywords', 'whitelist', 'mode'], (data) => {
      const keywords = data.keywords || [];
      const whitelist = data.whitelist || [];
      
      kwInput.value = keywords.join(', ');
      wlInput.value = whitelist.join('\n');
      modeSelect.value = data.mode || 'text-block';

      chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        const url = tabs[0]?.url || "";
        let hostname = "";
        try { hostname = new URL(url).hostname.toLowerCase(); } catch(e) {}

        const isWhitelisted = whitelist.some(site => site && hostname.includes(site.toLowerCase()));
        const hasKeywords = keywords.length > 0;
        const isWebPage = url.startsWith('http');

        if (hasKeywords && !isWhitelisted && isWebPage) {
          statusDiv.className = "status-bar active";
          statusDiv.innerHTML = '<span class="dot"></span> Webshade: Active';
        } else {
          statusDiv.className = "status-bar inactive";
          statusDiv.innerHTML = '<span class="dot"></span> Webshade: Inactive';
        }
      });
    });
  }

  // Run on open
  updateUI();

  // Clear All
  clearBtn.addEventListener('click', () => {
    if (confirm("Reset Webshade settings?")) {
      chrome.storage.local.clear(() => {
        updateUI();
        chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
          if (tabs[0]) chrome.tabs.reload(tabs[0].id);
        });
      });
    }
  });

  // Save
  document.getElementById('save').addEventListener('click', () => {
    const keywords = kwInput.value.split(',').map(s => s.trim().toLowerCase()).filter(s => s);
    const whitelist = wlInput.value.split('\n').map(s => s.trim().toLowerCase()).filter(s => s);
    const mode = modeSelect.value;

    chrome.storage.local.set({ keywords, whitelist, mode }, () => {
      chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        if (tabs[0]) chrome.tabs.reload(tabs[0].id);
      });
      window.close();
    });
  });
});