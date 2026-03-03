## 🏛️ Architecture
- 📐 **[FSM System Architecture & Mermaid Diagrams](ARCHITECTURE.md)**
- ⚙️ **[Blueprint Spec Sync Scripts (`sync.clj`)](scripts/sync.bb)**
- 📝 **[Changelog](CHANGELOG.md)**
- 🛣️ **[Roadmap for v1.x](ROADMAP.md)**


#### ENTRYPOINT

```mermaid
graph TD
    P[PRELUDE.ts] --Configures--> A[MACHINE.ts]
    A[MACHINE.ts] --Transforms--> B[STATE.ts]
    A[MACHINE.ts] --Observes--> C[TYPES.ts] 
```


## IEEE-830 Software Requirements Specification