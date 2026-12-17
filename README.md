# ATERRE Compagnon (dev)

Application Windows companion pour **Star Citizen** + **HUD overlay**.

Reprend les outils du site [creazi3l.com/sc-aterre](https://creazi3l.com/sc-aterre) :

- Prix des vaisseaux
- Loot
- Miner
- Trade Routes
- Hangar exécutif
- Cartes
- Timers
- Craft
- Verse Time
- Wikelo’s Emporium
- Loaners
- L’Agence

**Overlay in-game** : timers, notes, checklist, etc. (raccourci F6)

> **Phase de développement** — nom temporaire : `ATERRE Compagnon dev`  
> 100 % local pour le moment (pas de compte).

## Stack

- **Tauri 2** + **React** + **TypeScript** + **Vite**
- Overlay always-on-top + click-through
- Données : UEX + wiki Star Citizen (scraping / cache local)

## Prérequis

- Node.js 20+
- Rust (stable récent) — https://rustup.rs
- Visual Studio Build Tools (Windows) ou MSVC

## Installation

```bash
git clone https://github.com/Razi3L81/ATERRE-Compagnon-dev.git
cd ATERRE-Compagnon-dev
npm install
```

### Première initialisation Tauri

```bash
npx tauri init
```

Utiliser les valeurs :
- App name : `ATERRE Compagnon`
- Window title : `ATERRE Compagnon`
- Frontend dist : `../dist`
- Dev server : `http://localhost:5173`

Puis copier / adapter `src-tauri/tauri.conf.json` (voir repo).

### Lancer en développement

```bash
npm run tauri:dev
```

### Build production

```bash
npm run tauri:build
```

## Structure prévue

```
src/
  components/     # UI réutilisable
  pages/          # Prix, Loot, Miner, Trade, etc.
  overlay/        # HUD (timers, notes, checklist)
  services/       # UEX, wiki, cache local
  assets/         # logo, icône, fond
src-tauri/        # Rust (fenêtres, overlay, hotkeys)
```

## Assets

Placer dans `src/assets/` et `src-tauri/icons/` :

- Logo ATERRE
- Icône app (carrée)
- Image de fond (Kraken carrier)

## Licence

Usage communautaire non officiel. Star Citizen® est une marque de Cloud Imperium Rights LLC.
