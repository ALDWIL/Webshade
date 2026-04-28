# 🌑 Webshade Extension

Webshade is a cross-browser utility designed to scrape, detect, and block user-defined keywords across the web using three levels of intensity.

## 🚀 Installation Guide

| Browser | Method | Steps |
| :--- | :--- | :--- |
| **Chrome** | Developer Mode | `chrome://extensions` > Enable 'Developer mode' > 'Load unpacked' |
| **Opera** | Developer Mode | `opera://extensions` > Enable 'Developer mode' > 'Load unpacked' |
| **Edge** | Developer Mode | `edge://extensions` > Enable 'Developer mode' > 'Load unpacked' |
| **Firefox** | Debugging | `about:debugging` > 'This Firefox' > 'Load Temporary Add-on' |

---

## 🛠 Features
* **Tier 1:** Replaces specific keywords with `[CONTENT SHADED]`.
* **Tier 2:** Blurs the entire paragraph or container holding a keyword.
* **Tier 3:** Blurs the entire webpage if a keyword is found.
* **Whitelist:** Specify domains (e.g., `work-email.com`) where Webshade should never run.
* **Status Indicator:** Visual confirmation in the popup if Webshade is currently protecting the page.

## 📁 File Structure
* `manifest.json`: Core configuration.
* `content.js`: Web scraping & blocking engine.
* `popup.html/js`: User interface and settings management.
* `WS_icon.png`: Extension branding.

---

## 🌐 Browser Compatibility & Developer Access

| Browser | Supported | Namespace Used | Dev Mode Access |
| :--- | :--- | :--- | :--- |
| **Google Chrome** | ✅ Yes | `chrome.*` | `chrome://extensions` |
| **Opera / Opera GX** | ✅ Yes | `chrome.*` | `opera://extensions` |
| **Microsoft Edge** | ✅ Yes | `chrome.*` | `edge://extensions` |
| **Mozilla Firefox** | ✅ Yes | `chrome.*` (via shim) | `about:debugging` |
| **Brave** | ✅ Yes | `chrome.*` | `brave://extensions` |
