<div align="center">
  <img src="assets/icon.png" alt="Porcelain Theme icon" width="112" height="112" />
  <h1>Porcelain Theme</h1>
  <p><strong>A cool, porcelain-inspired colour theme for Visual Studio Code and VSCodium.</strong></p>
  <p>Jingdezhen blue-and-white porcelain, celadon glaze and the floral colours of fencai — translated into a focused coding palette.</p>
  <p>
    <img alt="Visual Studio Code" src="https://img.shields.io/badge/VS_Code-1.85%2B-315F96?logo=visualstudiocode&logoColor=white" />
    <img alt="VSCodium" src="https://img.shields.io/badge/VSCodium-supported-6D9C91" />
    <img alt="Themes" src="https://img.shields.io/badge/variants-2-7553A5" />
    <img alt="License" src="https://img.shields.io/badge/license-MIT-D99A87" />
  </p>
  <p><a href="README.ru.md">Русская версия</a></p>
</div>

![Porcelain Theme light and dark preview](assets/preview.svg)

## The idea

Porcelain takes its cues from traditional Jingdezhen ceramics: a clear white body, cobalt-blue brushwork, cool celadon, and small accents of fencai enamel. The result is deliberately light on visual noise, but not monochrome.

The syntax palette is organised by **meaning**, not by language-specific decoration. Functions, methods, types, properties, parameters, constants and control-flow keywords each have their own colour family. This makes different structures easier to scan while keeping the overall palette coherent.

## Themes

| Theme | Description |
| --- | --- |
| **Porcelain** | A cool, near-white surface inspired by glazed porcelain, with deep cobalt and a restrained range of enamel colours. |
| **Porcelain Dark** | A deep blue-ink surface with softer, luminous versions of the same syntax colours. |

Both variants share the same semantic roles. Only the surface treatment and colour values change.

## Colour language

The palette uses a small set of recurring families. The exact shades are tuned separately for light and dark backgrounds.

| Code role | Colour family | Used for |
| --- | --- | --- |
| Keywords | Imperial cobalt | Language keywords and declarations |
| Control flow | Peony | Branching and flow-control keywords |
| Functions | Lagoon | Function declarations and calls |
| Methods | Jade | Methods and callable members |
| Strings | Celadon | String literals |
| Classes | Fencai terracotta | Classes and constructors |
| Interfaces | Celadon green | Interfaces and contracts |
| Structs | Porcelain blue | Structs and record-like types |
| Enums | Wisteria | Enumerations and enum members |
| Types and generics | Wisteria | Type names, aliases and generic parameters |
| Parameters | Plum | Function and method parameters |
| Properties | Jade | Object and member properties |
| Numbers | Saffron | Numeric literals |
| Constants | Cinnabar | Constants and immutable values |
| Decorators | Peony | Decorators and annotations |
| Namespaces | Iris | Modules and namespaces |

The colours are intentionally distinct, but they are not intended to turn every token into a highlight. Comments, punctuation and ordinary variables remain quieter so the structure of the code stays in the foreground.

## Language support

Porcelain includes TextMate scopes and semantic-token colours for common constructs in:

- C and C++
- JavaScript and TypeScript
- Python
- Go
- Rust
- JSON and YAML
- HTML and CSS
- SQL
- Markdown, shell scripts, diffs and other common grammars

TextMate scopes provide the baseline. Semantic colours are used when the language extension or language server supplies semantic tokens, so the exact result can vary by language tooling.

## Installation

### From an extension registry

Search for **Porcelain Theme** in the Extensions view (`Ctrl+Shift+X`) and install it. Then open **Preferences: Color Theme** and choose **Porcelain** or **Porcelain Dark**.

The extension is prepared for distribution on [Open VSX](https://open-vsx.org/) and the [Visual Studio Marketplace](https://marketplace.visualstudio.com/). Registry listings become available once a release has been published there.

### From a VSIX file

Download the `.vsix` asset from a project release, then install it from a terminal:

```sh
code --install-extension porcelain-theme-0.3.0.vsix
```

For VSCodium, use `codium` instead of `code`:

```sh
codium --install-extension porcelain-theme-0.3.0.vsix
```

You can also use **Extensions: Install from VSIX...** from the Command Palette.

## Suggested editor settings

These settings are optional. Porcelain does not bundle or require a font.

```jsonc
{
  "editor.fontFamily": "'JetBrainsMono Nerd Font Mono', 'Cascadia Code', monospace",
  "editor.fontSize": 14,
  "editor.lineHeight": 1.6,
  "editor.fontLigatures": true,
  "editor.minimap.enabled": false,
  "workbench.tree.indent": 16
}
```

Use any font you prefer; the theme only controls colours.

## Development

1. Clone the repository.
2. Open the folder in VS Code or VSCodium.
3. Run `npm run validate` to check the theme files and manifest.
4. Press `F5` to launch an Extension Development Host and try both variants.

To build a VSIX locally, install the VS Code Extension Manager and run `vsce package`:

```sh
npm install --global @vscode/vsce
vsce package
```

The project has no runtime code or extension dependencies. The validation script uses Node.js built-ins only.

## Transparency and window effects

Porcelain is a colour theme, not a window compositor. It sets editor and workbench colours, but it does not enable Windows Acrylic, Mica or background blur. Those effects must be provided separately by the operating system or a compatible editor extension, and their behaviour can change between editor releases.

## Contributing

Bug reports, language-scope improvements and carefully considered palette refinements are welcome. Before opening a pull request, run `npm run validate` and include screenshots for visible changes when possible. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © Alvillynl
