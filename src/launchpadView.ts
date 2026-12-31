/*
 * Builds the launchpad page: a search box, a sort button, a grid of items, and a tray of the user's favourites.
 * Used by: src/extension.ts.
 * Depends on: media/launchpad.css, media/fuzzy.js, media/launchpad.js.
 */

const COLUMNS = 7;
const ROWS = 5;
const TRAY_ITEM_LIMIT = 12;

export interface LaunchpadItem {
	/** The extension's id, sent back when the item is clicked or put in the tray. */
	id: string;
	/** Text under the picture. */
	label: string;
	/** The picture's address in the webview; without one, the label's first letter is shown. */
	imageUri: string | undefined;
}

/**
 * Makes text safe to put in HTML, as extension names can contain any character.
 * Used by: renderItem.
 *
 * @param text - The plain text.
 * @returns The text with HTML's special characters escaped.
 */
function escapeHtml(text: string): string {
	return text.replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`);
}

/**
 * One item: a picture with a label under it.
 * Used by: renderLaunchpad.
 *
 * @param item - The item's label and picture.
 * @returns The item's HTML.
 */
function renderItem({ id, label, imageUri }: LaunchpadItem): string {
	const text = escapeHtml(label);
	const image = imageUri
		? `<img src="${escapeHtml(imageUri)}" alt="" draggable="false">`
		: `<div class="ItemLetter" aria-hidden="true">${escapeHtml([...label][0]?.toUpperCase() ?? '')}</div>`;

	return `<button class="ItemGroup" draggable="true" data-id="${escapeHtml(id)}" title="${text}">
  <div class="ItemImage">${image}</div>
  <div class="ItemText">${text}</div>
</button>`;
}

/**
 * The whole page.
 * Used by: src/extension.ts (openLaunchpad).
 *
 * @param items - What to show in the grid; media/launchpad.js splits them into pages.
 * @param trayItems - What to show in the tray.
 * @param styleUri - The address of media/launchpad.css in the webview.
 * @param scriptUris - The addresses of the page's scripts in the webview, in loading order.
 * @param cspSource - Where the webview may load files from.
 * @returns The page's HTML.
 */
export function renderLaunchpad(
	items: LaunchpadItem[],
	trayItems: LaunchpadItem[],
	styleUri: string,
	scriptUris: string[],
	cspSource: string
): string {
	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${cspSource}; style-src ${cspSource} 'unsafe-inline'; script-src ${cspSource};">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Launchpad</title>
  <style>:root { --columns: ${COLUMNS}; --rows: ${ROWS}; }</style>
  <link rel="stylesheet" href="${escapeHtml(styleUri)}">
</head>
<body>
<div id="Toolbar">
<input id="Search" type="search" placeholder="Search" aria-label="Search extensions">
<button id="Sort"></button>
</div>
<div id="Pages" data-page-size="${COLUMNS * ROWS}">
${items.map(renderItem).join('\n')}
</div>
<div id="PageDots"></div>
<div id="TrayLayoutParent" data-limit="${TRAY_ITEM_LIMIT}">${trayItems.map(renderItem).join('')}</div>
${scriptUris.map(uri => `<script src="${escapeHtml(uri)}"></script>`).join('\n')}
</body>
</html>`;
}

// References:
// https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
// https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap
