# Releases

ARES Neo is a hosted service that is updated continuously, not in numbered releases. `main` documents what is live on ARES Neo today.

- Document a feature on `main` only once it is live. Content for features that are not live yet stays on a branch until they are.
- After a change to the MCP tools goes live, regenerate `docs/TOOLS.md` from a live server and check the skills and README against it.

## Before the repository goes public

- Check every client snippet in the README against the client's current docs, and run each one once against a live ARES Neo.
- Install the plugin from this repository and check that Claude Code asks for the ARES Neo address and signs in.
- Regenerate `docs/TOOLS.md` from a live server with a non-administrator account.
- Run every recipe, replace its steps with what you saw, and remove its `TODO(confirm)` note.
- Check that no tenant hostname, customer or project name is in the repository or its history.

## When the repository is public

- Merge the prepared pull request in `graebertgmbh/ares-mcp` that lists `ares-neo` in the `graebert` marketplace.
- Then remove `.claude-plugin/marketplace.json` here, so that `graebert` is the only Graebert marketplace. Until then it lets you test the plugin with `/plugin marketplace add graebertgmbh/aresneo-mcp` and `/plugin install ares-neo@graebert-neo`.
