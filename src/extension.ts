/*
 * The extension's entry point: the activity bar icon and the command that open the launchpad.
 * Used by: VS Code (package.json "main"), src/test/extension.test.ts.
 * Depends on: src/installedExtensions.ts, src/launchpadView.ts.
 */

import * as vscode from 'vscode';
import { getInstalledExtensions } from './installedExtensions';
import { renderLaunchpad } from './launchpadView';

/** Where the ids of the extensions in the tray are stored, in order. */
const TRAY_KEY = 'trayExtensions';

let panel: vscode.WebviewPanel | undefined;

/**
 * Set up the sidebar view and the "Open Launchpad" command.
 * Used by: VS Code, when the view or command is first used.
 *
 * @param context - Holds the saved data and what to dispose of.
 */
export function activate(context: vscode.ExtensionContext) {
	// The sidebar view stays empty (package.json gives it an "Open Launchpad" button);
	// showing it via the activity bar icon opens the launchpad in the editor area.
	const sidebar = vscode.window.createTreeView('launchpad.sidebar', {
		treeDataProvider: { getChildren: () => [], getTreeItem: (item: vscode.TreeItem) => item }
	});
	const openWhenVisible = (visible: boolean) => {
		if (visible) {
			openLaunchpad(context);
		}
	};
	openWhenVisible(sidebar.visible);

	context.subscriptions.push(
		sidebar,
		sidebar.onDidChangeVisibility(e => openWhenVisible(e.visible)),
		vscode.commands.registerCommand('launchpad.open', () => openLaunchpad(context))
	);
}

/** Nothing to clean up: VS Code disposes of the subscriptions. Used by: VS Code. */
export function deactivate() {}

/**
 * Opens the launchpad in the editor area, or focuses it if it is already open.
 * Used by: activate.
 *
 * @param context - Holds the extension's folder, and storage for which extensions are in the tray.
 */
function openLaunchpad({ extensionUri, globalState: storage }: vscode.ExtensionContext) {
	if (panel) {
		panel.reveal();
		return;
	}

	const extensions = getInstalledExtensions();
	const mediaFolder = vscode.Uri.joinPath(extensionUri, 'media');
	// A webview can only load files from localResourceRoots, so add each icon's folder.
	const iconFolders = extensions.flatMap(({ iconUri }) => iconUri ? [vscode.Uri.joinPath(iconUri, '..')] : []);

	const { webview } = panel = vscode.window.createWebviewPanel(
		'launchpad',
		'Launchpad',
		vscode.ViewColumn.Active,
		// Kept alive while hidden, so the page and tray stay as the user left them.
		{ enableScripts: true, retainContextWhenHidden: true, localResourceRoots: [mediaFolder, ...iconFolders] }
	);
	panel.onDidDispose(() => { panel = undefined; });

	const items = extensions.map(({ id, name, iconUri }) => ({
		id,
		label: name,
		imageUri: iconUri && webview.asWebviewUri(iconUri).toString()
	}));
	// Skips any that have since been uninstalled or disabled.
	const trayItems = storage.get<string[]>(TRAY_KEY, [])
		.flatMap(id => items.find(item => item.id === id) ?? []);

	webview.onDidReceiveMessage(async ({ open, tray }: { open?: string; tray?: string[] }) => {
		if (open) {
			await vscode.commands.executeCommand('extension.open', open);
		}
		if (tray) {
			await storage.update(TRAY_KEY, tray);
		}
	});
	const mediaUri = (file: string) => webview.asWebviewUri(vscode.Uri.joinPath(mediaFolder, file)).toString();
	webview.html = renderLaunchpad(
		items,
		trayItems,
		mediaUri('launchpad.css'),
		[mediaUri('fuzzy.js'), mediaUri('launchpad.js')],
		webview.cspSource
	);
}

// References:
// https://code.visualstudio.com/api/extension-guides/webview
// https://code.visualstudio.com/api/extension-capabilities/common-capabilities#data-storage