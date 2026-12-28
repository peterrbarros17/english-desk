# AGENTS.md

Instructions for AI coding agents working on EnglishDesk.

## Project purpose and architecture

EnglishDesk is a free, local-first desktop assistant that helps users practice and improve their English writing and speaking during their workday. The MVP centers on a text-correction loop: capture English text, review a correction with Portuguese explanations and a natural alternative, and learn from mistakes.

The architecture is desktop-first and local-first:

- **Frontend (React + TypeScript, `src/`)**: renders the UI inside the Tauri webview and coordinates the workflow. Presentation logic lives here; model/prompt/provider logic must stay outside UI components.
- **Native shell (Tauri 2 + Rust, `src-tauri/`)**: creates the desktop window and handles OS integration through Tauri commands/plugins. Keep Rust code minimal until a real OS integration need exists (clipboard, shortcuts, audio, SQLite).
- **Provider boundary**: the frontend talks to an abstract `AIProvider`/`CorrectionProvider` interface, never directly to a concrete AI service. The local Ollama adapter is the default; no remote provider is required or called by default.

## Technology stack

- Tauri 2 (Rust) — desktop shell
- React 19 + TypeScript — UI
- Vite — dev server and frontend bundler
- npm — package manager (lockfile: `package-lock.json`)
- ESLint + Prettier — linting and formatting
- Vitest + React Testing Library + user-event + jsdom — tests
- Plain CSS (`src/App.css`) — styling; no CSS framework is configured

Do not replace technologies or add dependencies without a clear reason.

## Code organization and naming conventions

```text
src/
  domain/        # Types, contracts and pure validation (no React, no I/O)
  services/      # Provider implementations and adapters
  components/    # Reusable UI components (as the UI grows)
  test/          # Test setup (jest-dom)
  App.tsx        # Main screen
  main.tsx       # React entry point
src-tauri/
  src/lib.rs     # Tauri app bootstrap (run())
  src/main.rs    # Desktop entry point
  capabilities/  # Tauri permission capabilities
  tauri.conf.json
```

- Files: `camelCase.ts(x)` for modules, `*.test.ts(x)` co-located with the code under test.
- Types/interfaces: `PascalCase`. Functions and variables: `camelCase`. Constants: `UPPER_SNAKE_CASE`.
- Keep domain contracts (`src/domain/`) free of React and provider-specific code.
- Rust: standard `snake_case`, `cargo fmt` formatting.

## TypeScript and React best practices

- Keep `strict`, `noUnusedLocals`, and `noUnusedParameters` enabled; do not weaken `tsconfig.json`.
- Prefer explicit types for public contracts and `unknown` + validation at external boundaries (provider/model output).
- Use function components and hooks; keep hooks inside components.
- Keep effectful logic (providers, prompts, validation) out of components; components call a contract and render the result.
- Use accessible markup: labels tied to inputs (`htmlFor`/`id`), native buttons, `role="alert"` for errors.

## Rust and Tauri best practices

- Keep `src-tauri/` minimal; add a `#[tauri::command]` only when a real OS capability is needed and register it in `invoke_handler`.
- Grant the minimum capability permissions in `src-tauri/capabilities/default.json`.
- Run `cargo fmt --check` and `cargo clippy --all-targets` from `src-tauri/`.

## Security and privacy requirements

- Local-first: no paid API required for the MVP; no remote provider called by default.
- Never commit API keys, tokens, credentials, or personal data.
- No keystroke monitoring. Clipboard access must be explicit and user-triggered.
- Validate untrusted model/provider output before rendering it in the UI.
- Keep Tauri CSP and capabilities as restrictive as practical.

## Testing requirements

- Run `npm test`, `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`, and (from `src-tauri/`) `cargo test`, `cargo fmt --check`, `cargo clippy --all-targets`.
- Test important behavior: UI states (empty, loading, success, error), contract validation (valid/malformed payloads), accessibility (labels, keyboard/focus), and Rust backend logic when applicable.
- Do not create meaningless tests just to raise coverage.
- **Never claim tests passed without executing them.** Report the exact commands and results.

## Engineering guidance

- Avoid unnecessary abstractions and overengineering; prefer small, focused changes that match existing patterns.
- Do not introduce a dependency without justification and without updating `package.json`/`package-lock.json` via the package manager.
- Preserve existing working configurations.

## Conventional Commits

Use Conventional Commits for commit messages:

- `feat:` new functionality
- `fix:` bug fixes
- `docs:` documentation
- `test:` tests
- `refactor:` code restructuring
- `style:` formatting changes
- `chore:` maintenance and configuration
- `build:` build system changes
- `ci:` CI/CD changes

Examples:

- `feat: add English correction interface`
- `fix: handle empty correction input`
- `test: add correction service tests`
- `ci: add GitHub Actions workflow`

**Do not create commits automatically.** After completing a task, suggest an appropriate commit message for the user to review and apply.
