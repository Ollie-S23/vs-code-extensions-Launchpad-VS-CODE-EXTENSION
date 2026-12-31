// Checks that opening the launchpad twice gives one tab. Depends on: src/extension.ts.
import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Launchpad', () => {
	const launchpadTabs = () => vscode.window.tabGroups.all
		.flatMap(group => group.tabs)
		.filter(tab => tab.input instanceof vscode.TabInputWebview && tab.label === 'Launchpad');

	test('opens a single panel in the editor area', async () => {
		await vscode.commands.executeCommand('launchpad.open');
		await vscode.commands.executeCommand('launchpad.open');
		// Tab state reaches the extension host asynchronously.
		for (let i = 0; i < 50 && launchpadTabs().length === 0; i++) {
			await new Promise<void>(resolve => { setTimeout(resolve, 100); });
		}
		assert.strictEqual(launchpadTabs().length, 1);
	});
});
// References: https://code.visualstudio.com/api/working-with-extensions/testing-extension
