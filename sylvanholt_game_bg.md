# SYLVANHOLT: ASYNCHRONOUS MANAGEMENT RPG
## MASTER GAME DESIGN DOCUMENT (GDD)

### 1. CORE PHILOSOPHY & GAMEPLAY LOOP
This is a mobile-first, browser-based "Management RPG." Players do not manually control avatars in real-time combat or exploration. Gameplay focuses on high-level strategy, preparation, and asynchronous resolution.
* The Loop: Configure combat logic -> Select Expedition with randomized tactical hazards -> Server simulates outcomes asynchronously -> Player returns to Camp/Hub to manage loot, craft, trade, and replenish Strain.

### 2. LORE & VISUAL IDENTITY
* World: Aelinra (Planet), Sylvanholt (Continent).
* Tone: Biotechnological Fantasy. Forest-centric, gritty, and cinematic. Magic is replaced by Resonance and Harmonics acting upon living matter and relics.
* Color Palette:
  * Backgrounds: Deep forest greens, soil browns, basalt grays.
  * Harmonic UI (Ardenfire): Warm Amber, Gold.
  * Dissonant UI (Noctimancy): Sickly Violet, deep Purples, static Black.
  * Heir/Legendary UI: Azure / Bright Blue.
* Typography: Runic/carved-wood serif for headers, clean sans-serif for body text and logs.

### 3. FACTIONS & SETTINGS
Players choose their allegiance at character creation, locking them into a specific hub, economy, and chat network.

* THE HARMONIC (The Faithful)
  * Hub: Timberdeep (Bavar river-fortress).
  * Mounts/Pets: Thornrunners (glider-canines), Moss-Pups.

* THE DISSONANT (Noctis's Vanguard)
  * Hub: The Hollow Spire (twisted black-veined stone tower).
  * Mounts/Pets: Deadfangs, Noctimantic Hounds.

### 4. PLAYABLE TRIBES & CRAFTING AFFINITIES
All six tribes are available to both factions. Crafting operates on its own radial matrix, with each tribe receiving native bonuses to specific disciplines.

* Skwirls: Agile tree-dwellers. Affinity: Woodworking & Fletching (Bows, light gear).
* Mycen: Scholars and healers. Affinity: Alchemy & Botanics (Restorative salves, combat consumables).
* Bavar: River-dwelling engineers. Affinity: Armorsmithing & Forging (Heavy weapons, structural plating).
* Shryg: Stealthy burrow-warriors. Affinity: Traps & Toxins (Venoms, combat modifiers).
* Veylin: Mystics of the old trees. Affinity: Relic Attunement (Accessories, rings, pendants).
* Ratkyn: Ambitious and watchful. Affinity: Shadow-Grafting & Scavenging (Specialized tools, hybrid materials).

### 5. CLASSES (HARMONIES VS. DISSONANCES)
Classes determine a player's combat role. Harmonic classes use Ardenfire (Gold), while Dissonant classes use Noctimancy (Violet).

* Healer/Support: Hearthnote (Harmonic) / Gravebound (Dissonant).
* Defender/Tank: Shieldnote (Harmonic) / Riftbound (Dissonant).
* Burst DPS: Blazenote (Harmonic) / Blightbound (Dissonant).
* CC/Environment: Rootnote (Harmonic) / Witherbound (Dissonant).
* Summoner: Wildnote (Harmonic) / Veilbound (Dissonant).

Dissonant characters cast innately through "The Violet Splicing" (Shadow-Grafting), keeping them mechanically symmetrical to Harmonic innate casting.

### 6. PROGRESSION: THE ROOTLINE MATRIX
* Architecture: A radial, star-shaped skill grid. The player starts at the Core Node (Taproot) of their selected class.
* Cross-Training: Four major rootlines branch outward toward the other four disciplines. Players spend Resonance Sparks (skill points) to unlock stat boosts and passive/active skills.
* Attunement Bleed: Reaching the borders of an adjacent discipline unlocks cross-class hybrid skills.
* Crafting Matrix: A separate, secondary grid where players spend resources to unlock advanced item recipes and Resonant Anvil capabilities.

### 7. COMBAT & CONDITIONAL STACKS
Combat is a server-side simulation resolving player-configured logic rules.
* Action Slots (The Chord Limit): Players begin with a limited number of condition slots (e.g., 3 notes). Leveling up expands the mind's capacity to hold larger "Chords" (e.g., 15 slots).
* Logic Unlocks: Early game utilizes simple "If X Then Y". Progression unlocks "AND", "OR", and "ELSE" operators.
* Turn Order: Dictated by the Agility/Initiative stat.
* Resources: Combat relies on Energy/Stamina which regenerates a fixed amount per turn, requiring players to build conditional logic around resource economy.

### 8. EXPEDITIONS & STRAIN MECHANIC
* Tactical Friction: Before an expedition, players receive a "Scout Report" detailing randomized environmental hazards (e.g., Heavy Mist reducing evasion). Players must adjust their Conditional Stacks to survive.
* Resonant Strain / Dissonant Decay: A soft-cap system. Consecutive expeditions increase the Strain meter. High Strain reduces XP and loot drop rates drastically.
* Replenishment: Players reduce Strain by returning to their faction Hub and engaging in non-combat activities (crafting, trading, auction house management).

### 9. SOCIAL & ECONOMY
* Asynchronous PvP/PvE: Players toggle a PvP flag to be added to the matchmaking pool. Battles run automatically based on established Conditional Stacks.
* Markets: Faction-specific Auction Houses. Direct asynchronous trading via an Inbox/Trade Mail system.
* Chat Networks: Faction Chat (global to alignment), Local Chat (map-node specific), and Contested Chat (active in PvP/Wild zones).

### 10. PAPERDOLL ASSET RENDERING
A layered image system using JSON manifests to match tribal silhouettes with equipment. Rendered via PixiJS.
Layering Order:
1. bg_environment.png
2. fx_aura_back.png
3. accessory_back.png
4. base_tail_[tribe]_[type].png
5. base_body_[tribe]_[type].png
6. base_face_[tribe]_[type].png
7. fur_pattern_[tribe]_[color].png
8. clothing_under.png
9. armor_legs_[type].png
10. armor_chest_[type].png
11. accessory_neck.png
12. head_base_[tribe].png
13. head_features_[tribe].png
14. head_gear.png
15. weapon_main.png
16. weapon_offhand.png
17. fx_resonance_front.png

### 11. TECHNICAL ARCHITECTURE (HYBRID MODEL)
* Frontend & Interface (Vercel): React for UI/State management, PixiJS for 2D rendering, Vercel Serverless Functions for direct player actions (login, chat, inventory sorting). Built as an installable PWA.
* Simulation & Data (Firebase): Firestore for persistent data (player states, unlocked conditions). Cloud Functions act as the "Brain," automatically triggering and resolving asynchronous combat and expedition simulations upon database writes.