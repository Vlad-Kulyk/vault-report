# vault-report

A Claude Code mod for a Markdown knowledge vault. It adds a **Vault report** button above the prompt, with the
5-hour and weekly usage limits beside it. The button opens an HTML report of which vault files Claude read in
the session.

The report is built by a local Python script from the session log. It calls no model and sends nothing anywhere.
The report text is in Russian.

## How it looks

The row above the prompt:

![Vault report button with Day and Week limits](docs/band.png)

The report, overview tab (the data in the pictures is made up):

![Report overview: totals, vault map and order checks](docs/report-overview.png)

Files that were never opened, grouped by reason:

![Report tab with never-opened files](docs/report-unopened.png)

## Requirements

- Claude Code with mods support. Built and checked in the desktop app on macOS.
- `python3`.
- A folder of Markdown notes with `PROJECT_MAP.md`, `CLAUDE.md` or `AGENTS.md` in its root. Any folder layout
  works. Required-file checks need `.claude/skills/<name>/SKILL.md` with a `## Load` section.

## Install

At the prompt of a terminal session:

```
/plugin install vault-report --marketplace gimeshli-a/vault-report
```

From a shell:

```
claude plugin install vault-report --marketplace gimeshli-a/vault-report
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace
with `gimeshli-a/vault-report`, then Add plugin.

## What it writes

- `materials/reports/session-<id>.html` in your vault. With `PROJECT_MAP.md` it is rebuilt after each reply; in a
  folder that has only `CLAUDE.md` or `AGENTS.md` it is written only when you press the button.
- It deletes its own reports whose session log no longer exists.

The report holds the text of your prompts. Do not commit it if that matters.

## Limits

- "Missed" and "possibly missed" are estimates from links and `## Load` lists. The script does not understand
  the topic of a conversation.
- Token counts per file are estimates from output size.
- Reads inside Python scripts are not counted.
- The API price comes from the session log and can be missing or behind the chat. Cloud routines are not shown.
- The Tools tab (API tokens, price, routines, MCP) counts the current chat only.
- In the topic chart, rules are what loads by itself, `.claude/` and folders named `system` or `*rules*`.
  Everything else counts as knowledge.
