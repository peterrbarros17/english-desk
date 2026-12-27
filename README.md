# EnglishDesk

EnglishDesk is a free, local-first desktop assistant that helps you practice and improve your English during your daily software work. The MVP focuses on a simple desktop correction workflow: capture text, review a correction, and learn from your mistakes.

## Project status

This repository currently implements **EDK-001 — Initialize Tauri desktop application** (Milestone 1: Foundation).

- Desktop shell: Tauri 2 (Rust)
- Frontend: React + TypeScript + Vite
- Target environment: Ubuntu 26.04 (GNOME/Wayland), local-first, no paid API required

## Prerequisites

### 1) System packages (Ubuntu / Debian)

```bash
sudo apt update
sudo apt install -y \
  libwebkit2gtk-4.1-dev build-essential curl wget file \
  libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

### 2) Rust

```bash
curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh
source "$HOME/.cargo/env"
rustc -V
cargo -V
```

### 3) Node.js (LTS) and npm

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
# restart your terminal, then:
nvm install --lts
node -v
npm -v
```

## Setup

```bash
npm install
```

## Run locally (development)

```bash
npm run tauri dev
```

This starts the Vite dev server and opens the EnglishDesk desktop window.

## Build (production)

```bash
npm run tauri build
```

The production bundle is generated under `src-tauri/target/release/bundle/`.

## Validation commands

```bash
npm run typecheck      # TypeScript type check (tsc --noEmit)
npm run lint           # ESLint
npm run test           # Vitest (unit tests)
npm run format:check   # Prettier check
npm run build          # Frontend production build (tsc + vite build)
```

## Project structure

```text
.
├── src/                    # React + TypeScript frontend (UI)
│   ├── App.tsx             # Main screen
│   ├── App.css             # App styles
│   ├── main.tsx            # React entry point
│   └── test/setup.ts       # Test setup (jest-dom)
├── src-tauri/              # Tauri native shell (Rust)
│   ├── src/lib.rs          # Tauri app bootstrap
│   ├── src/main.rs         # Desktop entry point
│   ├── tauri.conf.json     # Window/app identity and build config
│   └── Cargo.toml          # Rust dependencies
├── index.html              # Web entry HTML
├── package.json            # Scripts and JS dependencies
└── vite.config.ts          # Vite + Vitest configuration
```

## Privacy and security notes

- EnglishDesk is local-first. No paid API is required for the MVP.
- Do not commit API keys, tokens, or personal data.
- The app does not monitor keystrokes. Clipboard access (future ticket) will be explicit and user-triggered.

## License

TBD.
