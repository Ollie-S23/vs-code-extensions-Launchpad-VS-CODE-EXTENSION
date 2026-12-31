/*
 * The launchpad page's behaviour. Runs in the webview, not in the extension.
 * Opens clicked items.
 * Moves between pages: arrow buttons, dots, arrow keys, or swiping the grid sideways.
 * Fills the tray: drag an item in to add it, within to reorder, or back to the grid to remove it.
 * Used by: src/launchpadView.ts. Sends messages to: src/extension.ts.
 */

const vscode = acquireVsCodeApi();
const pages = document.getElementById('Pages');
const dots = [...document.querySelectorAll('.PageDot')];
const previous = document.getElementById('PreviousPage');
const next = document.getElementById('NextPage');
let current = 0;

function setCurrent(page) {
  current = page;
  dots.forEach((dot, i) => dot.setAttribute('aria-current', i === page ? 'page' : 'false'));
  previous.disabled = page === 0;
  next.disabled = page === dots.length - 1;
}

function goTo(page) {
  setCurrent(Math.max(0, Math.min(page, dots.length - 1)));
  pages.scrollTo({ left: current * pages.clientWidth, behavior: 'smooth' });
}

previous.addEventListener('click', () => goTo(current - 1));
next.addEventListener('click', () => goTo(current + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
pages.addEventListener('scrollend', () => setCurrent(Math.round(pages.scrollLeft / pages.clientWidth)));
window.addEventListener('keydown', e => {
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

setCurrent(0);

// References:
// https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API
