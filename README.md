# Wayfinder: Privacy-First Urban Navigation & Safety Companion

**Wayfinder** is a privacy-first, community-driven mobile navigation and personal safety prototype aligned with **UN Sustainable Development Goal 5 (Gender Equality)**. Designed for women, students, and night-commuters, Wayfinder transforms urban navigation from a distance-only metric into an empowering spatial experience—combining environmental route weighting, XR/AR heads-up overlays, a Model Context Protocol (MCP) privacy-preserving AI assistant, and anti-stalking location sharing.

---

## Vision & Mission
* **Vision:** To create an urban environment where personal safety and spatial equity are prioritized over simple efficiency, empowering marginalized pedestrians to navigate public spaces on their own terms.
* **Mission:** To develop a privacy-first, community-driven navigation companion that gives users full sovereignty over their data and personal safety.

---

## Key Features & Functional Scope

1. **Environmental Safety Route Weighting:** Calculates pedestrian routes using customizable metrics—such as streetlamp illumination, foot-traffic density, and proximity to open commercial or transit hubs—contrasted side-by-side against the fastest path.
2. **XR/AR Heads-Up Spatial Navigation:** Overlays 3D directional arrows, warm-amber safety orbs, and verified community pins directly onto the physical street view via the smartphone camera, preserving peripheral awareness after dark.
3. **MCP Stateless AI Assistant:** Uses a Model Context Protocol (MCP) host-client architecture to answer natural language queries (via voice or text) regarding weather, crowd density, and street lighting without exposing user identity.
4. **Local Organisation Safe-Haven Directory:** Maintains a live 2D and XR spatial directory of verified safe havens (e.g., 24/7 campus security posts, police stations, and open transit hubs) with one-tap rerouting.
5. **Anti-Stalking "Inner Circle" Live Sharing:** Enables temporary live location sharing with trusted contacts via an explicit mutual-consent digital handshake, automatic arrival expiration, and an instant "Stop Sharing" kill-switch.
6. **Community Safety Reports & Pin Verification:** Allows verified users to drop geotagged hazard/safety pins with mandatory confirmation modals, spatial/temporal obfuscation, freshness decay scores, and peer moderation.
7. **Agent-Authenticated Hazard Reporting:** Signs AI-assisted environmental reports with a cryptographic AI Agent Identity token bound to a verified user session to prevent automated spam.

---

## Core UI Viewports (6 Screens)
* **Home & Navigation:** Pedestrian lighting map, quick-filter chips, and safe-haven indicators.
* **Route Comparison & Safe-Haven Directory:** Side-by-side breakdown of the *Wayfinder Safe Route* vs. *Fastest Path* plus nearby safe havens.
* **AI Route & Urban Context Assistant:** Conversational voice/text interface connected via a stateless MCP host.
* **AR Safety View:** Nighttime camera HUD displaying anchored 3D safety orbs, directional cues, and community ratings.
* **Inner Circle:** Mutual-consent live tracking controls, arrival timer, and emergency kill-switch.
* **Privacy & Settings:** Granular data controls including RAM-only Anonymous Mode, coordinate obfuscation, and session data purge.

---

## Tech Stack (Prototype & Target Architecture)
* **Prototype UI / Frontend:** React, TypeScript, Tailwind CSS (exported via Figma Make)
* **Target Mobile & XR Stack:** Flutter (Dart), ARCore (Android), ARKit (iOS)
* **Mapping & Context:** OpenStreetMap, Model Context Protocol (MCP), LLM API
* **Security & Privacy:** In-memory volatile session storage (RAM-only), cryptographic agent identity signing, TLS encryption

---

## Getting Started (Running the Prototype Locally)

If you wish to run the exported frontend code locally:

1. Clone the repository:
   ```bash
   git clone https://github.com<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```

---

## Privacy & Ethical Commitment
Wayfinder strictly rejects invasive surveillance and location-data monetization. Active location streams exist solely in volatile memory during authorized *Inner Circle* sessions and are permanently purged upon session expiration or kill-switch activation.
