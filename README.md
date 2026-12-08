# ARES Neo MCP: your Revit drawings in any AI assistant

**Let Claude, ChatGPT, Codex, GitHub Copilot, Cursor, Gemini and any other AI agent answer questions about your models, sheets, markups and reviews in ARES Neo, and start the work for you.**

ARES Neo has a **built-in, hosted MCP server**. Your AI assistant signs in with your ARES Neo account and works with the models you can see, with exactly your own permissions. It answers the same questions as the Assistant inside ARES Neo.

- **Nothing to install.** Add one URL to your assistant and sign in in the browser.
- **Your whole project.** Models, views, sheets and versions; what changed and whether ARES Neo is up to date with Revit.
- **Review.** Markups and their threads, sheet verdicts, review assignments, the fix queue.
- **Drawing sets.** Create and change sets, run Overlap and Tagging reports, issue deliverables, schedule Update from Revit.
- **Annotation setup.** Read and tune the processing config, compare with the architect's drawings, draft custom rules.
- **Model data.** Elements, parameters, rooms, doors and windows schedules, levels and queries.

---

## Quick start

**1. Find your ARES Neo address.** Each company has its own ARES Neo. Open it, then **Settings → Connected apps**: the card shows the MCP address. It is the address you open ARES Neo at, followed by `/mcp`, for example:

```
https://neo.example.com/mcp
```

No API key or header is needed. [Pick your assistant below](#connect-your-assistant).

**2. Sign in.** The first time the assistant works with your account, your browser opens the ARES Neo sign-in. Sign in as usual, then select **Allow** on the "Connect … to ARES Neo?" page. Tick **Also allow changes** only if the assistant should start work for you (see [Read only or changes](#read-only-or-changes)).

**3. Ask.** For example:

> *Which sheets in the Tower model have open markups? Summarise them by sheet.*

If **Connected apps** is missing from Settings, the AI assistant is not turned on for your company. Ask your ARES Neo administrator.

---

## Connect your assistant

The server name used below is `ares-neo`. Any name works. Replace `https://neo.example.com` with your own address.

<details open>
<summary><b>Claude Code</b> (recommended: plugin with skills)</summary>

```
/plugin marketplace add graebertgmbh/ares-mcp
/plugin install ares-neo@graebert
```

Claude Code asks for your ARES Neo address (for example `https://neo.example.com`, without `/mcp`). To change it later, run `/plugin configure ares-neo@graebert`. From a terminal, pass it when you install:

```bash
claude plugin install ares-neo@graebert --config neo_url=https://neo.example.com
```

The plugin installs the connection plus the [agent skills](#agent-skills). To install the connection only:

```bash
claude mcp add --transport http ares-neo https://neo.example.com/mcp
```

Then run `/mcp`, select `ares-neo` and **Authenticate**.
</details>

<details open>
<summary><b>Claude (claude.ai and Claude Desktop)</b></summary>

Open **Settings → Connectors → Add custom connector**, enter the name `ARES Neo` and your MCP address, then **Connect** and sign in. On Team and Enterprise plans an owner adds the connector first.
</details>

<details>
<summary><b>ChatGPT</b></summary>

Turn on developer mode (**Settings → Apps & Connectors → Advanced settings**), then **Create** a connector with your MCP address and OAuth authentication, and sign in.
</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex mcp add ares-neo --url https://neo.example.com/mcp
codex mcp login ares-neo
```
</details>

<details>
<summary><b>Cursor</b></summary>

Add to `~/.cursor/mcp.json`:

```json
{ "mcpServers": { "ares-neo": { "url": "https://neo.example.com/mcp" } } }
```

Then select **Connect** next to `ares-neo` in Cursor's MCP settings and sign in.
</details>

<details>
<summary><b>GitHub Copilot in VS Code</b></summary>

Run **MCP: Add Server → HTTP**, enter your MCP address and the name `ares-neo`. Start the server and sign in when VS Code asks.
</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot mcp add --transport http ares-neo https://neo.example.com/mcp
```
</details>

<details>
<summary><b>Gemini CLI</b></summary>

```bash
gemini mcp add --transport http ares-neo https://neo.example.com/mcp
```

Then run `/mcp auth ares-neo` and sign in.
</details>

<details>
<summary><b>Any other MCP client</b></summary>

Add a remote MCP server using **Streamable HTTP** at your MCP address. The client should support MCP authorization (OAuth 2.1 with PKCE).

A client without OAuth can use a personal access token instead: in ARES Neo open **Settings → Personal access tokens → Create token**, copy the token (it is shown only once) and send it as the header `Authorization: Bearer <token>`. A token works only for the MCP address, never for the web app or the rest of the ARES Neo API.
</details>

---

## Sign-in, permissions and privacy

- The assistant acts **as you**: it sees only the models you can see in ARES Neo, and changes only what your role allows.
- Sign-in uses your normal ARES Neo account. Your password never reaches the assistant: it gets a token that expires after 30 minutes and is renewed automatically. After 90 days you sign in again.
- Disconnect at any time: remove the server in your assistant, or select **Disconnect** under **Settings → Connected apps** in ARES Neo. Personal access tokens are revoked under **Settings → Personal access tokens**.

### Read only or changes

On the "Connect … to ARES Neo?" page, the assistant gets **read access** unless you tick **Also allow changes**. Personal access tokens have the same choice (**Read only** or **Read and write**).

With changes allowed, the assistant can, among other things, queue Update from Revit runs, raise and answer markups, change drawing sets, issue deliverables, edit schedules and processing config, and assign reviewers. Inside ARES Neo every such action waits for your confirmation; an external assistant has no such card, so allow changes only in an assistant that asks before it acts. Tools that change something are marked as such.

Drafting a processing-config change with a preview, and starting config-optimizer runs, work only in the Assistant inside ARES Neo, not over MCP.

---

## Agent skills

Skills teach the assistant a reliable method for common jobs. They come with the Claude Code plugin and work in any assistant that reads the `SKILL.md` format.

| Skill | Use it to |
|---|---|
| [`neo-models`](plugins/ares-neo/skills/neo-models/SKILL.md) | Find models, views, sheets and versions; see what changed and whether ARES Neo is up to date; update from Revit |
| [`neo-review`](plugins/ares-neo/skills/neo-review/SKILL.md) | Work through markups, sheet verdicts, review assignments and the fix queue |
| [`neo-drawing-sets`](plugins/ares-neo/skills/neo-drawing-sets/SKILL.md) | Build drawing sets, run their reports, issue deliverables and schedule updates |
| [`neo-annotation-setup`](plugins/ares-neo/skills/neo-annotation-setup/SKILL.md) | Tune the processing config, compare with the architect, write custom rules |
| [`neo-model-data`](plugins/ares-neo/skills/neo-model-data/SKILL.md) | Look up elements, parameters, schedules and levels, and check the model's data |

---

## Recipes

Step-by-step examples with the exact prompt: [recipes/](recipes/).

## Tools

The full list of tools is in **[docs/TOOLS.md](docs/TOOLS.md)**.

---

## Support

- Problems with this guide or the skills: [open an issue](https://github.com/graebertgmbh/aresneo-mcp/issues).
- Problems with your account or ARES Neo itself: contact Graebert support.
- Security issues: see [SECURITY.md](SECURITY.md).

The guide, skills and scripts in this repository are MIT-licensed. ARES Neo is a product of Graebert GmbH and has its own terms.
