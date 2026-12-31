/*
 * The launchpad page's behaviour. Runs in the webview, not in the extension.
 * Opens clicked items.
 * Splits the items into pages, showing only those that match the search, best first.
 * Sorts the items by name, A to Z or Z to A.
 * Moves between pages: dots, arrow keys, or swiping the grid sideways.
 * Fills the tray: drag an item in to add it, within to reorder, or back to the grid to remove it.
 * Depends on: media/fuzzy.js (loaded first). Used by: src/launchpadView.ts. Sends messages to: src/extension.ts.
 */

const vscode = acquireVsCodeApi();
const pages = document.getElementById('Pages');
const dotRow = document.getElementById('PageDots');
const search = document.getElementById('Search');
const sortButton = document.getElementById('Sort');
const items = [...pages.children];
let direction = 1; // 1 for A to Z, -1 for Z to A
let current = 0;

// Ignores capitals, and sorts numbers by value, so "File 2" comes before "File 10".
// Shared, as setting up the rules for every comparison is slow.
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

/**
 * Sorts items by a text value, A-Z or Z-A.
 *
 * @template T
 * @param {T[]} items - What to sort.
 * @param {(item: T) => string} text - Gets the text to sort by.
 * @param {1 | -1} [direction] - 1 for A-Z, -1 for Z-A.
 * @returns {T[]} A sorted copy.
 */
const sortByText = (items, text, direction = 1) =>
  [...items].sort((a, b) => direction * collator.compare(text(a), text(b)));

// How well an item matches; 0 is no match. Part of its id (publisher.name) counts as the weakest match.
function scoreItem(query, item) {
  return Fuzzy.score(query, item.title) || (item.dataset.id.toLowerCase().includes(query.toLowerCase()) ? 1 : 0);
}

function showMatchingItems() {
  const query = search.value.trim();
  const sorted = sortByText(items, item => item.title, direction);
  // Equal scores stay in name order.
  const matches = !query ? sorted : sorted
    .map(item => ({ item, score: scoreItem(query, item) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
  const pageSize = Number(pages.dataset.pageSize);
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));

  pages.replaceChildren(...Array.from({ length: pageCount }, (_, i) => {
    const page = document.createElement('div');
    page.className = 'Page';
    page.append(...matches.slice(i * pageSize, (i + 1) * pageSize));
    return page;
  }));
  dotRow.replaceChildren(...Array.from({ length: pageCount }, (_, i) => {
    const dot = document.createElement('button');
    dot.className = 'PageDot';
    dot.ariaLabel = 'Page ' + (i + 1);
    dot.addEventListener('click', () => goTo(i));
    return dot;
  }));
  pages.scrollLeft = 0;
  setCurrent(0);
}

function setCurrent(page) {
  current = page;
  [...dotRow.children].forEach((dot, i) => dot.setAttribute('aria-current', i === page ? 'page' : 'false'));
}

function showSortDirection() {
  sortButton.textContent = direction === 1 ? 'A–Z' : 'Z–A';
  sortButton.title = direction === 1 ? 'Sorted A to Z. Click for Z to A.' : 'Sorted Z to A. Click for A to Z.';
}

function goTo(page) {
  setCurrent(Math.max(0, Math.min(page, dotRow.children.length - 1)));
  pages.scrollTo({ left: current * pages.clientWidth, behavior: 'smooth' });
}

search.addEventListener('input', showMatchingItems);
sortButton.addEventListener('click', () => {
  direction = -direction;
  showSortDirection();
  showMatchingItems();
});
pages.addEventListener('scrollend', () => setCurrent(Math.round(pages.scrollLeft / pages.clientWidth)));
window.addEventListener('keydown', e => {
  if (e.target === search && search.value) {
    return; // The arrow keys move the text cursor instead
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    goTo(current + (e.key === 'ArrowRight' ? 1 : -1));
  }
});

document.addEventListener('click', e => {
  const item = e.target.closest('.ItemGroup');
  if (item) {
    vscode.postMessage({ open: item.dataset.id });
  }
});

const tray = document.getElementById('TrayLayoutParent');
let dragged; // The item being dragged, from the grid or the tray

function saveTray() {
  vscode.postMessage({ tray: [...tray.children].map(item => item.dataset.id) });
}

document.addEventListener('dragstart', e => {
  dragged = e.target.closest?.('.ItemGroup');
  e.dataTransfer.effectAllowed = 'move';
});
document.addEventListener('dragend', () => {
  dragged = undefined;
  tray.classList.remove('DropTarget');
});
document.addEventListener('dragover', e => {
  const overTray = tray.contains(e.target);
  tray.classList.toggle('DropTarget', Boolean(dragged) && overTray);
  if (dragged && (overTray || tray.contains(dragged))) {
    e.preventDefault(); // Allows dropping here
  }
});
document.addEventListener('drop', e => {
  if (!dragged) {
    return;
  }
  e.preventDefault();
  if (!tray.contains(e.target)) {
    dragged.remove(); // Only tray items can be dropped outside the tray
    saveTray();
    return;
  }

  const target = e.target.closest('.ItemGroup');
  const existing = [...tray.children].find(item => item.dataset.id === dragged.dataset.id);
  if (target && target === existing) {
    return;
  }
  const item = existing ?? dragged.cloneNode(true);
  if (!existing && tray.children.length >= Number(tray.dataset.limit)) {
    target?.replaceWith(item); // Full: swap with the item dropped on
  } else if (target) {
    const { left, width } = target.getBoundingClientRect();
    target[e.clientX < left + width / 2 ? 'before' : 'after'](item);
  } else {
    tray.append(item);
  }
  saveTray();
});

showSortDirection();
showMatchingItems();

// References:
// https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator
