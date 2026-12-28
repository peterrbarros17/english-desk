# EnglishDesk

EnglishDesk is a free, local-first desktop assistant that helps you practice and improve your English during your daily software work. The MVP centers on a text-correction loop: capture English text, review a correction with Portuguese explanations and a natural alternative, and learn from your mistakes.

## Technology stack

| Layer                | Technology                                          |
| -------------------- | --------------------------------------------------- |
| Desktop shell        | Tauri 2 + Rust                                      |
| Frontend             | React 19 + TypeScript                               |
| Bundler / dev server | Vite                                                |
| Styling              | Plain CSS (`src/App.css`)                           |
| Formatting / linting | Prettier + ESLint                                   |
| Testing              | Vitest + React Testing Library + user-event + jsdom |
| Package manager      | npm (`package-lock.json`)                           |

## Prerequisites

### 1) System packages (Ubuntu / Debian)

Tauri needs WebKitGTK and native build tools on Linux:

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
rustup component add rustfmt clippy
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

## Installation

```bash
npm install
```

## Development commands

```bash
npm run tauri dev    # start Vite dev server and open the EnglishDesk desktop window
npm run dev          # start Vite dev server only (browser preview)
npm run tauri build  # build the production desktop bundle (src-tauri/target/release/bundle/)
```

## Testing and quality commands

```bash
npm run typecheck      # TypeScript type check (tsc --noEmit)
npm run lint           # ESLint
npm run test           # Vitest (unit and component tests)
npm run format:check   # Prettier check
npm run format         # Prettier write
npm run build          # Frontend production build (tsc + vite build)

# Rust / Tauri (from src-tauri/):
cargo test             # Rust unit tests
cargo fmt --check      # Rust formatting
cargo clippy --all-targets  # Rust lints
```

CI runs the frontend and Rust checks on pushes and pull requests to `main` (`.github/workflows/ci.yml`).

## Project structure

```text
.
├── src/                         # React + TypeScript frontend (UI)
│   ├── domain/                  # Types, contracts and pure validation
│   ├── services/                # Provider implementations and adapters
│   ├── test/setup.ts            # Test setup (jest-dom)
│   ├── App.tsx / App.css        # Main screen and styles
│   └── main.tsx                 # React entry point
├── src-tauri/                   # Tauri native shell (Rust)
│   ├── src/lib.rs               # Tauri app bootstrap (run)
│   ├── src/main.rs              # Desktop entry point
│   ├── capabilities/            # Tauri permission capabilities
│   ├── tauri.conf.json          # Window/app identity and build config
│   └── Cargo.toml               # Rust dependencies
├── .github/workflows/ci.yml     # CI checks
├── AGENTS.md                    # Instructions for AI coding agents
├── index.html                   # Web entry HTML
├── package.json                 # Scripts and JS dependencies
└── vite.config.ts               # Vite + Vitest configuration
```

## Privacy and security notes

- EnglishDesk is local-first. No paid API is required for the MVP.
- Do not commit API keys, tokens, or personal data.
- The app does not monitor keystrokes. Clipboard access (future ticket) will be explicit and user-triggered.

## License

TBD.
