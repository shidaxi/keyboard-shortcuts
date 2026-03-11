# Keyboard Shortcuts

A static cheat sheet for macOS keyboard shortcuts — 440+ shortcuts across 8 apps, with multi-language support.

**Live demo**: https://shidaxi.github.io/keyboard-shortcuts/

## Apps Covered

| App | Shortcuts |
|-----|-----------|
| macOS System | 77 |
| VSCode (Default) | 89 |
| VSCode (IntelliJ keymap) | 52 |
| Cursor (Default) | 33 |
| Cursor (IntelliJ keymap) | 26 |
| Terminal (macOS) | 29 |
| Chrome | 38 |
| Vim | 96 |

## Features

- Realistic key cap styling for each shortcut
- Two-column layout to maximize screen space
- Dark / Light theme (auto-detects system preference)
- Real-time search with `Cmd+K`
- 8 languages: English, 简体中文, 繁體中文, Français, Deutsch, 日本語, 한국어, Español
- Brand icons via [Simple Icons](https://simpleicons.org/)
- Responsive design with mobile sidebar

## Tech Stack

- Vanilla JS + Bootstrap 5
- Shortcut data stored in `src/shortcuts.yaml`
- Build step converts YAML to JSON for the page

## Usage

```bash
# Install dependencies
make install

# Build (YAML → JSON + copy HTML to dist/)
make build

# Build and open in browser
make dev

# Clean build artifacts
make clean
```

## Adding / Editing Shortcuts

Edit `src/shortcuts.yaml` and rebuild:

```yaml
- keys: ["Cmd", "Shift", "P"]
  description:
    en: Command Palette
    zh-CN: 命令面板
    # ... other languages
```

Then run `make build`.

## Deployment

GitHub Actions automatically builds and deploys to GitHub Pages on:
- Tag push (`v*`)
- Manual trigger (`workflow_dispatch`)

## License

MIT
