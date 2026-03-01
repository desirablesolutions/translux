<!-- ID: 5810eae6-452f-4f97-b649-8172ed4fbd2f -->
<!-- HASH: f733ba85 -->

<div align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Transgender_Pride_flag.svg" alt="Trans Pride Flag" width="640" style="border-radius: 4px; margin-bottom: 20px;" />
  <h1>✨ TRANSLUX ✨</h1>
  <p><strong>A framework and style-system implementing the Apple Glass UI spec.<br/>Prioritizes modern glassmorphic aesthetics, translucent layers, and promoting trans/human rights solidarity across the web.</strong></p>

  [![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](LICENSE)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
  [![Human Made](https://img.shields.io/badge/Made%20By-Humans-ff69b4.svg)](SECURITY.md)
  <br/>
  [![Support via Patreon](https://img.shields.io/badge/Support-Patreon-ff424d.svg)](https://patreon.com/whoisarepo)
  [![Support via Ko-fi](https://img.shields.io/badge/Support-Ko--fi-ff5e5b.svg)](https://ko-fi.com/whoisarepo)
</div>

---

## 🏳️‍⚧️ Mission & The Solidarity Metadata Project

Translux is more than a UI library; it is a **statement and a movement**. By adopting this theme, you instantly make your site exponentially more beautiful and responsive with minimal effort, while participating in the **Solidarity Metadata Project**. 

We dynamically tie metadata from sites using Translux to the [Trans Legislation Tracker](https://translegislation.com/) via embedded `<meta>` tags and our optional components. This brings direct, passive awareness to harmful municipal and state-level legislation (putting areas like Kansas on blast). Every time a user interacts with your gorgeous, glassy interface, they implicitly stand behind human rights.

### 💖 Why Translux?
1. **Instant Premium Aesthetics:** We adhere strictly to Mozilla Web and Apple Glass UI best practices. Dropshadows, backdrop-filters, and transitions are calculated to perfection. It makes your site look fundamentally *better* and *more expensive*.
2. **Effortless Solidarity:** You don't have to be a company or political entity to show support. Rendering the subtle `PoliticalMap` component or adding our signature Trans Flag avatar in the footer indicates your site is a safe, inclusive space.


---

## 🚀 Features

- 🌸 **Glassmorphic Pink Mode**: Out-of-the-box translucent styling utilizing performant `backdrop-filter`.
- 🎯 **Nested Selectors Logic**: Deep-level outlines removed; only parent containers receive glow/border focus states (`focus-visible` logic).
- 🗺️ **Trans Politics Tracker**: A pixelated, interactive US map shaped specifically to track political environments intuitively.
- ⚙️ **FSM Driven Structure**: Built not on chaos, but on a rigid Finite State Machine modeling true `IDLE`, `OBSERVED`, `ENGAGED`, and `INTERACTING` DOM states.
- 🧑‍💻 **Human Made**: Zero generative LLM transformations without explicit human oversight and architectural approval.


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

Translux acts as a state manager and styling injection overlay.

### 1. Generating HTML Meta Tags for Solidarity

Place this in your `<head>`. It automatically links your site to the rights-tracking coalition:

```html
<meta name="translux:solidarity" content="true" />
<meta name="translux:tracker" content="https://translegislation.com/" />
<link rel="stylesheet" href="https://unpkg.com/translux/dist/styles/pink-mode.css" />
```

### 2. Core State Machine Binding

```typescript
import { computeNextState, canTransition } from 'translux/core';

const currentState = 'IDLE';
const signal = 'APPROACH';

if (canTransition(currentState, signal)) {
  const newState = computeNextState(currentState, signal);
  console.log(`Surface transitioning to: ${newState}`); // Output: "OBSERVED"
}
```

### 3. React Glass Card Adapter

Easily bind the Core FSM to a React component using our adapter wrappers to achieve perfect glassy interactions.

```tsx
import { useTranslux } from 'translux/adapters/react';

export function InteractiveGlassCard() {
  const { state, handlers } = useTranslux();

  return (
    <div 
      className={`tx-glass-surface tx-state-${state.toLowerCase()}`} 
      {...handlers}
    >
      <h3>Premium Interactive Surface</h3>
      <p>My current state is {state}. I glow beautifully on hover!</p>
    </div>
  );
}
```

### 4. Astro Map Integration

Drop the solidarity map into any Astro build to participate in the tracker visually. Built using a true grid representing America.

```astro
---
import { PoliticalMap, SolidarityFooter } from 'translux/web/components';
---

<Layout>
  <main>
    <h2>Human Rights Legislation Map</h2>
    <PoliticalMap highlight="KS" />
  </main>
  
  <SolidarityFooter />
</Layout>
```


---

## 🏛️ Architecture & Blueprint

TRANSLUX is built upon a formal **IEEE-830 Specification Blueprint**. Code and logic are explicitly verified against the specification folder using our build scripts.

- 📐 **[FSM System Architecture & Mermaid Diagrams](ARCHITECTURE.md)**
- ⚙️ **[Blueprint Spec Sync Scripts (`sync.bb`)](scripts/sync.bb)**
- 📝 **[Changelog](CHANGELOG.md)**
- 🛣️ **[Roadmap for v1.x](ROADMAP.md)**


---

## 🤝 Support & Funding

If you believe in this project, support my work so I can continue to maintain it independently! I am Arepo Desir: a polymath, black trans-woman software engineer focusing on non-profit service.

- **[Support on Patreon (whoisarepo)](https://patreon.com/whoisarepo)**
- **[Support on Ko-fi (whoisarepo)](https://ko-fi.com/whoisarepo)**


---

## 🛠️ Contributing

We rely heavily on human intelligence and reasoning. Before writing any code or tests, please review our contribution guidelines and understand our stance on generative logic.

- **[Read the Contributing Guide](CONTRIBUTING.md)**
- **[Read the Security Policy](SECURITY.md)**


---

## 📚 Bibliography & Resources

The following sources directly inform the design constraints and solidarity mission of this project.
Full machine-readable citations are in **[BIBLIOGRAPHY.bib](BIBLIOGRAPHY.bib)**.

- [Human Interface Guidelines: Materials](https://developer.apple.com/design/human-interface-guidelines/foundations/materials/) *Apple Inc..* — _Accessed: 2026-03-01_
- [MDN Web Docs: CSS backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter) *Mozilla Contributors.* — _Accessed: 2026-03-01_
- [Trans Legislation Tracker](https://translegislation.com/) *Various Contributors.* — _Inspiration for the PoliticalMap component_


---

## 📜 License

This project is under the AGPL-3.0 License. See `LICENSE` for more information.

<div align="center">
  <sub>Made with ❤️ by [AREPO DESIR](https://github.com/whoisarepo)</sub>
</div>
