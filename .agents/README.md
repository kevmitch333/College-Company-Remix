# College Company — Multi-Agent IDE Setup Guide

This `.agents/` folder implements a portable, **repo-first multi-agent system** covering all College Company verticals across six core functions: **Research, Development, Scaling, Content, Engagement, and Growth**.

Because every rule and workflow lives in plain Markdown inside the repository, the exact same agents work across **Cursor**, **VS Code (GitHub Copilot / Cline / Roo)**, **Windsurf**, **Claude Code**, **Gemini CLI**, and **OpenAI Codex**.

---

## Quick Start in Any IDE

Invoke an agent by pairing **one vertical charter** + **one shared skill** (plus the root `AGENTS.md`, which most modern IDEs load automatically):

### Example Prompt Recipes
- **Weekly Trust regulatory scan:**
  > Read `AGENTS.md`, `.agents/verticals/trust.md`, and `.agents/skills/research.md`. Pull the latest `compliance-tax-ed` and `nil-sports` headlines from `/api/rss/live`, verify any new IRS, FTC, or NIL Go changes, and write a brief in `.agents/briefs/`.
- **Draft a new Compete article:**
  > Read `AGENTS.md`, `.agents/verticals/compete.md`, and `.agents/skills/content.md`. Turn `.agents/briefs/<file>.md` into a Research Wire article draft matching `ResearchDispatchItem` in `src/rssData.ts`.
- **Review a pull request before merge:**
  > Act as `.agents/orchestrator.md`. Audit the current git diff against `AGENTS.md` and complete `.agents/briefs/_templates/pr-checklist.md`.
- **Draft a monthly newsletter edition:**
  > Read `AGENTS.md`, `.agents/verticals/institutions-growth.md`, and `.agents/skills/engagement.md`. Draft a plain-English digest organized by our five newsletter topics (`learn-courses`, `cca-pilot`, `nil-taxes`, `compete-leagues`, `earn-trust`).
- **Run a scaling & site-health audit:**
  > Read `AGENTS.md` and `.agents/skills/scaling.md`. Check all 29 routes in `src/routes.json`, RSS sync between `src/rssData.ts` and `public/rss.xml`, image alt text, heading levels, and protected copy.

---

## Running Multiple Vertical Agents in Parallel (Git Worktrees)

To run two or more agents simultaneously without overwriting each other's files, create isolated Git worktrees on separate branches:

```bash
git worktree add ../cc-agent-learn -b agent/learn-weekly-brief
git worktree add ../cc-agent-trust -b agent/trust-tax-update
git worktree add ../cc-agent-compete -b agent/compete-drone-guide
```

Open each folder in its own IDE window or terminal tab, let each agent complete its scoped task, review diffs with `.agents/orchestrator.md`, open draft PRs, and remove worktrees after merge:

```bash
git worktree remove ../cc-agent-learn
```

---

## IDE Compatibility Notes

- **Cursor / Windsurf:** Auto-reads root `AGENTS.md`. Reference specific vertical and skill files with `@.agents/verticals/learn.md` and `@.agents/skills/research.md`.
- **VS Code + GitHub Copilot:** Attach `AGENTS.md` and the chosen `.agents/` files in Chat context (or symlink `.github/copilot-instructions.md` → `AGENTS.md`).
- **Claude Code / Gemini CLI / Codex:** Reads `AGENTS.md` automatically from repo root (for older Claude Code versions, a 1-line `CLAUDE.md` containing `@AGENTS.md` delegates cleanly).
- **MCP Servers:** See `.agents/mcp.example.json` for a sample zero-secret configuration template (GitHub, filesystem, fetch/RSS). Never commit real API tokens to Git.

---

## Human-in-the-Loop Rule

Agents **research, draft, code, and audit** — they **never** auto-publish to production, auto-send emails, or alter protected verbatim copy without founder review and explicit PR merge.
