<div align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Transgender_Pride_flag.svg" alt="Trans Pride Flag" width="120" />
  <h1>✨ TRANSLUX ✨</h1>
  <p><strong>A framework and style-system implementing the Apple Glass UI spec, prioritizing modern glassmorphic aesthetics, translucent layers, and promoting trans/human rights solidarity across the web.</strong></p>

  [![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](LICENSE)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
  [![Human Made](https://img.shields.io/badge/Made%20By-Humans-ff69b4.svg)](SECURITY.md)
</div>

---

## 🏳️‍⚧️ Mission & Solidarity

Translux is more than a UI library; it is a **statement**. By adopting this theme, we provide businesses and site owners an easy way to show solidarity with human rights and trans rights. 

The library includes a `PoliticalMap` component to track municipal and state-level legislation (highlighting areas like Kansas), putting governing officials on blast. A trans flag avatar in the footer is optional but highly encouraged to display visible support.

---

## 🚀 Features

- 🌸 **Glassmorphic Pink Mode**: Out-of-the-box translucent styling utilizing `backdrop-filter`.
- 🎯 **Nested Selectors Logic**: Deep-level outlines removed; only parent containers receive glow/border focus states.
- 🗺️ **Trans Politics Tracker**: A pixelated, interactive US map for tracking political environments.
- ⚙️ **FSM Driven**: Powered by a robust Finite State Machine mapped to the IEEE-830 specification.
- 🧑‍💻 **Human Made**: Zero generative transformations without explicit human oversight and architectural approval.

---

## 📦 Installation

Install the core engine via your preferred package manager:

```bash
npm install translux
# or
bun add translux
# or 
yarn add translux
```

---

## 💻 Usage & Code Examples

This project utilizes a robust FSM (Finite State Machine) to manage reactive UI states (`IDLE`, `OBSERVED`, `ENGAGED`, `INTERACTING`, `HALTED`).

### 1. Core State Machine

```typescript
import { computeNextState, canTransition } from 'translux/core';

// Example state transition
const currentState = 'IDLE';
const signal = 'APPROACH';

if (canTransition(currentState, signal)) {
  const newState = computeNextState(currentState, signal);
  console.log(`Transitioned to: ${newState}`); // Output: "OBSERVED"
}
```

### 2. React Adapter Example

Easily bind the Core FSM to a React component using our adapter wrappers to achieve perfect glassy interactions.

```tsx
import { useTranslux } from 'translux/adapters/react';
import 'translux/styles/pink-mode.css';

export function GlassCard() {
  const { state, handlers } = useTranslux();

  return (
    <div 
      className={`glass-card state-${state.toLowerCase()}`} 
      {...handlers}
    >
      <h3>Interactive Surface</h3>
      <p>Current State: {state}</p>
    </div>
  );
}
```

### 3. Astro Political Map

Drop the solidarity map into any Astro build to participate in the tracker.

```astro
---
import { PoliticalMap } from 'translux/web/components';
---

<main>
  <h2>Human Rights Legislation Map</h2>
  <PoliticalMap highlight="kansans" />
</main>
```

---

## 🏛️ Architecture & Blueprint

TRANSLUX is built upon a formal **IEEE-830 Specification Blueprint**. Code and logic are explicitly verified against the specification folder. 

- Read the **[FSM System Architecture & Mermaid Diagrams ➡️](ARCHITECTURE.md)**
- Review the **[Current Blueprint Spec Sync Scripts ➡️](scripts/sync.bb)**
- Check out our **[Changelog ➡️](CHANGELOG.md)**
- See the **[Roadmap for v1.x ➡️](ROADMAP.md)**

---

## 🤝 Contributing

We rely heavily on human intelligence and reasoning. Before writing any code or tests, please review our contribution guidelines and understand our stance on generative logic.

- **[Read the Contributing Guide](CONTRIBUTING.md)**
- **[Read the Security Policy](SECURITY.md)**

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Adhere to the `.bots/rules` conventions
4. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
5. Push to the Branch (`git push origin feature/AmazingFeature`)
6. Open a Pull Request

---

## 📚 Bibliography & Resources

We owe massive thanks to open specifications and tracking efforts:
- [Apple Glass UI Materials](https://developer.apple.com/design/human-interface-guidelines/foundations/materials/)
- [Mozilla `backdrop-filter` Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter)
- [Trans Legislation Tracker](https://translegislation.com/)

See **[BIBLIOGRAPHY.bib](BIBLIOGRAPHY.bib)** for direct sources.

---

## 📜 License

Distributed under the AGPL-3.0 License. See `LICENSE` for more information.

<div align="center">
  <sub>Built with ❤️ and solidarity by Arepo Desir.</sub>
</div>
