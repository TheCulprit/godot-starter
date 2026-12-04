# Grav — Architecture

Technical structure: project layout, scenes, systems, autoloads, data flow and conventions.

## Tech Stack

- Godot 4.8 rc1 (mono / .NET), C#
- SDK: `Godot.NET.Sdk/4.8.0-rc.1`, targeting `net10.0` (the 4.8 packages require .NET 10)
- Root namespace / assembly: `Grav`
- Renderer: Forward+

## Display

- Base viewport: 1280×720
- Stretch mode `canvas_items`, aspect `expand`: UI scales with the window, and extra space is shown on non-16:9 aspect ratios rather than letterboxing. Anchor UI properly so it adapts.
- Default clear colour: very dark (`Color(0.05, 0.05, 0.07)`)

## Project Layout

| Path | Purpose |
| --- | --- |
| `agent/` | Agent working files (ignored by Godot) |
| `docs/` | Design, lore and architecture docs |

## Code Conventions

- C# scripts are `partial` classes deriving from a Godot type, with the class name matching the file name.
- Use the `Grav` namespace, with sub-namespaces by folder.
- Prefer `[Export]` properties for designer-tunable values, and signals (`[Signal]` delegates) for decoupling.
- Keep scene (`.tscn`) and script files together by feature.

## Scenes

_TBD_

## Systems & Autoloads

_TBD_

## Data Flow

_TBD_
