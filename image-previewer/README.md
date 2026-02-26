# Safe Image Previewer (Electron)

A **read-only desktop image viewer** built with Electron and React.  
Designed for companies that need to preview images safely without the risk of accidental deletion or modification.

> 🔒 **Use case:** Our company had product images on a server (managed by JewelMate). Employees and visitors could preview images in the default previewer, but the delete button allowed accidental removal of images. We needed a safe, gallery-style previewer where images can be viewed, zoomed, and navigated **without any risk of deletion or modification**. This tool solves that problem.

---

## Features

- **Preview only** — View images without any delete, rename, or edit functionality.
- **Local folder support** — Open a folder dialog and preview `.jpg`, `.png`, `.webp` images.
- **Navigation** — Next/Previous buttons or **← / →** keys for fast browsing.
- **Fullscreen mode** — Toggle with **Enter**, exit with **Esc**.
- **Zoom & Pan** — Mouse wheel zoom (25%–400%) and drag to pan.
- **Zoom bar** — Convenient `+ / -` buttons and click percentage to reset zoom to 100%.
- **Image info** — View image name, size, and resolution.
- **Safe & read-only** — Renderer cannot access or modify files; main process serves images via a custom protocol.
- **Keyboard shortcuts** — Efficient workflow for browsing large folders.
- **Windows-friendly** — Build `.exe` with NSIS installer or portable executable.

---

## Project Structure


```
image-previewer/
├── src/
│   ├── main/              # Electron main process
│   │   ├── main.ts        # Window, folder picker, local-image protocol, IPC
│   │   └── preload.ts     # Safe bridge: openFolder, getImageUrl
│   ├── renderer/          # React UI
│   │   ├── index.html
│   │   ├── index.tsx
│   │   ├── App.tsx
│   │   ├── components/    # ImageViewer, Controls, ThumbnailStrip, ZoomBar, ImageInfo
│   │   ├── hooks/
│   │   ├── styles/
│   │   └── types/
├── dist/                  # Build output
├── release/               # Packaged app / installer
├── package.json
├── tsconfig.json
├── tsconfig.main.json
└── vite.config.ts
```



## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

To run separately:

- Terminal 1: `npm run dev:renderer`
- Terminal 2: `npm run dev:main`

## Build and run (production)

```bash
npm run build
npm run start
```



## Package for Windows (.exe)

```bash
npm run dist:win
```

Outputs in `release/`:

- **Image Previewer Setup x.x.x.exe** — NSIS installer
- **Image Previewer x.x.x.exe** — Portable executable

For other platforms: `npm run dist`

Here are some sample images included in this repo:

<img width="1348" height="912" alt="image-previewer_1" src="https://github.com/user-attachments/assets/0ee67791-c713-4bf8-91db-dc49cb04438b" /><img width="1283" height="920" alt="image-previewer_2" src="https://github.com/user-attachments/assets/dd61779c-ce9b-4d70-8fe3-97a09747dc74" />




## Tech stack

- **Electron** — Desktop shell, dialog, custom protocol
- **React 18** + **TypeScript** — UI
- **Vite** — Renderer build and dev server
- **electron-builder** — Windows (and other) packaging

## License

MIT

