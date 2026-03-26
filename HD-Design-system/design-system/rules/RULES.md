# HD Design System - Rules & Patterns

Comprehensive styling rules, layout patterns, and best practices for building consistent UIs with HD design tokens.

## Layout Patterns

### Full-Width Container
Recommended for section-level layouts.

```tsx
<div className="w-full bg-background">
  <div className="max-w-7xl mx-auto px-4 py-16">
    {/* Content */}
  </div>
</div>
```

### Card Grid
Responsive grid layout for card collections.

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
  <Card>Item 3</Card>
</div>
```

### Sidebar Layout
Two-column layout with sidebar navigation.

```tsx
<div className="flex h-screen">
  <Sidebar className="w-64 border-r" />
  <main className="flex-1 overflow-auto">
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Main content */}
    </div>
  </main>
</div>
```

### Two-Column Section
Equal-width two-column layout.

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div>{/* Left column */}</div>
  <div>{/* Right column */}</div>
</div>
```

### Split Panel
Resizable two-panel layout.

```tsx
<Resizable>
  <ResizablePanel minSize={30}>
    {/* Left panel */}
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel minSize={30}>
    {/* Right panel */}
  </ResizablePanel>
</Resizable>
```

## Spacing Patterns

### Component Spacing
**Between inline elements**: `gap-2` (8px)
**Between form fields**: `gap-3` (12px) or `gap-4` (16px)
**Between cards**: `gap-6` (24px)
**Between sections**: `gap-12` (48px) or `py-16` (64px)

### Card/Section Padding
**Compact**: `p-4` (16px)
**Standard**: `p-6` (24px)
**Spacious**: `p-8` (32px)

### Text Spacing
**Between headings and text**: `mb-2` (8px)
**Between paragraphs**: `mb-4` (16px)
**Between text and images**: `my-6` (24px)

### Section Spacing (full-width)
```tsx
<div className="py-16 px-4">           {/* Standard section */}
<div className="py-24 px-4">           {/* Large section */}
<div className="py-8 px-4">            {/* Compact section */}
```

## Tailwind CSS Rules

### Utility-First Approach
Always use Tailwind utilities instead of custom CSS.

```tsx
// ✅ DO THIS
<div className="flex items-center justify-between p-4 rounded-lg border bg-card">
  <h3 className="text-lg font-semibold text-foreground">Title</h3>
  <Button>Action</Button>
</div>

// ❌ DON'T DO THIS
<div style={{
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '16px',
  borderRadius: '8px',
  border: '1px solid #e8e9ed',
  backgroundColor: '#ffffff'
}}>
  {/* ... */}
</div>
```

### Responsive Classes
Use breakpoint prefixes for responsive design.

```tsx
// Mobile-first
<div className="
  flex flex-col gap-4           // Mobile: column layout
  md:flex-row md:gap-6          // Tablet: row layout
  lg:gap-8                       // Desktop: more gap
">
  {/* Content */}
</div>

// Font sizes
<h2 className="text-2xl md:text-3xl lg:text-4xl">Responsive Heading</h2>

// Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Cards */}
</div>
```

### Dark Mode
Apply dark mode classes with `.dark` class on root element.

```tsx
<div className="bg-background dark:bg-background text-foreground dark:text-foreground">
  {/* Uses CSS variables that change in dark mode */}
</div>

// Specific dark overrides
<div className="bg-white dark:bg-slate-950">
  {/* Override for specific element */}
</div>
```

### Conditional Classes
Use `cn()` utility from `@/lib/utils` for conditional styling.

```tsx
import { cn } from "@/lib/utils"

function MyComponent({ isActive }) {
  return (
    <div className={cn(
      "p-4 rounded-lg border",
      isActive && "bg-blue-100 border-blue-500",
      !isActive && "bg-gray-100 border-gray-300"
    )}>
      {/* Content */}
    </div>
  )
}
```

## Color Rules

### Never Use
❌ Pure black (#000000) — use `text-foreground` (hsl(220 65% 12%))
❌ Pure white (#ffffff) on white — use `bg-background` or `bg-card`
❌ Hardcoded hex/rgb colors — use Tailwind classes

### Always Use
✅ Brand colors for CTAs: `bg-brand-gold`, `text-brand-gold`
✅ Semantic colors: `bg-primary`, `text-foreground`, `text-muted-foreground`
✅ Alert utilities: `bg-alert-error`, `text-alert-success`, etc.
✅ Tailwind token classes: `bg-card`, `border`, `ring`

### Color Combinations
**Primary action**: `bg-primary text-primary-foreground` (dark navy on white)
**Secondary action**: `bg-secondary text-secondary-foreground`
**Destructive**: `bg-destructive text-destructive-foreground` (red on white)
**Outline**: `border bg-background text-foreground hover:bg-muted`
**Ghost**: `hover:bg-muted hover:text-muted-foreground`
**Text/Link**: `text-primary hover:underline`

### Alert/Status States
```tsx
// Error state
<div className="text-alert-error">Error message</div>
<div className="bg-alert-error/12 border border-alert-error rounded-md p-3">
  Error box
</div>

// Success state
<div className="text-alert-success">Success message</div>

// Warning state
<div className="text-alert-warning">Warning message</div>

// Info state
<div className="text-alert-info">Info message</div>
```

## Typography Rules

### Heading Hierarchy
- **H1** (`text-5xl font-bold leading-tight`): Page title, hero heading
- **H2** (`text-4xl font-bold leading-snug`): Section title, major heading
- **H3** (`text-3xl font-bold leading-snug`): Subsection title
- **H4** (`text-2xl font-semibold leading-snug`): Card title, component heading
- **H5** (`text-xl font-semibold`): Label, small heading
- **Body** (`text-base leading-normal`): Standard paragraph text
- **Small** (`text-sm text-muted-foreground`): Secondary text, descriptions
- **Label** (`text-sm font-medium`): Form labels, badge text
- **Caption** (`text-xs text-muted-foreground`): Captions, helper text

### Text Styling
**Emphasis**: Use `font-semibold` (600) or `font-bold` (700) instead of `<em>`
**Strong**: Use `font-bold` (700) instead of `<strong>`
**Muted**: Use `text-muted-foreground` for secondary text
**Uppercase**: Use `uppercase tracking-wide` for small caps

### Line Length
Keep text readable by limiting line length:
```tsx
<div className="max-w-2xl">
  <p>Reading this text should be comfortable on any screen...</p>
</div>
```

## Focus & Interaction States

### Focus Ring
All interactive elements should have visible focus ring.

```tsx
// Automatic via Tailwind base
outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:border-ring

// Or explicit
<button className="outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary">
  Click me
</button>
```

### Hover States
Provide visual feedback on hover.

```tsx
// Button hover
<Button className="hover:bg-primary/90">
  Hover changes opacity
</Button>

// Card hover
<Card className="hover:shadow-elevated hover:cursor-pointer transition-shadow">
  Hover raises shadow
</Card>

// Text link hover
<a className="text-primary hover:underline">Link</a>
```

### Active/Selected States
Indicate selected or active items.

```tsx
// Tab active state
<TabsTrigger value="tab1" className="data-[state=active]:border-b-primary">
  Tab 1
</TabsTrigger>

// Menu item active
<SidebarMenuButton isActive className="bg-brand-gold text-foreground">
  Active Menu
</SidebarMenuButton>

// Badge selected
<Badge className={cn(
  "cursor-pointer",
  isSelected && "bg-brand-gold text-foreground"
)}>
  Toggle me
</Badge>
```

### Disabled States
Indicate disabled/non-interactive elements.

```tsx
<Button disabled className="opacity-50 cursor-not-allowed">
  Disabled Button
</Button>

<Input disabled className="bg-muted" />

// Custom disabled
<div className="opacity-50 pointer-events-none">
  Disabled content
</div>
```

### Loading States
Show loading indication without replacing content.

```tsx
<Button disabled>
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  Loading...
</Button>

// Skeleton loader
<div className="space-y-2">
  <Skeleton className="h-4 w-[250px]" />
  <Skeleton className="h-4 w-[200px]" />
</div>
```

## Shadcn/UI Rules

### Import Path
Always import from `@/components/ui/` not from installed package.

```tsx
// ✅ DO THIS
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

// ❌ DON'T DO THIS
import { Button } from "shadcn-ui/components/ui/button"
import Button from "@/lib/shadcn/button"
```

### Component Composition
Use provided sub-components for proper structure.

```tsx
// ✅ DO THIS
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>

// ❌ DON'T DO THIS
<div className="rounded-xl border shadow-card p-6">
  <h2>Title</h2>
  <p>Content</p>
</div>
```

### asChild Pattern
Use `asChild` to render different elements while preserving styling.

```tsx
// Render button as link
<Button asChild>
  <a href="/page">Navigate</a>
</Button>

// Render dialog trigger as custom button
<DialogTrigger asChild>
  <Button variant="outline">Open</Button>
</DialogTrigger>
```

### Uncontrolled vs Controlled
Use component's default behavior when possible.

```tsx
// ✅ Uncontrolled (preferred)
<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
  </TabsList>
</Tabs>

// Controlled (only when needed)
const [value, setValue] = useState("tab1")
<Tabs value={value} onValueChange={setValue}>
  {/* ... */}
</Tabs>
```

## Accessibility Rules

### Semantic HTML
Always use semantic elements for structure.

```tsx
// ✅ DO THIS
<button>Click me</button>
<a href="/link">Link</a>
<label htmlFor="input">Label</label>
<nav>{/* Navigation */}</nav>
<main>{/* Main content */}</main>
<section>{/* Section */}</section>

// ❌ DON'T DO THIS
<div onClick={handleClick} role="button">Click me</div>
<div onClick={() => navigate('/link')}>Link</div>
<div>Label</div>
```

### ARIA Labels
Provide context for screen readers.

```tsx
// Icon buttons
<Button size="icon" aria-label="Search">
  <Search className="h-4 w-4" />
</Button>

// Navigation
<nav aria-label="Main navigation">
  {/* Menu items */}
</nav>

// Live regions for updates
<div role="status" aria-live="polite">
  3 items updated
</div>

// Descriptions
<Dialog>
  <DialogContent>
    <DialogDescription>
      This description is read by screen readers
    </DialogDescription>
  </DialogContent>
</Dialog>
```

### Label Association
All form inputs must have associated labels.

```tsx
// ✅ DO THIS
<label htmlFor="email">Email</label>
<input id="email" type="email" />

// With shadcn Label
<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />

// ❌ DON'T DO THIS
<p>Email:</p>
<input type="email" />
```

### Keyboard Navigation
All interactive elements must be keyboard accessible.

```tsx
// ✅ Properly accessible
<button onClick={handleClick}>Action</button>

// ✅ Custom with proper role
<div role="button" tabIndex={0} onClick={handleClick} onKeyDown={handleKeyDown}>
  Custom button
</div>

// ❌ Not keyboard accessible
<div onClick={handleClick} className="cursor-pointer">
  Not a real button
</div>
```

### Color Contrast
Ensure sufficient contrast for readability.

- Primary text: min 4.5:1 (WCAG AA)
- Large text (18+pt): min 3:1 (WCAG AA)
- Icon/focus: min 3:1 (WCAG AA)

HD palette already meets these standards.

### Alt Text
Always provide alt text for images.

```tsx
<img src="/image.jpg" alt="Descriptive alt text" />
<Avatar>
  <AvatarImage src="/profile.jpg" alt="John Doe" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>
```

## Form Patterns

### Simple Form Group
```tsx
<form className="space-y-4">
  <div className="space-y-2">
    <Label htmlFor="name">Name</Label>
    <Input id="name" placeholder="Your name" />
  </div>

  <div className="space-y-2">
    <Label htmlFor="email">Email</Label>
    <Input id="email" type="email" placeholder="email@example.com" />
  </div>

  <Button type="submit" className="w-full">
    Submit
  </Button>
</form>
```

### Form with Validation
```tsx
<form className="space-y-4">
  <div className="space-y-2">
    <Label htmlFor="email">Email</Label>
    <Input
      id="email"
      type="email"
      aria-invalid={!!error}
      className={error && "border-destructive focus-visible:ring-destructive"}
    />
    {error && <p className="text-xs text-destructive">{error}</p>}
  </div>

  <Button type="submit">Submit</Button>
</form>
```

### Radio/Checkbox Groups
```tsx
<fieldset className="space-y-3">
  <legend className="text-sm font-medium">Choose option:</legend>

  <RadioGroup defaultValue="option1">
    <div className="flex items-center gap-2">
      <RadioGroupItem value="option1" id="option1" />
      <Label htmlFor="option1">Option 1</Label>
    </div>
    <div className="flex items-center gap-2">
      <RadioGroupItem value="option2" id="option2" />
      <Label htmlFor="option2">Option 2</Label>
    </div>
  </RadioGroup>
</fieldset>
```

### Select/Dropdown
```tsx
<div className="space-y-2">
  <Label htmlFor="select">Choose item:</Label>
  <Select>
    <SelectTrigger id="select">
      <SelectValue placeholder="Select..." />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="opt1">Option 1</SelectItem>
      <SelectItem value="opt2">Option 2</SelectItem>
    </SelectContent>
  </Select>
</div>
```

## Common Patterns

### Card with Header & Action
```tsx
<Card>
  <CardHeader className="flex flex-row items-center justify-between border-b">
    <div>
      <CardTitle>Title</CardTitle>
      <CardDescription>Subtitle</CardDescription>
    </div>
    <Button variant="ghost" size="icon">
      <MoreVertical className="h-4 w-4" />
    </Button>
  </CardHeader>
  <CardContent className="pt-6">
    Content goes here
  </CardContent>
</Card>
```

### Empty State
```tsx
<div className="flex flex-col items-center justify-center py-12 text-center">
  <Database className="h-12 w-12 text-muted-foreground mb-4" />
  <h3 className="text-lg font-semibold">No items</h3>
  <p className="text-sm text-muted-foreground">Start by creating your first item</p>
  <Button className="mt-4">Create Item</Button>
</div>
```

### Confirmation Dialog
```tsx
<AlertDialog open={isOpen} onOpenChange={setIsOpen}>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction onClick={handleConfirm} className="bg-destructive">
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

### Data Table with Actions
```tsx
<Card>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Email</TableHead>
        <TableHead className="w-12">Actions</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {items.map((item) => (
        <TableRow key={item.id}>
          <TableCell>{item.name}</TableCell>
          <TableCell>{item.email}</TableCell>
          <TableCell>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</Card>
```

## Performance Tips

### Responsive Images
```tsx
<img
  src="/image.jpg"
  srcSet="/image-sm.jpg 640w, /image-lg.jpg 1280w"
  sizes="(max-width: 640px) 100vw, 50vw"
  alt="Description"
/>
```

### Lazy Loading
```tsx
<img src="/image.jpg" alt="Description" loading="lazy" />
```

### CSS Containment
Use containment for heavy components.

```tsx
<div className="container-type:inline-size">
  {/* Complex component */}
</div>
```

## Summary

Remember:
- Use Tailwind utilities, not custom CSS
- Use shadcn components, not DIVs
- Use token classes, not hardcoded colors
- Use semantic HTML, not divs
- Use responsive classes for mobile-first
- Test focus, hover, and disabled states
- Ensure accessibility (ARIA, labels, keyboard)
- Keep spacing consistent throughout
