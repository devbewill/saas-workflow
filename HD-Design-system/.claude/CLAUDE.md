# HD Design System

## Instructions for Claude Code

This project uses **shadcn/UI** components styled with **Tailwind CSS v4** using custom HD design tokens. Before generating any UI, read the files in `design-system/`.

### Critical rules

- **ALWAYS** use HD theme tokens (`bg-brand-gold`, `bg-brand-navy`, `bg-primary`, `text-foreground`) - never default Tailwind values
- **ALWAYS** check `design-system/components/COMPONENTS.md` for the correct shadcn/UI primitive before creating custom components
- **ALWAYS** import shadcn components from `@/components/ui/`
- **NEVER** use pure black (#000) - brand black is `text-foreground` (hsl(220 65% 12%))
- **NEVER** use pure white backgrounds on text - use `bg-background` or `bg-card`
- **NEVER** create custom components when a shadcn primitive exists
- **WHEN** styling alerts/errors, use alert utilities: `text-alert-error`, `bg-alert-error`, `border-alert-error`
- **WHEN** styling status/states, use semantic alert colors: success, warning, info, error

### Key tokens

**Brand colors**:
- Gold: `bg-brand-gold` / `text-brand-gold` (#d4af37, hsl(43 96% 56%)) | Interactive, CTAs
- Navy: `bg-brand-navy` / `text-brand-navy` (#3d4c5f, hsl(220 65% 20%)) | Primary text, headings
- Navy Dark: `bg-brand-navy-dark` (#1a2633, hsl(220 70% 12%)) | Darker sections

**Semantic colors**:
- Primary: `bg-primary` / `text-primary` (dark navy) | Buttons, interactive
- Foreground: `text-foreground` (brand black, never #000) | Body text
- Muted: `bg-muted` / `text-muted-foreground` | Secondary backgrounds
- Destructive: `bg-destructive` / `text-destructive` | Error states
- Border: `border` (light grey) | Separators, dividers

**Alert/Status utilities**:
- `.text-alert-error` / `.bg-alert-error` / `.border-alert-error` | Errors (#fc4c57)
- `.text-alert-warning` / `.bg-alert-warning` | Warnings (gold, hsl(43 96% 56%))
- `.text-alert-success` / `.bg-alert-success` | Success (green, hsl(152 60% 40%))
- `.text-alert-info` / `.bg-alert-info` | Info (blue, hsl(210 70% 50%))

**Shadows**:
- `.shadow-card` | Light card shadow, borders
- `.shadow-elevated` | Medium elevation (dropdowns, popovers)
- `.shadow-prominent` | High elevation (modals, important elements)

**Spacing**:
- Base scale: `p-1` (4px) → `p-22` (88px)
- Card/button paddings: `p-4` (16px), `p-6` (24px)
- Section padding: `px-4 py-16` (horizontal 16px, vertical 64px)

**Border radius**:
- Default/inputs: `rounded-md` (0.375rem, 6px)
- Buttons: `rounded-md` (6px)
- Cards: `rounded-xl` (0.75rem, 12px)
- Full circle: `rounded-full` | Avatars, icon buttons

### Component decision tree

| I need... | Use this shadcn component | HD variant |
|-----------|--------------------------|----------------|
| A call-to-action | `<Button>` | `bg-brand-gold text-foreground rounded-md` |
| A primary button | `<Button variant="default">` | `bg-primary text-primary-foreground` |
| A secondary button | `<Button variant="secondary">` | `bg-secondary text-secondary-foreground` |
| A link | `<Button variant="link">` | `text-primary underline` |
| A content container | `<Card>` | `rounded-xl border shadow-card p-6` |
| A popup/overlay | `<Dialog>` | `rounded-xl shadow-prominent` |
| A dropdown menu | `<DropdownMenu>` | `rounded-md shadow-elevated` |
| A side drawer | `<Sheet>` | `rounded-xl` |
| Expandable Q&A | `<Accordion>` | `border-border` |
| Tabbed content | `<Tabs>` | `bg-muted rounded-md` |
| Form select | `<Select>` | `rounded-md border-border focus:ring-primary` |
| Form text input | `<Input>` | `rounded-md border-border focus:ring-primary` |
| Form checkbox | `<Checkbox>` | `rounded-sm border-border checked:bg-primary` |
| Form radio | `<RadioGroup>` | `border-border checked:bg-primary` |
| Form textarea | `<Textarea>` | `rounded-md border-border focus:ring-primary` |
| Labels/tags | `<Badge>` | `rounded-full bg-muted text-foreground` |
| Data table | `<Table>` | `border-border` |
| Breadcrumbs | `<Breadcrumb>` | `text-muted-foreground` |
| Visual separator | `<Separator>` | `bg-border` |
| Notifications | `<Sonner>` / `.toast-*` | `.toast-base` + `.toast-success` / `.toast-error` |
| Progress bar | `<Progress>` | `bg-muted progress-primary` |
| Modal dialog | `<AlertDialog>` | `rounded-xl shadow-prominent` |
| Tooltips | `<Tooltip>` | `rounded-md shadow-elevated` |
| Side navigation | `<Sidebar>` | `bg-sidebar text-sidebar-foreground` |
| User avatar | `<Avatar>` | `rounded-full border-border` |
| Loading state | `<Skeleton>` | `bg-muted rounded-md` |

### File reference

- `design-system/tailwind/theme.ts` - Complete Tailwind theme with all tokens
- `design-system/tokens/` - Token values in JSON (colors, typography, spacing, shadows)
- `design-system/components/COMPONENTS.md` - 83+ components with TSX examples and do/don't rules
- `design-system/rules/RULES.md` - Layout patterns, Tailwind/shadcn rules, accessibility
- `design-system/SKILL.md` - Quick reference skill with component decision tree

### Quick color reference (for copy-paste)

**Light theme (default)**
```css
--background: hsl(0 0% 100%);           /* White */
--foreground: hsl(220 65% 12%);         /* Brand black */
--primary: hsl(218 57% 27%);            /* Dark navy */
--secondary: hsl(220 14% 96%);          /* Light grey */
--muted: hsl(220 14% 96%);              /* Light grey */
--muted-foreground: hsl(220 10% 46%);   /* Medium grey */
--border: hsl(220 13% 91%);             /* Light border */
--destructive: hsl(0 72% 51%);          /* Red */
--brand-gold: hsl(43 96% 56%);          /* Gold */
--brand-navy: hsl(220 65% 20%);         /* Navy */
--brand-navy-dark: hsl(220 70% 12%);    /* Navy dark */
--alert-error: hsl(0 72% 51%);          /* Red */
--alert-warning: hsl(43 96% 56%);       /* Gold */
--alert-success: hsl(152 60% 40%);      /* Green */
--alert-info: hsl(210 70% 50%);         /* Blue */
```

**Dark theme (`.dark` class)**
```css
--background: hsl(220 25% 8%);          /* Very dark blue */
--foreground: hsl(220 14% 92%);         /* Off-white */
--primary: hsl(43 96% 56%);             /* Gold */
--secondary: hsl(220 25% 16%);          /* Dark blue */
--muted: hsl(220 25% 14%);              /* Dark blue */
--muted-foreground: hsl(220 14% 55%);   /* Medium grey */
--border: hsl(220 25% 18%);             /* Dark border */
--destructive: hsl(0 62% 30%);          /* Dark red */
```

### Do's and Don'ts

**DO:**
- ✅ Use `text-foreground` for all body text
- ✅ Use Tailwind utility classes directly (no custom CSS)
- ✅ Use brand tokens for CTAs (`bg-brand-gold`)
- ✅ Stack responsive utilities: `flex flex-col md:flex-row`
- ✅ Use proper semantic HTML with shadcn wrappers
- ✅ Apply proper spacing: `p-4`, `gap-4`, `mb-6`

**DON'T:**
- ❌ Use pure black (#000000) - use `text-foreground`
- ❌ Create custom components - use shadcn primitives
- ❌ Use hardcoded colors - use Tailwind classes
- ❌ Mix inline styles with class-based Tailwind
- ❌ Ignore focus states and a11y
- ❌ Use deprecated shadcn components without checking COMPONENTS.md
