# 🎬 Media Manager

An [IINA](https://iina.io) plugin for tagging and organizing your media files. Create tags, assign them to videos and images while watching, and manage your library — all without leaving the player.

## ✨ Features

- **Tag management** — create, delete, and assign tags to media files
- **Video overlay** — see and toggle tags directly on the video player
- **Keyboard shortcuts** — configurable hotkeys for quick tag toggling
- **SQLite-backed** — lightweight local database per media directory
- **Metadata extraction** — automatically captures duration, resolution, file size, and more via ffprobe

## 📋 Prerequisites

- macOS with [IINA](https://iina.io) installed
- [Node.js](https://nodejs.org) (for building)
- `sqlite3` (included with macOS)
- `ffprobe` from [FFmpeg](https://ffmpeg.org) — install via `brew install ffmpeg`

## 🚀 Installation

```shell
git clone https://github.com/roboloop/media-manager.git
cd media-manager
npm install
npm run build
```

Then symlink the plugin into IINA's plugin directory:

```shell
ln -s "$(pwd)" ~/Library/Application\ Support/com.colliderli.iina/plugins/media-manager.iinaplugin
```

Restart IINA and enable the plugin in **Settings → Plugins**.

## ⚙️ Configuration

Open IINA plugin preferences to configure:

| Setting | Description                                                                                  |
|---------|----------------------------------------------------------------------------------------------|
| **Media manager path** | Absolute path to `bin/main` in this repo                                                     |
| **Context directories** | Semicolon-separated directories containing your media files (a SQLite DB is created in each) |
| **Key binding prefixes** | Modifier combos for tag hotkeys, [key binding format](https://mpv.io/manual/stable/#key-names) |

## 🛠 Development

```shell
npm run build     # Bundle TypeScript → dist/
npm run watch     # Watch mode with auto-rebuild
```

## 📄 License

[MIT](LICENSE)
