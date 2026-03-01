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
