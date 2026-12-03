
# Frontend Lab – Design Tokens

Design tokens are reusable values that maintain consistent styling throughout the application.

## Color Tokens

| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| --bg | #f8fafc | #0b1220 | Main background |
| --surface | #ffffff | #131c2e | Cards and navbar |
| --text | #0f172a | #e2e8f0 | Main text |
| --muted | #64748b | #94a3b8 | Secondary text |
| --primary | #0ea5e9 | #38bdf8 | Buttons and links |
| --primary-contrast | #ffffff | #06202e | Text on primary |
| --border | #e2e8f0 | #243049 | Borders |

## Other Tokens

| Token | Value | Usage |
|---|---|---|
| --radius | 0.75rem | Rounded corners |
| --font-sans | Inter, system-ui, sans-serif | Default font |

## Dark Mode

Dark mode uses the `[data-theme="dark"]` CSS selector to change token values.

## Tailwind CSS

The `@theme inline` directive exposes CSS variables as Tailwind utilities.

Examples:
- `bg-bg`
- `bg-surface`
- `text-fg`
- `text-muted`
- `bg-primary`
- `rounded-card`

## Benefits

- Consistent application design.
- Easy global theme changes.
- Reusable styling values.
- Better maintainability.
