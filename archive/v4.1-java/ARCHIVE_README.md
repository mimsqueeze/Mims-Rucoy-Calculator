# Mims-Rucoy-Calculator v4.1 (Java / JDA Archive)

This folder preserves the original Java / JDA v4.1 implementation of **Mims-Rucoy-Calculator** prior to the TypeScript + `discord.js` v14 rewrite.

## Contents

- `src/bot/Bot.java` — Original main entry point, slash command registration, handlers, mob/weapon tables, and logging
- `src/bot/Formulas.java` — Original game formulas
- `src/bot/Mob.java` & `src/bot/Weapon.java` — Original data classes
- `JDA-5.0.0-alpha.9-withDependencies.jar` — Original vendored JDA dependency
- `Changelog and Notes` — Original version notes
- `README.md` — Original v4.1 README
- `Token.env` — Original token file template

## How to Recover or Run This Version

### Option 1: Restore the exact pre-rewrite Git snapshot
A Git tag (`v4.1-java-archive`) and branch (`archive/v4.1-java`) point directly to the final Java v4.1 commit (`c13fb8c`):

```bash
git checkout v4.1-java-archive
```

Or create a working branch from it:

```bash
git checkout -b restore-java-v4.1 archive/v4.1-java
```

### Option 2: Compile and run directly from this folder
With a JDK (Java 17+) installed:

```bash
cd archive/v4.1-java
# Replace Token.env with your Discord bot token first
javac -cp JDA-5.0.0-alpha.9-withDependencies.jar -d out src/bot/*.java
java -cp "out;JDA-5.0.0-alpha.9-withDependencies.jar" Bot
```

On macOS/Linux, replace `;` with `:` in the classpath.
