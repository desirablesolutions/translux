# TRANSLUX 36-Point Improvement Matrix
**Phase 4 Strategy Document**

To make this system entirely air-tight, the following 36 targeted improvements must be implemented across the three core operational planes of the TRANSLUX project. 

---

## I. SRS Architecture & Specification (12 Points)

The IEEE 830 document requires tightening to prevent scope creep and guarantee enterprise audit survivability.

1. **Formalize Hardware Constraints**: Update `7-REQUIREMENTS.toml` to specify absolute minimum WebGL texture sizes for the SVG `feDisplacementMap` to prevent crashes on low-end Android devices.
2. **Specify Cache Behaviors**: Add non-functional requirements detailing `localStorage` exact byte-limits for the solidarity tag counter to guarantee no storage quota violations.
3. **Lock Dependency Versions**: Explicitly outline in `3-INTRODUCTION.toml` that `fp-ts` and Astro must be pinned to exact semantic versions (no `^` or `~`) to prevent supply chain attacks.
4. **Define Fallback UI Constraints**: Mandate visual specifications for browsers that disable JS or CSS filters (e.g., Tor Browser users). The fallback must remain perfectly readable.
5. **Data Privacy Clauses**: Explicitly state that the solidarity tracker guarantees zero PII (Personally Identifiable Information) collection, aligning with GDPR/CCPA.
6. **API Rate Limit Specs**: Add strict request/second API limits to the WebGL shader recompilation thresholds.
7. **Accessibility (a11y) Mandates**: Add FR-9 requiring `prefers-reduced-motion` compliance. The glass blur transitions must instantly snap, not animate, for users with vestibular disorders.
8. **Threat Modeling**: Specify XSS defense requirements for the `countSolidarityTags` local storage parsing logic in the security section.
9. **Event Delegation Limits**: Specify the exact maximum number of elements the `EffectManager` is permitted to track bounding boxes for before throwing a developer warning.
10. **Typst Template Modularity**: Abstract the `12-RUBRIC.toml` parsing into a standalone Typst module so it can be versioned separately from the core SRS template.
11. **Traceability ID Standardization**: Transition FR trace units from arbitrary strings to exact Git commit hashes or semantic version tags.
12. **License Conflict Resolution**: Specify in the Business Rules how the AGPL-3.0 applies downstream to NPM dependencies pulling in TRANSLUX.

---

## II. Core Typescript Logic (12 Points)

The core logic must be fortified against runtime failure and bundle bloat.

1. **fp-ts Tree-Shaking**: Remove the vendored `libs/functions/` directory entirely. Switch to `import { map, chain } from 'fp-ts/Option'` via standard `package.json` to leverage Rollup's tree-shaking and cut bundle size by ~80%.
2. **Idempotency in DOM Injection**: Ensure `injectSolidarityTags` uses strict DOM token lists to prevent infinite injection loops if a framework unmounts/remounts rapidly (e.g., React Strict Mode).
3. **FSM Deadlock Prevention**: Add a `setTimeout` fail-safe in `machine.ts` that forces the state back to `IDLE` if it gets locked in `INTERACTING` due to a dropped `mouseup` event.
4. **CSS Custom Property Namespacing**: Refactor all `--tl-` variables deeply to prevent collisions with massive design systems like Tailwind or MUI.
5. **Debounce Resize Observers**: `EffectManager` must debounce `window.resize` events recalculating glass bounding boxes to prevent frame-rate drops dragging windows.
6. **Type Narrowing**: Fix the underlying `Record<string, string>` type errors in `defaults.ts` by using strict TS discriminated unions.
7. **SVG Filter Deduplication**: Core currently injects `feDisplacementMap` per active component. Optimize by injecting a single `<svg>` `<defs>` block at the `<body>` root and referencing it via `url(#tl-glass-1)`.
8. **Sanitize `localStorage` Reads**: Wrap the `JSON.parse` in `solidarity.ts` in a `try/catch` and `fp-ts/Either` block. If the local storage is corrupted, gracefully reset it instead of throwing an uncaught exception.
9. **Mutation Observer Disconnects**: Ensure the framework adapters (React, Solid) properly call `.disconnect()` on `translux.remove()` to prevent massive memory leaks in SPAs.
10. **Shadow DOM Support**: Detect if the target element is within a Shadow Root (e.g., Custom Element) and inject the CSS properties into the localized document fragment, not the global head.
11. **Prefers-Reduced-Transparency**: Read `window.matchMedia('(prefers-reduced-transparency: reduce)')` and fallback to a solid, flat background color if detected.
12. **Web Worker Offloading**: Move the heavy chromatic aberration math generation into a dedicated Web Worker to keep the main thread locked at 60FPS.

---

## III. Web & Solidarity Network (12 Points)

The web endpoints act as the political arm of the framework and must be resilient.

1. **CSRF Protection on Pings**: If the solidarity banner pings a tracker, append an ephemeral CSRF token to prevent spoofing.
2. **Starlight SEO Hardening**: Ensure the injected `application/ld+json` schema correctly tags the site as a `SoftwareApplication` while maintaining the `ViewAction` solidarity nodes. 
3. **Townhall Data Abstraction**: Rewrite `LgbtqTownhall.astro` to pull data at *build time* via `getStaticPaths` rather than client-side API calls. This makes the data immutable and un-DDoSable until the next redeploy.
4. **Webring Ring-Buffer**: Instead of manually cross-linking sites, build an API route `translux.dev/api/next-solidarity-node` that redirects users dynamically to other network participants.
5. **Progressive Web App (PWA)**: Upgrade the Townhall sub-app with full offline Service Worker caching so users can view legislative scorecards without an internet connection (critical for protests).
6. **Decentralized Fallback**: If `translegislation.com` goes down, the solidarity banner should gracefully fallback to the ACLU endpoint.
7. **Opt-Out Flags**: Provide an explicit JS variable `window.TRANSLUX_NO_BANNER` allowing developers to use the CSS without rendering the banner (respecting developer agency).
8. **Aria-Announcer**: Add a visually hidden `div[aria-live="polite"]` that reads the specific legislative data changes out loud to screen readers when utilizing the Townhall components.
9. **Bundle Analysis via Partytown**: Move all third-party tracking or heavy JS (like the map logic) to a background thread using Starlight's Partytown integration to ensure a 100/100 Lighthouse score.
10. **Astro Islands Architecture**: Ensure components like `pride-header.ts` are initialized with `client:idle` or `client:visible` to prevent blocking the main render tree on slow mobile connections.
11. **E2E Playwright Sweep**: Implement a mandatory Github Action that boots the Astro site and visually compares screenshots of the Glass mode to track regressions.
12. **Content Integrity (SRI)**: If developers load TRANSLUX via CDN, generate and enforce Subresource Integrity (SRI) hashes so a compromised CDN cannot deliver malicious code to network participants.
