# Contributing to Mims-Rucoy-Calculator

Thanks for your interest in contributing to **Mims-Rucoy-Calculator**! Community contributions—such as adding newly released Rucoy Online mobs/weapons, updating game formulas, fixing bugs, or improving commands—are very welcome.

## How to Contribute

1. **Fork the repository** on GitHub and clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/Mims-Rucoy-Calculator.git
   cd Mims-Rucoy-Calculator
   npm install
   ```
2. **Create a new branch** for your change:
   ```bash
   git checkout -b feat/your-change-name
   ```
3. **Make your changes** and add or update unit tests in `tests/`.
4. **Verify everything passes** before pushing:
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```
5. **Commit and push** to your fork, then open a **Pull Request** against this repository.

## Testing with Your Own Discord Test Bot

To test slash commands live in Discord:
1. Create a free test application in the [Discord Developer Portal](https://discord.com/developers/applications) and create a Bot token.
2. Invite your test bot to a private Discord server.
3. Copy `.env.example` to `.env` and set both `DISCORD_TOKEN` and `GUILD_ID` (your test server's ID for instant command updates):
   ```env
   DISCORD_TOKEN=your_test_bot_token
   GUILD_ID=your_test_server_id
   ```
4. Run `npm run dev`.

> Never commit `.env` or any bot token.

## Where Things Live

- **Mobs**: `src/data/mobs.ts`
- **Weapons**: `src/data/weapons.ts`
- **Formulas**: `src/core/formulas.ts`
- **Slash Commands**: `src/commands/` (registered in `src/commands/index.ts`)
- **Tests**: `tests/`
- **Legacy Java Archive**: `archive/v4.1-java/` (do not modify)

## Guidelines

- Keep changes focused and easy to review.
- If you update a game formula or add mobs/weapons, include a brief note (or source/in-game verification) in your PR description and update the unit tests in `tests/`.
- Use `LF` line endings (enforced via `.gitattributes`).
