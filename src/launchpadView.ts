/*
 * Builds the launchpad page: a grid of items with a tray below it.
 * Used by: src/extension.ts.
 */

const GRID_ITEM_COUNT = 28;
const TRAY_ITEM_COUNT = 3;

const styles = /* css */ `
html, body {
  margin: 0;
  padding: 0;
  width: 100dvw;
  height: 100dvh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

#ItemsLayoutParent {
  flex: 6; /* 6 rows of height */
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  grid-template-rows: repeat(6, minmax(0, 1fr));
  gap: 8px;
  padding: 20px;
  box-sizing: border-box;
  overflow: hidden;
}

.ItemGroup {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

/* Constrains the image wrapper so it shares vertical space with .ItemText */
.ItemImage {
  flex: 1;
  min-height: 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ItemImage img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain; /* Keeps aspect ratio without overflowing */
  display: block;
}

/* Keeps text centered and prevents it from shrinking or wrapping awkwardly */
.ItemText {
  flex-shrink: 0;
  width: 100%;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Taskbar */
#TrayLayoutParent {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: row; /* Ensures items line up horizontally on the x-axis */
  justify-content: center;
  align-items: stretch;
  gap: 8px;
  background-color: aqua;
  border-radius: 5px;
  padding: 5px;
  box-sizing: border-box;
  overflow: hidden;
}

/* Keeps taskbar items the same width as 1 grid column */
#TrayLayoutParent .ItemGroup {
  flex: 0 1 calc(100% / 7);
}
`;

/**
 * One item: a picture with a label under it.
 * Used by: renderLaunchpad.
 *
 * @param label - Text under the picture.
 * @param imageUri - The picture's address in the webview.
 * @returns The item's HTML.
 */
function renderItem(label: string, imageUri: string): string {
	return `<div class="ItemGroup">
  <div class="ItemImage"><img src="${imageUri}" alt="${label}"></div>
  <div class="ItemText">${label}</div>
</div>`;
}

/**
 * The whole page.
 * Used by: src/extension.ts (openLaunchpad).
 *
 * @param imageUri - The picture used for every item.
 * @param cspSource - Where the webview may load pictures from.
 * @returns The page's HTML.
 */
export function renderLaunchpad(imageUri: string, cspSource: string): string {
	const item = renderItem('Settings', imageUri);

	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${cspSource}; style-src 'unsafe-inline';">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Launchpad</title>
  <style>${styles}</style>
</head>
<body>
<div id="ItemsLayoutParent">
${item.repeat(GRID_ITEM_COUNT)}
</div>
<div id="TrayLayoutParent">
${item.repeat(TRAY_ITEM_COUNT)}
</div>
</body>
</html>`;
}

// References:
// https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
