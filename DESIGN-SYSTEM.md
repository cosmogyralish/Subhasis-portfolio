# Design system

Direction: Cofounder-style single page. Soft cream sections, a blue sky hero and bands, green hills, serif display type, die-cut stickers.

## Colour
| Token | Value | Use |
|---|---|---|
| `--bg` | `#f4f4f0` | Page background |
| `--ink` / `--ink2` / `--mute` | `#3a3a38` / `#6c6c68` / `#a2a29d` | Text levels |
| `--line` | `#e2e2db` | Borders |
| `--sky` / `--accent` | `#2a86e8` | Links, kickers, word-search hits, progress bar |
| sky gradient | `#2a86e8 > #5fb0f0 > #9ed3f7` | Hero, Tools and Beyond bands, Case 5 card |
| `--grass` | `#7ccb4a` | Hills, progress bar end |
| tab themes | Brief `#2a86e8`, Work `#3aa045`, Process `#7a5af8` | One colour per tab: icon tile, border, shadow, emphasis |
| needs-input note | orange dashed pill (`.need`) | Things Subhasis still has to supply |

## Type
Instrument Serif (display), Schibsted Grotesk (body), JetBrains Mono (labels, word search).

## Components
- Buttons: `.btn` (dark), `.btn.light`, `.btn.ghost`.
- Kicker: mono 11.5px uppercase with a coloured dot.
- Cards: 12-14px radius, 1px line border, soft shadow.
- Emphasis: bold or colour only, no highlighter background.
- Stickers: white 3px die-cut outline, small rotation (`--r`), label plus a one-line note. Click jiggles, mouse drag moves.
- Motion: slow and soft, honours `prefers-reduced-motion`.
