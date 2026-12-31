/*
 * Gets the name and icon of every installed extension.
 * Used by: src/extension.ts.
 */

import * as vscode from 'vscode';

export interface InstalledExtension {
	/** "publisher.name", e.g. "ms-python.python". */
	id: string;
	/** The human-readable name, e.g. "Python". */
	name: string;
	/** The icon file, or undefined if the extension has none. */
	iconUri: vscode.Uri | undefined;
}

/**
 * The extensions the user has installed, sorted by name.
 * Leaves out the ones built into VS Code. VS Code does not report disabled extensions.
 *
 * To show an icon in a webview, pass iconUri through webview.asWebviewUri and
 * include the extension's folder in the webview's localResourceRoots.
 *
 * @returns Each extension's id, name and icon.
 */
export function getInstalledExtensions(): InstalledExtension[] {
	return vscode.extensions.all
		.filter(extension => !extension.packageJSON.isBuiltin)
		.map(extension => {
			const { displayName, name, icon } = extension.packageJSON;
			return {
				id: extension.id,
				name: displayName || name || extension.id,
				iconUri: icon ? vscode.Uri.joinPath(extension.extensionUri, icon) : undefined
			};
		})
		.sort((a, b) => a.name.localeCompare(b.name));
}

// References:
// https://code.visualstudio.com/api/references/vscode-api#extensions
