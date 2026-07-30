# Implementation handoff

- Read `DESIGN.md`, `design-contract.md`, then the existing `index.html`.
- Keep the embedded React/Three.js application intact; load `voyage-enhancements.css` and `voyage-enhancements.js` as a progressive enhancement layer.
- Use native wheel/touch input to click the existing previous/next scene controls. Do not replace browser scrolling inside `.content-panel`.
- Keep the mint/gold world, but use the brighter morning sea-glass overlay. The entry gate copy is fixed: “在人、组织与AI之间，设计新的工作方式。”
- Hide the crude native Three.js runner and use the polished front-facing SVG girl. Preserve run, bounce, blink, ponytail inertia and arrival wave.
- Keep four clickable world places. Each must open a full-screen scene portal with three future content slots and a clear route back.
- Pin project preview cards to the live BUBU/NEXUS hotspot coordinates. Do not add sway, bob or position animation to the cards.
- Company name is fixed to `班布人工智能有限公司 Banbu AI`.
- Copy hierarchy: 理解人 → 进入业务 → 看见行业 → 建设组织 → 把问题做成产品.
- Preserve all resume details and the existing BUBU, NEXUS and GitHub destinations.
- First artifact passes when `index.html` opens offline, the gate enters the world, one wheel gesture advances one 3D scene, the runner performs visibly, project previews appear at station 06, and reduced-motion/mobile layouts remain usable.
