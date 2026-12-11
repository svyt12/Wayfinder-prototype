# Wayfinder: Privacy-First Urban Navigation & Personal Safety Prototype

**Wayfinder** is an interactive high-fidelity alpha prototype aligned with **UN Sustainable Development Goal 5 (Gender Equality & Empowerment)**. Built for women and night-commuters, Wayfinder combines environmental route weighting, XR/AR spatial navigation, spatial audio cues, a stateless Model Context Protocol (MCP) AI assistant, a verified local safe-haven directory, and mutual-consent anti-stalking location sharing.

---

## Key Features & Architecture

* **Calm Dark-Mode Aesthetic:** High-contrast dark UI designed to preserve night vision, using warm amber/gold for illuminated corridors and safe havens, soft teal for cryptographic privacy indicators, and avoiding panic-inducing red alerts.
* **Simulated OpenGL/WebGL Spatial Rendering & Audio Cues:** Layered 3D sidewalk directional arrows, depth-sorted glowing safety orbs, spatial audio proximity indicators, voice turn-by-turn toggles, and verification chimes.
* **Stateless MCP AI Context Assistant:** Answers queries on live weather, crowd density, and street lighting without storing persistent user location history.
* **Verified Local Organisation Safe-Haven Directory:** Searchable directory and live distance/status cards for verified safe havens (e.g., Taylor's University Campus Security Post, Local Police Beat, 24/7 LRT Transit Hub).
* **Anti-Stalking Inner Circle Sharing:** Requires a mutual digital consent handshake, auto-expires upon arrival, and features a one-tap Kill-Switch.
* **Nielsen’s 10 Usability Heuristics:** Built-in system status banners, persistent 5-tab navigation (`Home`, `AI Chat`, `AR View`, `Inner Circle`, `Privacy`), confirmation modals for error prevention, a 2D low-bandwidth fallback mode, and an accessible Help & Safety Guide.

---

## Complete 15-Screen Storyboard Flow

1. **Splash & Onboarding (Privacy Pledge):** Introduces UN SDG 5 empowerment, zero location tracking, and onboarding entry.
2. **Sign In & Verified User Authentication:** Email/password login paired with a cryptographic session verification badge for community reporting.
3. **Home & Pedestrian Safety Map:** Dark-mode pedestrian map highlighting lit corridors, community safety pins, active Stateless MCP status, and route-weighting filters.
4. **Route Comparison Screen:** Compares the *Wayfinder Safe Route* (well-lit, passes verified safe havens) against the *Fastest Path* (unlit shortcut).
5. **Local Organisation Safe-Haven Directory:** Searchable safe-haven list and map pins with live open status, distance, and *Navigate + Audio Beacon* actions.
6. **Active 2D Turn-by-Turn Navigation:** Low-bandwidth 2D fallback navigation with live hazard recalculation alerts and an *Audio Guidance* waveform toggle.
7. **XR/AR Heads-Up Spatial Navigation View:** Simulated rear-camera night view with OpenGL/WebGL-style 3D sidewalk arrows, glowing safety orbs, spatial audio proximity rings, and an *Exit to 2D* button.
8. **AR Community Pin Inspection & Rating Drawer:** Bottom sheet displaying community safety ratings, freshness scores, descriptions, and Upvote/Downvote moderation controls.
9. **Drop Safety/Hazard Pin & Confirmation Modal:** Categorized pin placement (*Broken Streetlight*, *Isolated Area*, *Well-Lit Guard Post*) protected by a mandatory confirmation modal and audio chime feedback.
10. **AI Route & Urban Context Assistant:** Voice and text chat powered by a Stateless MCP Host providing real-time lighting and crowd context with a one-tap *Preview Route* card.
11. **Agent-Authenticated Hazard Reporting Confirmation:** Displays a *Cryptographic AI Agent Identity Token Signed* verification card before publishing AI-assisted hazard reports.
12. **Inner Circle — Contact Selection & Mutual Consent Handshake:** Trusted contact selector with an explicit *Not Sharing* status banner and mutual consent request flow.
13. **Inner Circle — Active Live Sharing & Kill-Switch:** Displays an arrival auto-expiration countdown, live mutual consent status, and an immediate *STOP SHARING (Kill-Switch)* button.
14. **Privacy, Data Sovereignty & API Controls:** Granular toggles for RAM-Only Anonymous Mode, GPS Coordinate Obfuscation, Spatial Audio Cues, 2D Low-Bandwidth Mode, and *Wipe All Session Data*.
15. **Help, Heuristic Guide & Emergency Resources:** Accessible documentation covering AR symbols, community moderation rules, audio cues, and quick-dial campus/emergency contacts.

---

## Running the Project Locally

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
