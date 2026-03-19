# 🔖 URL Defterim — Browser Bookmark Extension

A lightweight, beautifully designed browser extension for saving, naming, and organizing URLs — built for **Microsoft Edge** (Chromium-compatible).

![Manifest Version](https://img.shields.io/badge/Manifest-v3-7c6af7?style=flat-square)
![Edge](https://img.shields.io/badge/Microsoft%20Edge-Compatible-0078D4?style=flat-square&logo=microsoft-edge)
![Chrome](https://img.shields.io/badge/Chrome-Compatible-4285F4?style=flat-square&logo=google-chrome)
![License](https://img.shields.io/badge/License-MIT-6af7b0?style=flat-square)

---

## ✨ Features

- **Add URLs manually** — enter a custom name and URL, then save instantly
- **One-click current tab capture** — auto-fills the active tab's title and URL
- **Live search** — filter bookmarks in real time by name or URL
- **Color tagging** — assign one of 6 colors to visually categorize bookmarks
- **Favicon display** — site icons are automatically fetched and shown
- **Edit bookmarks** — update name, URL, or color at any time
- **Delete bookmarks** — remove entries with a single click
- **Persistent storage** — all bookmarks are saved locally via `chrome.storage`

---

## 📁 Project Structure

```
url-bookmarks-extension/
├── manifest.json   # Extension configuration (Manifest v3)
├── popup.html      # Extension UI markup & styles
├── popup.js        # All bookmark logic (add, edit, delete, search)
├── icon16.png      # Toolbar icon (16×16)
├── icon48.png      # Extension management icon (48×48)
└── icon128.png     # Web Store / install icon (128×128)
```

---

## 🚀 Installation

### Microsoft Edge

1. Download or clone this repository
2. Navigate to `edge://extensions` in Edge
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **"Load unpacked"**
5. Select the `url-bookmarks-extension/` folder
6. The extension icon will appear in your toolbar

### Google Chrome

Same steps — navigate to `chrome://extensions` instead.

---

## 🛠 How to Use

| Action | How |
|---|---|
| Add a URL | Fill in the name and URL fields, click **+ Ekle** |
| Save current tab | Click the **⚡ Mevcut sekmeyi ekle** button |
| Open a bookmark | Click anywhere on the bookmark row |
| Edit a bookmark | Hover the row → click ✏ |
| Delete a bookmark | Hover the row → click ✕ |
| Search | Type in the search bar — results filter instantly |
| Color tag | Choose a color dot while adding or editing |

---

## 🔒 Permissions

| Permission | Reason |
|---|---|
| `storage` | Save and persist bookmarks locally |
| `tabs` | Read the active tab's URL and title |
| `activeTab` | Access the currently focused tab |

No data is ever sent to any external server. Everything stays in your browser.

---

## 🧱 Tech Stack

- **Manifest v3** — latest Chrome/Edge extension standard
- **Vanilla JS** — no frameworks, no dependencies
- **`chrome.storage.local`** — persistent local storage API
- **Google Favicon API** — fetches site icons dynamically
- **Google Fonts** — Syne & DM Mono typefaces via CDN

---

## 📸 Preview

> The extension popup features a dark-themed interface with color-coded bookmarks, live search, favicon display, and an inline edit modal.

---

## 📄 License

MIT — free to use, modify, and distribute.

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request
