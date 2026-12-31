/*
 * Builds the launchpad page: pages of items in a grid, with a tray of the user's favourites below.
 * Used by: src/extension.ts.
 * Depends on: media/launchpad.css, media/launchpad.js.
 */

const COLUMNS = 7;
const ROWS = 6;
const ITEMS_PER_PAGE = COLUMNS * ROWS;
const TRAY_ITEM_LIMIT = COLUMNS;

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
 * @param items - What to show in the grid, split into pages.
 * @param trayItems - What to show in the tray.
 * @param styleUri - The address of media/launchpad.css in the webview.
 * @param scriptUri - The address of media/launchpad.js in the webview.
 * @param cspSource - Where the webview may load files from.
 * @returns The page's HTML.
 */
export function renderLaunchpad(
	items: LaunchpadItem[],
	trayItems: LaunchpadItem[],
	styleUri: string,
	scriptUri: string,
	cspSource: string
): string {
	const pages: string[] = [];
	for (let start = 0; start === 0 || start < items.length; start += ITEMS_PER_PAGE) {
		pages.push(`<div class="Page">${items.slice(start, start + ITEMS_PER_PAGE).map(renderItem).join('\n')}</div>`);
	}
	const dots = pages.map((_, i) => `<button class="PageDot" aria-label="Page ${i + 1}"></button>`);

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
<div id="Pages">
${pages.join('\n')}
</div>
<div id="PageControls"${pages.length === 1 ? ' hidden' : ''}>
<button id="PreviousPage" aria-label="Previous page">&#8249;</button>
${dots.join('\n')}
<button id="NextPage" aria-label="Next page">&#8250;</button>
</div>
<div id="TrayLayoutParent" data-limit="${TRAY_ITEM_LIMIT}">${trayItems.map(renderItem).join('')}</div>
<script src="${escapeHtml(scriptUri)}"></script>
</body>
</html>`;
}

// References:
// https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
// https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap
