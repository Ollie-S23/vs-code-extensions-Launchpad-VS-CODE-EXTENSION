<!-- What Launchpad does and how to use it. Depends on: package.json (commands and scripts). -->
# Launchpad

Shows your installed extensions in a launchpad-style grid with a tray, in a VS Code editor tab.

## Use

Click the **Launchpad** icon in the activity bar, or press `Ctrl+Shift+P` and run **Open Launchpad**.

- Click an extension to open its page.
- Type in the search box to filter by name, publisher or ID. Skipped letters and small typos are fine.
- Click **A–Z** next to the search box to switch between A to Z and Z to A.
- Change page with the dots, the left and right arrow keys, or a sideways swipe.
- Drag an extension into the tray to keep it there, and back onto the grid to remove it.

## Build and install

```sh
npm install
npm run vsix
code --install-extension launchpad-0.0.2.vsix --force
```

Then run **Developer: Reload Window** in VS Code.

## License

[MIT](LICENSE)

Background image (`media/fresh-spring-background.jpg`): Primoz Cigler @ [PublicDomainPictures.net](https://www.publicdomainpictures.net/), CC0 Public Domain.

<!-- References: https://code.visualstudio.com/api/get-started/your-first-extension -->
