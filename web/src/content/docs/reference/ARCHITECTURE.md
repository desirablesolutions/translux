---
title: ARCHITECTURE
---

# Architecture

TRANSLUX relies on a simple Finite State Machine (FSM) mapped to user interactions and styled purely using advanced CSS techniques. 

## System State Machine
The core interaction flow modeled by our FSM.

```mermaid
stateDiagram-v2
    [*] --> IDLE
    IDLE --> OBSERVED : APPROACH
    OBSERVED --> IDLE : LEAVE
    
    IDLE --> ENGAGED : ENTER
    OBSERVED --> ENGAGED : ENTER
    ENGAGED --> OBSERVED : EXIT
    
    ENGAGED --> INTERACTING : PRESS
    INTERACTING --> ENGAGED : RELEASE
    INTERACTING --> OBSERVED : EXIT
    
    IDLE --> HALTED : TERMINATE
    OBSERVED --> HALTED : TERMINATE
    ENGAGED --> HALTED : TERMINATE
    INTERACTING --> HALTED : TERMINATE
    
    HALTED --> IDLE : RESUME
```

## Layers
1. **Spec Blueprint**: IEEE-830 specification dictating all interfaces.
2. **Core FSM (TypeScript)**: The universal truth of state transitions.
3. **Adapters**: Framework-specific bindings (React, Vue, Solid).
4. **Styles (Sass/CSS)**: The Glassmorphic Pink mode implementation that styles the outputs.
