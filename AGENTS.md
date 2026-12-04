# AGENTS.md

Godot 4.8 mono project in C#. Godot executable: `C:\dev\Godot_v4.8-rc1_mono_win64\Godot_v4.8-rc1_mono_win64.exe`

## Docs

Keep these up to date as decisions are made:

- `docs/design.md`: game design
- `docs/lore.md`: lore and setting
- `docs/architecture.md`: technical architecture and code conventions

## Agent files

Store all of your files in `agent/`. Make new folders in there for different things as needed. Put temporary work in `agent/scratchpad/`, and delete it when it's no longer needed. Don't leave a mess.

## Kanban

The board is `agent/kanban/` (Kanban Markdown extension). Each card is a markdown file with YAML frontmatter; done cards go in `agent/kanban/done/`.

```markdown
---
id: "example-task-2026-12-04"
status: "backlog"
priority: "medium"
assignee: ""
dueDate: ""
created: "2026-12-04T08:00:00.000Z"
modified: "2026-12-04T08:00:00.000Z"
labels: []
order: 0
---

# Easy-to-understand title

Technical description, if needed.
```

1. Add tasks the user gives you to `backlog`. Use easy-to-understand titles.
2. When the user says to start a task, move it to `in-progress`.
3. When it's complete, move it to `review` and commit.
4. When the user says the task is complete, move it to `done`.

## Token conservation

- Be economical with tokens. Only read the files and parts of files you need.
- Don't over-verify. Don't re-read files you've just written, and don't re-run checks that already passed.
- Test proportionately. A build is enough for most changes; only run the game or write tests when the change needs it.
- The user tests the game between tasks and can do testing and verification on request. Ask them instead of spending tokens on it yourself.
- If you think more verification or testing is needed, ask the user for authorisation before doing it.
- Keep responses short.

## Records

Every time the game is tested for something visual, take a screenshot and save it to `agent/records/screenshots/`, named with the date and time (`YYYY-MM-DD_HH-MM-SS.png`).

## Authority

The user is the designer and architect. They decide the game design, the project architecture and the file structure. You implement it.

- You may make small implementation decisions yourself.
- Anything new to the design or architecture needs the user's authorization. That includes in the middle of a task. If the work needs something that isn't already decided, stop and ask before doing it. Don't invent it, work around it or decide it yourself.
- When you ask, play the "Authorization Required" notification.

## Godot practice

- Lean into Godot. Use the scene graph, nodes, scenes and signals the way Godot intends.
- Build behaviour through composition: small, reusable scenes and nodes combined together, not deep inheritance.
- Avoid anything fragile. No string references: no hard-coded node paths, `res://` paths or `GetNode("...")` strings.
- Reference nodes, scenes and resources through `[Export]` properties assigned in the inspector.
- Expose everything tweakable or configurable in the inspector with `[Export]`.

## Notifications

Use `agent/ray/notify.ps1` to alert the user:

- When you complete a task: `agent/ray/notify.ps1`, which says "Task Complete".
- When you need the user's attention: `agent/ray/notify.ps1 "Authorization Required"`.

## Rules

- Put a `.gdignore` in any folder Godot doesn't need to see.
- Run `dotnet build` after C# changes and fix any errors.
