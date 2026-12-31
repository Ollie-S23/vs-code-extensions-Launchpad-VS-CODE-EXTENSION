<!-- What Launchpad is and how to use it. Shown on GitHub and in VS Code's extension page.
     Depends on: package.json (commands and scripts) and images/. Layout follows othneildrew/Best-README-Template. -->
<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]](https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION/blob/main/LICENSE)
[![LinkedIn][linkedin-shield]][linkedin-url]

<div align="center">
  <h1>Launchpad for VS Code</h1>

  <p>
    Your installed extensions in one launchpad-style screen: search, sort, and pin favourites to a tray.
    <br />
    <br />
    <a href="#usage">See it in use</a>
    &middot;
    <a href="https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION/issues/new?labels=bug">Report a bug</a>
    &middot;
    <a href="https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION/issues/new?labels=enhancement">Request a feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#about-the-project">About the project</a>
      <ul><li><a href="#built-with">Built with</a></li></ul>
    </li>
    <li><a href="#getting-started">Getting started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
        <li><a href="#updating">Updating</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#project-layout">Project layout</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About the project

![The launchpad: a search box, a sort button, a grid of extensions and a tray. Example data.](images/launchpad.png)

*Example data.*

VS Code lists extensions in a narrow sidebar. Launchpad shows them as a grid of icons in an editor tab, so you can
find one by sight or by typing part of its name, and keep the ones you use most in a tray.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built with

[![TypeScript][typescript-shield]][typescript-url]
[![JavaScript][javascript-shield]][javascript-url]
[![VS Code API][vscode-shield]][vscode-url]
[![esbuild][esbuild-shield]][esbuild-url]

The page itself is plain HTML, CSS and JavaScript, with no framework or runtime library.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting started

### Prerequisites

- VS Code 1.150 or newer
- [Node.js](https://nodejs.org/) with npm
- [Git](https://git-scm.com/)

### Installation

```sh
git clone https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION.git
cd vs-code-extensions-Launchpad-VS-CODE-EXTENSION
npm install
npm run vsix
code --install-extension launchpad-0.0.2.vsix --force
```

Then press `Ctrl+Shift+P` and run **Developer: Reload Window**.

### Updating

```sh
git pull
npm install
npm run vsix
code --install-extension launchpad-0.0.2.vsix --force
```

Use the version number from `package.json` in the file name, then reload the window.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

Click the **Launchpad** icon in the activity bar, or press `Ctrl+Shift+P` and run **Open Launchpad**.

| To | Do this |
|---|---|
| Open an extension's page | Click it |
| Search | Type a name, publisher or ID |
| Switch between A to Z and Z to A | Click **A–Z** |
| Change page | Click a dot, press the left or right arrow, or swipe sideways |
| Add to the tray | Drag an extension onto it |
| Reorder the tray | Drag within it |
| Remove from the tray | Drag it back onto the grid |

Search is forgiving: you can skip letters, type words in any order, or make a small typo.

![Searching for "gthist" finds Git History. Example data.](images/search.png)

- The tray holds up to 12 extensions and is remembered. Dropping onto one in a full tray replaces it.
- Extensions built into VS Code are left out, and disabled ones are not reported to extensions, so they don't appear.
- An extension with no icon shows the first letter of its name.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Project layout

| File | What it does |
|---|---|
| `src/extension.ts` | Opens the launchpad and saves the tray |
| `src/installedExtensions.ts` | Reads each installed extension's name and icon |
| `src/launchpadView.ts` | Builds the page |
| `media/launchpad.js`, `media/launchpad.css` | Pages, sorting, dragging and the look |
| `media/fuzzy.js` | Search matching |
| `src/test/` | Tests, run with `npm test` |

The project was started from the
[VS Code extension generator](https://code.visualstudio.com/api/get-started/your-first-extension). Typo matching in
`media/fuzzy.js` uses the
[Damerau-Levenshtein distance](https://en.wikipedia.org/wiki/Damerau%E2%80%93Levenshtein_distance).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Roadmap

- [x] Grid of installed extensions with pages
- [x] Tray that is remembered
- [x] Fuzzy search
- [x] A to Z and Z to A sorting
- [ ] Sort by date added

See the [changelog](CHANGELOG.md) for what changed in each version, and the
[open issues](https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION/issues) for what is planned or broken.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

Suggestions and fixes are welcome.

1. Fork the project.
2. Create a branch (`git checkout -b feature/my-change`).
3. Run `npm test`, then commit (`git commit -m "Add my change"`).
4. Push the branch (`git push origin feature/my-change`).
5. Open a pull request.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

Distributed under the MIT License. See [LICENSE](LICENSE).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Oliver Scott: [GitHub](https://github.com/Ollie-S23) &middot; [LinkedIn](https://www.linkedin.com/in/oliverscottmelbourne) &middot; oliverscott.business@gmail.com

Project link: <https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

- Background image (`media/fresh-spring-background.jpg`): Primoz Cigler at
  [PublicDomainPictures.net](https://www.publicdomainpictures.net/), CC0 Public Domain
- [Best-README-Template](https://github.com/othneildrew/Best-README-Template), the layout of this README
- [Img Shields](https://shields.io/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- Badge links -->
[contributors-shield]: https://img.shields.io/github/contributors/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION.svg?style=for-the-badge
[contributors-url]: https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION.svg?style=for-the-badge
[forks-url]: https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION/network/members
[stars-shield]: https://img.shields.io/github/stars/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION.svg?style=for-the-badge
[stars-url]: https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION/stargazers
[issues-shield]: https://img.shields.io/github/issues/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION.svg?style=for-the-badge
[issues-url]: https://github.com/Ollie-S23/vs-code-extensions-Launchpad-VS-CODE-EXTENSION/issues
[license-shield]: https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/in/oliverscottmelbourne
[typescript-shield]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[typescript-url]: https://www.typescriptlang.org/
[javascript-shield]: https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
[javascript-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript
[vscode-shield]: https://img.shields.io/badge/VS_Code_API-007ACC?style=for-the-badge
[vscode-url]: https://code.visualstudio.com/api
[esbuild-shield]: https://img.shields.io/badge/esbuild-FFCF00?style=for-the-badge&logo=esbuild&logoColor=black
[esbuild-url]: https://esbuild.github.io/

<!-- References:
https://github.com/othneildrew/Best-README-Template
https://code.visualstudio.com/api/extension-guides/webview
https://shields.io/ -->
