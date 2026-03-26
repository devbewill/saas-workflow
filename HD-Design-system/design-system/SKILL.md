---
name: hd-design-system
description: "HD Design System. Use this skill whenever you need to generate UI, components, pages, or styling for this project. Uses shadcn/UI + Tailwind CSS v4 with custom HD theme tokens."
---

# HD Design System

**Aesthetic direction**: Modern, professional design for a property management platform. Navy-dominant palette with gold accents for CTAs. Rounded shapes (rounded-md/rounded-xl), clean typography using system fonts (Inter), semantic color system with brand + status colors.

**Tech stack**: shadcn/UI + Tailwind CSS v4 + TypeScript + React

## How to use this design system

1. Read `design-system/tailwind/theme.ts` for the complete token configuration
2. Read `design-system/components/COMPONENTS.md` for 83+ components with TSX examples
3. Read `design-system/rules/RULES.md` for layout, Tailwind, and shadcn/UI rules
4. **ALWAYS** follow the do/don't rules

## Component Decision Tree

| I need... | Use this shadcn component | HD variant |
|-----------|--------------------------|----------------|
| A call-to-action | `<Button>` | `bg-brand-gold text-foreground rounded-md` |
| A primary button | `<Button variant="default">` | `bg-primary text-primary-foreground` |
| A secondary button | `<Button variant="secondary">` | `bg-secondary text-secondary-foreground` |
| A destructive action | `<Button variant="destructive">` | `bg-destructive text-destructive-foreground` |
| A text link | `<Button variant="link">` | `text-primary underline` |
| A ghost button | `<Button variant="ghost">` | `hover:bg-accent` |
| A content container | `<Card>` | `rounded-xl border shadow-card p-6` |
| A popup/modal | `<Dialog>` | `rounded-xl shadow-prominent` |
| A dropdown menu | `<DropdownMenu>` | `rounded-md shadow-elevated` |
| A side drawer | `<Sheet>` | `rounded-xl` |
| Expandable Q&A sections | `<Accordion>` | `border-border` |
| Tabbed content areas | `<Tabs>` | `bg-muted rounded-md` |
| Navigation menu | `<NavigationMenu>` | Desktop dropdowns |
| Mobile menu | `<Sheet>` | Side drawer |
| Breadcrumb navigation | `<Breadcrumb>` | `text-muted-foreground` |
| Text form input | `<Input>` | `rounded-md border-border focus:ring-primary` |
| Select dropdown | `<Select>` | `rounded-md border-border focus:ring-primary` |
| Checkbox | `<Checkbox>` | `rounded-sm border-border checked:bg-primary` |
| Radio button | `<RadioGroup>` | `border-border checked:bg-primary` |
| Text area | `<Textarea>` | `rounded-md border-border focus:ring-primary` |
| Toggle switch | `<Switch>` | `data-state checked colors` |
| Toggle button group | `<ToggleGroup>` | `rounded-md bg-muted` |
| Data table | `<Table>` | `border-border` |
| Pagination | `<Pagination>` | `rounded-md border-border` |
| Labels/badges/tags | `<Badge>` | `rounded-full bg-muted text-foreground` |
| Divider/separator | `<Separator>` | `bg-border` |
| Notifications/toasts | `<Sonner>` / `.toast-*` | `.toast-base` + variant |
| Error/success/warning | Status utilities | `.text-alert-error`, `.bg-alert-success`, etc. |
| Progress indicator | `<Progress>` | `bg-muted progress-primary` |
| Alert boxes | `<Alert>` | `border-l-alert-error bg-alert-error/12` |
| Confirmation dialog | `<AlertDialog>` | `rounded-xl shadow-prominent` |
| Tooltip | `<Tooltip>` | `rounded-md shadow-elevated` |
| Popover | `<Popover>` | `rounded-md shadow-elevated` |
| Hover card | `<HoverCard>` | `rounded-md shadow-elevated` |
| Context menu | `<ContextMenu>` | `rounded-md shadow-elevated` |
| Command palette | `<Command>` | `rounded-md` |
| Carousel/slider | `<Carousel>` | responsive layout |
| Sidebar navigation | `<Sidebar>` | `bg-sidebar text-sidebar-foreground` |
| User avatar | `<Avatar>` | `rounded-full border-border` |
| Loading skeleton | `<Skeleton>` | `bg-muted rounded-md` |
| Aspect ratio container | `<AspectRatio>` | `aspect-video` / `aspect-square` |
| Collapsible content | `<Collapsible>` | `border-border rounded-md` |
| Resizable panels | `<Resizable>` | `resize-x` / `resize-y` |
| Scrollable area | `<ScrollArea>` | `overflow-hidden rounded-md` |

## Quick Token Reference

### Colors

**Brand**:
- Gold: `bg-brand-gold` / `text-brand-gold` (hsl(43 96% 56%)) | CTAs, highlights
- Navy: `bg-brand-navy` / `text-brand-navy` (hsl(220 65% 20%)) | Primary, headings
- Navy Dark: `bg-brand-navy-dark` (hsl(220 70% 12%)) | Darker sections

**Semantic**:
- Primary: `bg-primary` (dark navy, hsl(218 57% 27%)) | Buttons, interactive
- Text: `text-foreground` (brand black, hsl(220 65% 12%)) | Body text (never #000)
- Muted: `bg-muted` / `text-muted-foreground` | Secondary, labels
- Destructive: `bg-destructive` (red, hsl(0 72% 51%)) | Errors, alerts
- Border: `border` / `border-border` (light grey) | Separators

**Status/Alerts**:
- Error: `text-alert-error` / `bg-alert-error` (hsl(0 72% 51%))
- Warning: `text-alert-warning` / `bg-alert-warning` (hsl(43 96% 56%))
- Success: `text-alert-success` / `bg-alert-success` (hsl(152 60% 40%))
- Info: `text-alert-info` / `bg-alert-info` (hsl(210 70% 50%))

### Typography

| Element | Classes |
|---------|---------|
| H1 | `text-3xl font-bold leading-tight` |
| H2 | `text-2xl font-bold leading-snug` |
| H3 | `text-xl font-semibold` |
| H4/H5 | `text-lg font-semibold` |
| Body | `text-base text-foreground leading-normal` |
| Small | `text-sm text-muted-foreground` |
| Label | `text-sm font-medium` |
| Caption | `text-xs text-muted-foreground` |

### Spacing & Radius

| Element | Classes |
|---------|---------|
| Card | `rounded-xl border shadow-card p-6` |
| Button | `rounded-md px-4 py-2` |
| Input | `rounded-md border px-3 py-2` |
| Badge | `rounded-full px-3 py-1` |
| Section | `py-16 max-w-7xl mx-auto px-4` |
| Container | `max-w-6xl mx-auto` |

### Shadows

| Name | Class | When |
|------|-------|------|
| Card | `shadow-card` | Light elevation, cards, inputs |
| Elevated | `shadow-elevated` | Medium elevation, dropdowns, popovers |
| Prominent | `shadow-prominent` | High elevation, modals, important elements |

## File Reference

- `design-system/tailwind/theme.ts` - Complete Tailwind theme config
- `design-system/tokens/` - Raw token values in JSON (colors, typography, spacing, shadows)
- `design-system/components/COMPONENTS.md` - 83+ components with TSX examples
- `design-system/rules/RULES.md` - Layout patterns, Tailwind/shadcn rules, accessibility
- `.claude/CLAUDE.md` - Full instructions loaded auto by Claude Code
