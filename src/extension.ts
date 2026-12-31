/*
 * The extension's entry point: the activity bar icon and the command that open the launchpad.
 * Used by: VS Code (package.json "main"), src/test/extension.test.ts.
 * Depends on: src/launchpadView.ts, images.jpg.
 */

import * as vscode from 'vscode';
import { renderLaunchpad } from './launchpadView';

let panel: vscode.WebviewPanel | undefined;

/**
 * Set up the sidebar view and the "Open Launchpad" command.
 * Used by: VS Code, when the view or command is first used.
 *
 * @param context - Holds the extension's folder and what to dispose of.
 */
export function activate(context: vscode.ExtensionContext) {
	// The sidebar view stays empty (package.json gives it an "Open Launchpad" button);
	// showing it via the activity bar icon opens the launchpad in the editor area.
	const sidebar = vscode.window.createTreeView('launchpad.sidebar', {
		treeDataProvider: { getChildren: () => [], getTreeItem: (item: vscode.TreeItem) => item }
	});
	const openWhenVisible = (visible: boolean) => {
		if (visible) {
			openLaunchpad(context.extensionUri);
		}
	};
	openWhenVisible(sidebar.visible);

	context.subscriptions.push(
		sidebar,
		sidebar.onDidChangeVisibility(e => openWhenVisible(e.visible)),
		vscode.commands.registerCommand('launchpad.open', () => openLaunchpad(context.extensionUri))
	);
}

/** Nothing to clean up: VS Code disposes of the subscriptions. Used by: VS Code. */
export function deactivate() {}

/**
 * Opens the launchpad in the editor area, or focuses it if it is already open.
 * Used by: activate.
 *
 * @param extensionUri - The extension's folder.
 */
function openLaunchpad(extensionUri: vscode.Uri) {
	if (panel) {
		panel.reveal();
		return;
	}

	panel = vscode.window.createWebviewPanel(
		'launchpad',
		'Launchpad',
		vscode.ViewColumn.Active,
		{ localResourceRoots: [extensionUri] }
	);
	panel.onDidDispose(() => { panel = undefined; });

	const imageUri = panel.webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, 'images.jpg'));
	panel.webview.html = renderLaunchpad(imageUri.toString(), panel.webview.cspSource);
}

// References:
// https://code.visualstudio.com/api/extension-guides/webview
