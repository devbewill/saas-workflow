# HD Design System

Design system for **HD** - Property Management Platform. Built on **shadcn/UI** + **Tailwind CSS v4** + **TypeScript**.

## How to use

Copy the `.claude/` and `design-system/` folders into the root of your project:

```bash
# Copy into your project root
cp -r HD-Design-system/.claude/ ./
cp -r HD-Design-system/design-system/ ./
```

Claude Code will automatically read `.claude/CLAUDE.md` at the start of every conversation. That file instructs Claude to consult the design system files before generating any UI.

## How it works

1. **`.claude/CLAUDE.md`** is loaded automatically by Claude Code. It contains critical rules and token quick-reference.
2. When Claude Code needs to generate UI, it reads the files in **`design-system/`** for detailed guidance.
3. All components use **shadcn/UI** primitives with **Tailwind CSS v4** classes using HD theme tokens.

## File structure

```
.claude/
  CLAUDE.md                          # Auto-loaded by Claude Code. Key rules + token reference.

design-system/
  SKILL.md                           # Claude Code skill with component decision tree
  tailwind/
    theme.ts                         # Complete Tailwind theme config (colors, spacing, radii)
  tokens/
    colors.json                      # 30+ colors with Tailwind class mappings (brands + semantic)
    typography.json                  # Font families, sizes, weights, line heights
    spacing.json                     # 12 spacing values + 9 border-radius values
    shadows.json                     # 3 shadow tokens (card, elevated, prominent)
  components/
    COMPONENTS.md                    # 83+ components with TSX examples + do/don't rules
  rules/
    RULES.md                         # Layout patterns, Tailwind/shadcn rules, accessibility
```

## Key design tokens

### Brand Colors (HD)
| Token | Value | Tailwind class | Use |
|-------|-------|----------------|-----|
| Brand Gold | `hsl(43 96% 56%)` | `bg-brand-gold` / `text-brand-gold` | Primary CTA, highlights |
| Brand Navy | `hsl(220 65% 20%)` | `bg-brand-navy` / `text-brand-navy` | Primary text, headings |
| Brand Navy Dark | `hsl(220 70% 12%)` | `bg-brand-navy-dark` | Darker sections, footer |

### Semantic Colors
| Token | Value | Tailwind class | Use |
|-------|-------|----------------|-----|
| Primary | `hsl(218 57% 27%)` (dark navy) | `bg-primary` | Buttons, interactive |
| Foreground | `hsl(220 65% 12%)` | `text-foreground` | Body text (never #000) |
| Muted | `hsl(220 14% 96%)` | `bg-muted` / `text-muted-foreground` | Secondary backgrounds, labels |
| Destructive | `hsl(0 72% 51%)` | `bg-destructive` / `text-destructive` | Errors, alerts |
| Border | `hsl(220 13% 91%)` | `border` | Separators |

### Alert/Status Colors
| Token | Value | Tailwind class | Use |
|-------|-------|----------------|-----|
| Alert Error | `hsl(0 72% 51%)` | `text-alert-error` | Error states |
| Alert Warning | `hsl(43 96% 56%)` | `text-alert-warning` | Warning states |
| Alert Success | `hsl(152 60% 40%)` | `text-alert-success` | Success states |
| Alert Info | `hsl(210 70% 50%)` | `text-alert-info` | Info states |

## 83+ components included

**Basics**: Button, Card, Badge, Separator, Skeleton, Aspect Ratio

**Forms**: Input, Textarea, Select, Checkbox, Radio Group, Label, Toggle, Toggle Group

**Data Display**: Table, Tabs, Accordion, Breadcrumb, Progress, Pagination

**Feedback**: Alert, Alert Dialog, Dialog, Drawer, Popover, Hover Card, Tooltip, Sonner (Toast)

**Navigation**: Sidebar, Navigation Menu, Dropdown Menu, Context Menu, Sheet, Menubar

**Layout**: Scroll Area, Resizable, Carousel, Command

## Theming

The design system supports **light** and **dark** modes via CSS custom properties (CSS variables).

### Light theme (default)
```css
--background: hsl(0 0% 100%);
--foreground: hsl(220 65% 12%);
--primary: hsl(218 57% 27%);
--brand-gold: hsl(43 96% 56%);
--brand-navy: hsl(220 65% 20%);
```

### Dark theme (`.dark` class)
```css
--background: hsl(220 25% 8%);
--foreground: hsl(220 14% 92%);
--primary: hsl(43 96% 56%);
--brand-gold: hsl(43 96% 56%);
--brand-navy: hsl(220 65% 20%);
```

## File Reference

- `design-system/tailwind/theme.ts` - Complete Tailwind theme config
- `design-system/tokens/` - Raw token values in JSON
- `design-system/components/COMPONENTS.md` - 83+ components with TSX examples
- `design-system/rules/RULES.md` - Layout rules, do/don't, accessibility
- `design-system/SKILL.md` - Quick reference skill with component decision tree

## Typography

- **Heading font**: Inter (system font stack)
- **Body font**: Inter (system font stack)
- **Sizes**: 12px (label) → 3rem/48px (H1)
- **Weights**: 400 (regular) → 700 (bold)
- **Line heights**: 100% (none) → 140% (normal)

## Spacing & Radius

- **Spacing scale**: 8px-based (4px, 8px, 16px, 24px, 32px... up to 88px)
- **Default radius**: `0.5rem` (8px) for inputs, buttons
- **Card radius**: `0.75rem` (12px) for cards, elevated elements
- **Pill radius**: `100px` for badges, chips
