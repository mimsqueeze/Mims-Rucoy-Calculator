# Mims-Rucoy-Calculator

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?logo=discord&logoColor=white)](https://discord.js.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/github/license/mimsqueeze/Mims-Rucoy-Calculator)](LICENSE)

![Mims' Rucoy Calculator Banner](assets/banner.png)

A public Discord bot for the **Rucoy Online** community, serving 4,200+ servers with training, damage, one-shot, stat, and economy calculators via Discord Slash Commands.

Rebuilt in **TypeScript + `discord.js` v14** with automatic sharding, full unit test coverage, and Docker support.

## Table of Contents
- [Getting Started](#getting-started)
- [Command List](#command-list)
- [Self-Hosting & Local Development](#self-hosting--local-development)
- [Docker Deployment (24/7 Hosting)](#docker-deployment-247-hosting)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [Legacy Java v4.1 Archive](#legacy-java-v41-archive)
- [Credits & Contact](#credits--contact)

---

## Getting Started

1. Invite the bot to your Discord server using the [**official invite link**](https://discord.com/api/oauth2/authorize?client_id=758831061596635136&permissions=139586754624&scope=applications.commands%20bot).
2. Type `/` in any server channel and select **Mims Rucoy Calculator** to browse all commands.
3. Fill in the required options (and optional parameters to customize buffs, weapon attack, tick rate, etc.).

---

## Command List

> Parameters marked with `*` are optional. `buff` always defaults to `0`. Use `/moblist` to look up Mob IDs.

### Training & Combat
| Command | Parameters | Defaults | Description |
| :--- | :--- | :--- | :--- |
| `/train` | `base`, `stat`, `buff*`, `weaponatk*` | `buff`: `0`, `weaponatk`: `5` | Finds the best mob to AFK-train on, tickrate, time to kill, and stats needed for the next mob. |
| `/ptrain` | `class`, `base`, `stat`, `buff*`, `weaponatk*`, `tick*` | `buff`: `0`, `weaponatk`: `5`, `tick`: `4` | Finds the best mob to power-train on for Melee, Distance, or Magic. |
| `/dmg` | `attacktype`, `mob`, `weaponatk`, `base`, `stat`, `buff*` | `buff`: `0` | Calculates normal and critical damage against a specific mob. |
| `/weapon` | `attacktype`, `mob`, `base`, `stat`, `buff*` | `buff`: `0` | Recommends the weapon tier needed to train or power-train on a specific mob. |
| `/oneshot` | `attacktype`, `mob`, `base`, `weaponatk`, `stat*`, `buff*`, `consistency*` | `buff`: `0`, `consistency`: `80%` | Checks if you one-shot a mob (if `stat` is given) or calculates the stat needed to one-shot it. |
| `/moblist` | — | — | Displays all supported mobs and their Mob IDs. |

### Progression & Economy
| Command | Parameters | Defaults | Description |
| :--- | :--- | :--- | :--- |
| `/stat` | `stat1`, `stat2`, `statrate*` | Breakdown for AFK & 4-tick ptrain (`1x`–`2.5x`) | Calculates ticks, training time, and mana potions needed to reach a goal stat. |
| `/offline` | `stat1`, `stat2*`, `hours*` | Provide **either** `stat2` or `hours` | Calculates offline training time to reach `stat2`, or resulting stat after `hours` at 600 exp/hr. |
| `/exp` | `level` | — | Shows total experience at a base level and experience needed for the next level. |
| `/grind` | `base1`, `base2`, `grindrate*` | `grindrate`: `2,000,000` exp/hr | Calculates experience and time needed to grind from `base1` to `base2`. |
| `/skull` | `base` | — | Calculates gold required for Yellow, Orange, Red, and Black skulls at a base level. |
| `/potioncost` | `numpotions` | — | Calculates total gold cost for regular, Greater, Super, and Ultimate potions. |

### Utility & Info
| Command | Description |
| :--- | :--- |
| `/help` | Displays the full in-Discord command list. |
| `/changelog` | Shows the bot's version history. |
| `/info` | Shows bot info and credits. |
| `/invite` | Displays the invite link to add the bot to a server. |
| `/github` | Links to this GitHub repository. |

---

## Self-Hosting & Local Development

Requires **Node.js 20+**.

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/mimsqueeze/Mims-Rucoy-Calculator.git
   cd Mims-Rucoy-Calculator
   npm install
   ```
2. Create a `.env` file from `.env.example` and paste your bot token from the [**Discord Developer Portal**](https://discord.com/developers/applications):
   ```bash
   cp .env.example .env
   ```
   ```env
   DISCORD_TOKEN=your_discord_bot_token_here
   # Optional: set GUILD_ID for instant slash command registration in a test server
   GUILD_ID=
   ```
3. Run in development mode (auto-reloads on file changes):
   ```bash
   npm run dev
   ```
4. Verify types, unit tests, and production build:
   ```bash
   npm run typecheck
   npm test
   npm run build
   npm start
   ```

---

## Docker Deployment (24/7 Hosting)

The bot uses `shards: 'auto'` and zero Gateway intents, keeping memory usage low (~60–90 MB) even across 4,200+ servers. You can run it 24/7 with Docker on any lightweight host (e.g., Google Cloud `e2-micro` Always Free, Oracle Cloud Always Free, Fly.io, or Railway):

```bash
cp .env.example .env
# Add your DISCORD_TOKEN to .env
docker compose up -d --build
```

### Release & Auto-Deploy Pipeline
- **`main`** is the single source of truth; all changes enter via PRs verified by [`.github/workflows/ci.yml`](.github/workflows/ci.yml).
- Publishing a **GitHub Release** (e.g. `v5.1`) automatically triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which:
  1. Runs `typecheck`, `test`, and `build`
  2. Builds and pushes the Docker image to `ghcr.io/mimsqueeze/mims-rucoy-calculator` (`:latest` and `:<tag>`)
  3. SSHes into the production VM to pull the new image, restart the container, and prune old images (preserving `.env` and `commands.log`)
- You can also trigger a manual deploy or roll back to any previous tag (e.g. `v5.0`) from **GitHub Actions → Build & Deploy → Run workflow**.
- Required repository secrets for auto-deploy: `GCP_VM_HOST`, `GCP_VM_USER`, and `GCP_SSH_KEY`.

---

## Project Structure

```text
src/
├── index.ts                # Bot entrypoint, auto-sharding, presence, command router
├── register-commands.ts    # Standalone slash command registration script
├── config/                 # Constants, emojis, and environment loader
├── data/                   # Mob and weapon tables (mobs.ts, weapons.ts)
├── core/                   # Pure game formulas, number formatting, command logger
└── commands/               # Modular slash command handlers (one file per calculator)
tests/                      # Vitest unit & output-parity tests
archive/v4.1-java/          # Preserved original Java / JDA v4.1 implementation
```

---

## Contributing

Community contributions are welcome! Whether you want to add new Rucoy Online mobs/weapons, refine formulas, fix bugs, or suggest new features:

- Open an **Issue** to report a bug, share updated game formulas, or propose a feature.
- Submit a **Pull Request** — see [CONTRIBUTING.md](CONTRIBUTING.md) for local setup instructions, code organization, and PR guidelines. Every PR automatically runs TypeScript typechecking, unit tests, and a production build via GitHub Actions.

---

## Legacy Java v4.1 Archive

The original Java / JDA v4.1 source code is preserved in [`archive/v4.1-java/`](archive/v4.1-java/) and tagged in Git as `v4.1-java-archive` (branch `archive/v4.1-java`). See [`archive/v4.1-java/ARCHIVE_README.md`](archive/v4.1-java/ARCHIVE_README.md) for instructions on restoring or running it.

---

## Credits & Contact

**Special thanks to:**
- **Tribrid** for helping provide game formulas
- **PotatoKing** for assisting with development and the original migration to Slash Commands
- **Hikari** for being an awesome community organizer
- **The Rucoy Online Community** for ongoing feedback, bug reports, and feature suggestions

Questions, suggestions, or bug reports? Open a GitHub Issue or message me on Discord: **`mimsqueeze`**.
