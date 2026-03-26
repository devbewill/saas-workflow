# HD Design System - Quick Index

Welcome to the HD Design System! This is your complete reference for building consistent, accessible UIs for the HD platform.

## 📚 Getting Started

1. **First time?** Start with `README.md` for overview
2. **For Claude Code?** Copy `.claude/CLAUDE.md` to your root (auto-loaded each session)
3. **Want rules?** Check `design-system/SKILL.md` for quick reference

## 📂 File Structure

```
HD-Design-system/
├── README.md                              # Overview & how to use
├── INDEX.md                               # This file
├── .claude/
│   └── CLAUDE.md                          # ⭐ Auto-loaded by Claude Code
└── design-system/
    ├── SKILL.md                           # Quick reference & decision tree
    ├── tailwind/
    │   └── theme.ts                       # Tailwind config + CSS vars
    ├── tokens/
    │   ├── colors.json                    # 30+ colors with usage
    │   ├── typography.json                # Font system
    │   ├── spacing.json                   # Spacing scale + radius
    │   └── shadows.json                   # Shadow definitions
    ├── components/
    │   └── COMPONENTS.md                  # 83+ components + examples
    └── rules/
        └── RULES.md                       # Layout patterns & do/don'ts
```

## 🎯 Quick Links by Task

### "I need to build a new page/component"
1. Read `.claude/CLAUDE.md` (loaded auto)
2. Reference `design-system/SKILL.md` for component decision tree
3. Use `design-system/components/COMPONENTS.md` for TSX examples
4. Follow `design-system/rules/RULES.md` for layout & spacing

### "I need to understand the HD colors"
→ `design-system/tokens/colors.json` + `.claude/CLAUDE.md` (Key tokens section)

### "I need to style a form"
→ `design-system/rules/RULES.md` (Form Patterns) + `design-system/components/COMPONENTS.md` (Form section)

### "I need layout patterns"
→ `design-system/rules/RULES.md` (Layout Patterns section)

### "I need to check accessibility rules"
→ `design-system/rules/RULES.md` (Accessibility Rules section)

### "I need shadcn component examples"
→ `design-system/components/COMPONENTS.md` (83+ components with code)

### "I need spacing/typography reference"
→ `design-system/tokens/typography.json` + `design-system/tokens/spacing.json`

## 🎨 Design System Overview (HD)

### Brand Colors (HD Palette)
- **Brand Gold** (hsl(43 96% 56%)): CTAs, highlights
- **Brand Navy** (hsl(220 65% 20%)): Primary text, headings
- **Brand Navy Dark** (hsl(220 70% 12%)): Footer, dark sections

### Component Categories (83+ total)
- **Button & Action**: Button, Toggle, Toggle Group
- **Card & Container**: Card, Alert, Alert Dialog
- **Dialog & Overlay**: Dialog, Drawer, Sheet
- **Form Components**: Input, Select, Checkbox, Radio, Textarea, etc.
- **Data Display**: Table, Tabs, Accordion, Badge, Pagination
- **Navigation**: Sidebar, Navigation Menu, Dropdown Menu, Breadcrumb
- **Popover & Tooltip**: Popover, Tooltip, Hover Card
- **Utility**: Separator, Skeleton, Avatar, Scroll Area, etc.

### Key Rules
✅ DO:
- Use Tailwind utilities, not custom CSS
- Use shadcn components, not DIVs
- Use token classes (`bg-brand-gold`, `text-foreground`)
- Use semantic HTML
- Test focus, hover, disabled states

❌ DON'T:
- Use pure black (#000) - use `text-foreground`
- Hardcode colors - use Tailwind classes
- Create custom components - use shadcn
- Use inline styles - use class-based Tailwind
- Forget accessibility (ARIA, labels, keyboard)

## 🚀 Setup Instructions

### Copy to your project

```bash
# From your project root
cp -r HD-Design-system/.claude/ ./
cp -r HD-Design-system/design-system/ ./
```

### For Claude Code
The `.claude/CLAUDE.md` file is automatically loaded by Claude Code at the start of each conversation. No additional setup needed!

### For Tailwind Config
Your current project already has Tailwind v4 configured. The tokens are defined in `src/index.css` with CSS variables. Reference `design-system/tailwind/theme.ts` for additional customization.

## 📖 Reading Guide

**For quick answers**, use this priority:
1. `.claude/CLAUDE.md` - Quick token reference + component decision tree
2. `design-system/SKILL.md` - Extended decision tree + file references
3. `design-system/rules/RULES.md` - Detailed rules & patterns
4. `design-system/tokens/*.json` - Raw token values
5. `design-system/components/COMPONENTS.md` - Full component library

**For thorough understanding**, read in order:
1. README.md (this overview)
2. `.claude/CLAUDE.md` (critical rules)
3. `design-system/rules/RULES.md` (patterns & guidelines)
4. `design-system/components/COMPONENTS.md` (all components)
5. Specific `design-system/tokens/*.json` files as needed

## 🎓 Learning Resources

- **Tailwind CSS docs**: https://tailwindcss.com
- **shadcn/UI docs**: https://ui.shadcn.com
- **Radix UI docs**: https://www.radix-ui.com (underlying primitives)
- **Web Accessibility**: https://www.w3.org/WAI/

## 💡 Examples

### Simple Button
```tsx
import { Button } from "@/components/ui/button"
<Button>Click me</Button>  // Primary button with dark navy
<Button variant="ghost">Ghost</Button>  // Subtle button
```

### Card with Content
```tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>Your content here</CardContent>
</Card>
```

### Form Group
```tsx
<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="Enter email..." />
  <p className="text-xs text-muted-foreground">Helper text</p>
</div>
```

### Responsive Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Cards or items */}
</div>
```

### Alert/Status
```tsx
<div className="text-alert-error">Error message</div>
<div className="bg-alert-success/12 border border-alert-success rounded-md p-3">
  Success message
</div>
```

## 🔄 Design System Updates

When the design system is updated:
1. New components are added to `design-system/components/COMPONENTS.md`
2. New tokens are added to `design-system/tokens/*.json`
3. New patterns are added to `design-system/rules/RULES.md`
4. Key changes are summarized in `.claude/CLAUDE.md`

Always check for updates when starting new work!

## ❓ FAQ

**Q: Can I customize the design system?**
A: Yes! Extend `design-system/tailwind/theme.ts` and add custom CSS variables in `src/index.css`

**Q: What if I need a component not in the library?**
A: Check `design-system/components/COMPONENTS.md` first (83+ components). If truly missing, create a custom component following the patterns in `design-system/rules/RULES.md`

**Q: How do I handle dark mode?**
A: All colors use CSS variables that change with `.dark` class on root. No additional configuration needed!

**Q: What about responsive design?**
A: Use Tailwind breakpoint prefixes: `md:` for tablet, `lg:` for desktop. Start with mobile-first approach.

**Q: Where do I find accessibility guidelines?**
A: See `design-system/rules/RULES.md` - Accessibility Rules section

## 📝 Notes

- **Color Contrast**: All HD colors meet WCAG AA standards
- **Font Stack**: Uses Inter (system font) for performance
- **Spacing Scale**: 8px-based (4px micro-spacing option)
- **Border Radius**: Standard 8px for most elements, 12px for cards
- **Shadows**: Navy-tinted for brand consistency

## 🙋 Questions?

Refer to the appropriate file:
- **"How do I...?"** → `.claude/CLAUDE.md` or `design-system/rules/RULES.md`
- **"Show me an example"** → `design-system/components/COMPONENTS.md`
- **"What colors do we have?"** → `design-system/tokens/colors.json`
- **"What's the spacing scale?"** → `design-system/tokens/spacing.json`

---

**Last updated**: March 26, 2026
**System version**: HD Design System v1.0
**Brand**: HD
**Based on**: Serenis Design System pattern
