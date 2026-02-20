# Open-Clario (Interview Copilot)

Open-Clario is an Electron desktop overlay assistant designed for interview-style problem solving.  
It combines screenshot analysis, speech transcription, and typed chat with Gemini responses in always-on-top stealth windows.

## Current Scope

The current implementation is focused on **DSA (Data Structures & Algorithms)** mode.

- Available skill in runtime: `dsa`
- Language selection supported for solutions: `C++`, `C`, `Python`, `Java`, `JavaScript`
- Default language: `C++`

---

## Feature Set (In-Depth)

### 1) Multi-window overlay workspace

The app starts multiple coordinated windows:

- **Main command bar** (`index.html`)
  - Compact top overlay with controls for screenshot, mic, skill indicator, language selector, shortcuts popover, and interaction status.
- **Chat window** (`chat.html`)
  - Live transcription stream + typed chat + assistant responses.
- **LLM response window** (`llm-response.html`)
  - Dedicated answer surface with markdown rendering and code-aware split/full layouts.
- **Settings window** (`settings.html`)
  - App preferences and stealth icon chooser.
- **Speech worker window** (`src/windows/speech-worker.html`)
  - Hidden background window running Azure Speech SDK recognition.

Window manager capabilities include:

- Always-on-top enforcement (platform-specific strategies)
- Cross-workspace visibility handling
- Bound-window layout (main + LLM response positioned together)
- Window gap and movement control (via IPC)
- Click-through mode toggling
- Auto-move overlays to active display

---

### 2) Screenshot capture + direct image analysis

- Global screenshot trigger captures the active display using Electron `desktopCapturer`.
- Optional area cropping support exists through IPC (`capture-area`).
- Captured image is sent as inline data to Gemini with the active skill context.
- LLM response is displayed in the dedicated response window and logged into session memory.

Primary flow:

1. `Cmd/Ctrl + Shift + S`
2. Capture service returns PNG buffer
3. LLM service calls Gemini with image + skill prompt
4. Response appears in LLM window (and can be reused in session context)

---

### 3) Typed chat workflow

- User sends typed input from the chat window.
- Message is appended to session memory.
- LLM is called with recent conversation context + active skill prompt.
- Assistant response is rendered as:
  - Markdown text message
  - Separate code snippets for fenced blocks

Chat UI features:

- Enter to send, Shift+Enter for newline
- Thinking indicator
- Code snippet rendering with copy button
- Local chat history persistence in `localStorage`
- Clear chat history button

---

### 4) Live speech transcription + intelligent response

Speech recognition is handled through Azure Speech SDK in a hidden worker window.

- Continuous microphone recognition
- Interim transcription streaming
- Final transcript events broadcast to windows
- Automatic LLM response generation from transcripts
- Recording status events (`started`, `stopped`, errors)

Intelligent speech response behavior:

- Uses a specialized transcription system prompt
- Tries to detect casual/non-relevant speech vs real DSA questions
- Gives short acknowledgments for non-relevant input
- Gives full detailed answers for relevant technical input
- Falls back safely if LLM/network fails

---

### 5) LLM integration and reliability logic

Gemini integration (`@google/generative-ai`) includes:

- Model from config: `gemini-2.5-flash`
- Text and image request paths
- Skill prompt as system instruction
- Conversation history injection
- Programming language fence enforcement for code blocks
- Retry + timeout handling
- Connectivity checks and diagnostics
- Dual request methods:
  - Primary SDK path
  - Alternative raw HTTPS path
- Automatic fallback responses when enabled

Diagnostics available via IPC:

- Gemini connection test
- Network connectivity tests (Google + Gemini endpoint)

---

### 6) Session memory and context management

Session manager tracks structured events with metadata:

- User messages (chat/speech/OCR)
- Model responses
- Skill changes
- System events/errors

Includes:

- Skill prompt initialization into session context
- Recent + important event extraction
- Session summary generation
- Memory maintenance/compression when thresholds are exceeded
- Session clear + re-initialization

---

### 7) Stealth mode capabilities

The app has explicit stealth behavior for overlay usage:

- App/process title disguise (default: Terminal)
- Taskbar hiding (`skipTaskbar`)
- App icon switching:
  - Terminal
  - Activity Monitor
  - System Settings
- Aggressive always-on-top re-assertion
- Content protection attempts (`setContentProtection`)

macOS-specific logic includes extra app-name/dock-refresh behavior.

---

### 8) Screen-sharing protection behavior

Window manager includes screen-sharing mode support:

- Hide/move-offscreen behavior when screen-sharing mode is enabled
- Restore behavior when screen-sharing mode is disabled and windows were previously visible

Notes:

- Automatic periodic detection is intentionally skipped on Linux.
- Non-Linux has detection scaffolding in place, but production behavior should be treated as screen-sharing mode hooks rather than guaranteed fully automatic detection.

---

## Global Shortcuts

| Shortcut | Action |
|---|---|
| `Cmd/Ctrl + Shift + S` | Capture screenshot and run LLM analysis |
| `Cmd/Ctrl + Shift + V` | Toggle visibility of windows |
| `Cmd/Ctrl + Shift + I` | Toggle interaction (click-through mode) |
| `Alt + A` | Toggle interaction (global alternate) |
| `Cmd/Ctrl + Shift + C` | Show/switch to chat window |
| `Alt + R` | Toggle speech recognition |
| `Cmd/Ctrl + Shift + \` | Clear session memory |
| `Cmd/Ctrl + ,` | Open settings window |
| `Cmd/Ctrl + Shift + T` | Force always-on-top on all windows |
| `Cmd/Ctrl + Shift + Alt + T` | Run always-on-top test |
| `Cmd/Ctrl + ↑ / ↓` | Interactive mode: skill navigation (currently only DSA) |
| `Cmd/Ctrl + ↑ / ↓ / ← / →` | Non-interactive mode: move bound windows |

---

## Settings UI

Settings window currently exposes:

- Coding language selector
- Active skill selector (currently DSA only)
- App icon selection for stealth profile
- Azure key/region fields (UI present)
- Gemini key field (UI present)
- Window gap field (UI present)

Important implementation note:

- In current code, only core settings like `codingLanguage`, `activeSkill`, and icon selection are fully wired through main settings persistence flow.
- Runtime credentials are primarily environment-driven (`.env`) and Gemini key can also be set through IPC (`set-gemini-api-key`).

---

## Tech Stack

- Electron
- Node.js
- Gemini API (`@google/generative-ai`)
- Azure Speech SDK (`microsoft-cognitiveservices-speech-sdk`)
- `marked` + `markdown.js` for rendering
- PrismJS for syntax highlighting
- Winston + rotating log files

---

## Project Structure

```text
Open-Clario-main/
├─ main.js
├─ preload.js
├─ prompt-loader.js
├─ index.html
├─ chat.html
├─ llm-response.html
├─ settings.html
├─ prompts/
│  ├─ dsa.md
│  └─ programming.md
├─ src/
│  ├─ core/
│  │  ├─ config.js
│  │  └─ logger.js
│  ├─ managers/
│  │  ├─ window.manager.js
│  │  └─ session.manager.js
│  ├─ services/
│  │  ├─ capture.service.js
│  │  └─ llm.service.js
│  ├─ ui/
│  │  ├─ main-window.js
│  │  ├─ chat-window.js
│  │  ├─ llm-response-window.js
│  │  └─ settings-window.js
│  └─ windows/
│     ├─ speech-worker.html
│     └─ speech-worker.js
└─ assests/icons/
```

---

## Requirements

- Node.js 18+ recommended
- npm
- Gemini API key for LLM features
- Azure Speech credentials for speech features

---

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in project root:

```env
GEMINI_API_KEY=your_gemini_api_key
AZURE_SPEECH_KEY=your_azure_speech_key
AZURE_SPEECH_REGION=your_azure_region
LOG_LEVEL=info
NODE_ENV=development
```

3. Start app:

```bash
npm start
```

Dev mode:

```bash
npm run dev
```

---

## Build Commands

```bash
npm run build         # default electron-builder build
npm run build:mac
npm run build:win
npm run build:linux
npm run build:all
npm run pack
```

---

## Logging

Logs are written under:

```text
~/.interview-copilot/logs
```

With rotating files for:

- application logs
- error logs
- exception/rejection logs

---

## Known Limitations / Current Behavior

- Runtime skill set is effectively **DSA-only**.
- Some settings inputs are present in UI but not fully wired to persistent runtime behavior yet.
- Linux path skips periodic screen-sharing auto-detection by design, and non-Linux detection logic should be validated before relying on it.
- This is an overlay-focused tool: behavior is optimized for always-on-top usage rather than traditional desktop app patterns.
