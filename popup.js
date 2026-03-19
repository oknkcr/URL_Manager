// State
let bookmarks = [];
let editingId = null;
let selectedColor = '#7c6af7';

const COLORS = ['#7c6af7','#f7776a','#6af7b0','#f7d46a','#6ac8f7','#f76af0'];

// DOM
const inputName = document.getElementById('inputName');
const inputUrl = document.getElementById('inputUrl');
const btnAdd = document.getElementById('btnAdd');
const btnCurrent = document.getElementById('btnCurrent');
const searchInput = document.getElementById('searchInput');
const listContainer = document.getElementById('listContainer');
const emptyState = document.getElementById('emptyState');
const countBadge = document.getElementById('countBadge');
const toast = document.getElementById('toast');
const modalOverlay = document.getElementById('modalOverlay');
const editName = document.getElementById('editName');
const editUrl = document.getElementById('editUrl');
const btnCancel = document.getElementById('btnCancel');
const btnSave = document.getElementById('btnSave');
const colorPicker = document.getElementById('colorPicker');

// Init
document.addEventListener('DOMContentLoaded', () => {
  loadBookmarks();
  buildColorPicker();
});

function buildColorPicker() {
  colorPicker.innerHTML = '';
  COLORS.forEach(c => {
    const el = document.createElement('div');
    el.className = 'color-option' + (c === selectedColor ? ' selected' : '');
    el.style.background = c;
    el.addEventListener('click', () => {
      selectedColor = c;
      document.querySelectorAll('.color-option').forEach(o => o.classList.remove('selected'));
      el.classList.add('selected');
    });
    colorPicker.appendChild(el);
  });
}

function loadBookmarks() {
  chrome.storage.local.get('bookmarks', (data) => {
    bookmarks = data.bookmarks || [];
    render();
  });
}

function save() {
  chrome.storage.local.set({ bookmarks });
}

function addBookmark(name, url, color) {
  if (!url) return;
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }
  const id = Date.now().toString();
  bookmarks.unshift({ id, name: name || url, url, color: color || '#7c6af7' });
  save();
  render();
  showToast('✓ Eklendi!');
}

function deleteBookmark(id) {
  bookmarks = bookmarks.filter(b => b.id !== id);
  save();
  render();
  showToast('🗑 Silindi');
}

function openBookmark(url) {
  chrome.tabs.create({ url });
}

function getFavicon(url) {
  try {
    const domain = new URL(url).origin;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
  } catch {
    return null;
  }
}

function getDomain(url) {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
}

function render(filter = '') {
  const filtered = filter
    ? bookmarks.filter(b =>
        b.name.toLowerCase().includes(filter.toLowerCase()) ||
        b.url.toLowerCase().includes(filter.toLowerCase())
      )
    : bookmarks;

  // Update count
  const n = bookmarks.length;
  countBadge.textContent = n + ' kayıt';

  if (filtered.length === 0) {
    listContainer.innerHTML = '';
    const es = document.createElement('div');
    es.className = 'empty-state';
    es.innerHTML = filter
      ? `<div class="empty-icon">🔍</div><div class="empty-title">Sonuç bulunamadı</div>`
      : `<div class="empty-icon">📋</div><div class="empty-title">Henüz kayıt yok</div><div class="empty-sub">Yukarıdan URL ekleyerek başla</div>`;
    listContainer.appendChild(es);
    return;
  }

  listContainer.innerHTML = '';
  filtered.forEach(b => {
    const item = document.createElement('div');
    item.className = 'bookmark-item';
    item.innerHTML = `
      <div class="color-dot" style="background:${b.color || '#7c6af7'}"></div>
      <div class="bookmark-favicon" id="fav-${b.id}">
        <span style="font-size:12px">🌐</span>
      </div>
      <div class="bookmark-info">
        <div class="bookmark-name">${escHtml(b.name)}</div>
        <div class="bookmark-url">${escHtml(getDomain(b.url))}</div>
      </div>
      <div class="bookmark-actions">
        <button class="action-btn open" title="Aç" data-id="${b.id}">↗</button>
        <button class="action-btn edit-btn" title="Düzenle" data-id="${b.id}">✏</button>
        <button class="action-btn del-btn" title="Sil" data-id="${b.id}">✕</button>
      </div>
    `;

    // Favicon
    const favUrl = getFavicon(b.url);
    if (favUrl) {
      const img = document.createElement('img');
      img.src = favUrl;
      img.onerror = () => {};
      img.onload = () => {
        const container = document.getElementById(`fav-${b.id}`);
        if (container) { container.innerHTML = ''; container.appendChild(img); }
      };
    }

    // Click row to open
    item.addEventListener('click', (e) => {
      if (e.target.closest('.bookmark-actions')) return;
      openBookmark(b.url);
    });

    // Action buttons
    item.querySelector('.open').addEventListener('click', () => openBookmark(b.url));
    item.querySelector('.edit-btn').addEventListener('click', () => openEdit(b.id));
    item.querySelector('.del-btn').addEventListener('click', () => deleteBookmark(b.id));

    listContainer.appendChild(item);
  });
}

function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Add
btnAdd.addEventListener('click', () => {
  const name = inputName.value.trim();
  const url = inputUrl.value.trim();
  if (!url) { inputUrl.focus(); return; }
  addBookmark(name, url, selectedColor);
  inputName.value = '';
  inputUrl.value = '';
});

[inputName, inputUrl].forEach(inp => {
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btnAdd.click();
  });
});

// Current tab
btnCurrent.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      const tab = tabs[0];
      inputUrl.value = tab.url || '';
      inputName.value = tab.title || '';
      inputName.focus();
    }
  });
});

// Search
searchInput.addEventListener('input', () => {
  render(searchInput.value);
});

// Edit modal
function openEdit(id) {
  const b = bookmarks.find(x => x.id === id);
  if (!b) return;
  editingId = id;
  editName.value = b.name;
  editUrl.value = b.url;
  selectedColor = b.color || '#7c6af7';
  buildColorPicker();
  modalOverlay.classList.add('open');
  editName.focus();
}

btnCancel.addEventListener('click', () => {
  modalOverlay.classList.remove('open');
  editingId = null;
});

btnSave.addEventListener('click', () => {
  if (!editingId) return;
  const b = bookmarks.find(x => x.id === editingId);
  if (!b) return;
  b.name = editName.value.trim() || b.name;
  b.url = editUrl.value.trim() || b.url;
  b.color = selectedColor;
  save();
  render(searchInput.value);
  modalOverlay.classList.remove('open');
  editingId = null;
  showToast('✓ Güncellendi!');
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove('open');
    editingId = null;
  }
});

// Toast
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}
