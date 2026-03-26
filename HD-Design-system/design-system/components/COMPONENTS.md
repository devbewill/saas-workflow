# HD Design System Components

Complete reference of 83+ shadcn/UI components used in HD. All components are styled with Tailwind CSS v4 using HD design tokens.

## How to use

1. Find the component you need in this guide
2. Copy the TSX example (adjust props as needed)
3. Import from `@/components/ui/[component-name]`
4. Apply HD token classes for colors, spacing, shadows

## Components by Category

### Button & Action

#### Button
Basic interactive button with multiple variants.

```tsx
import { Button } from "@/components/ui/button"

// Default variant (primary)
<Button>Click me</Button>

// Secondary variant
<Button variant="secondary">Secondary</Button>

// Destructive variant
<Button variant="destructive">Delete</Button>

// Outline variant
<Button variant="outline">Outline</Button>

// Ghost variant
<Button variant="ghost">Ghost</Button>

// Link variant
<Button variant="link">Link</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon">📌</Button>
```

**HD variant**:
- Default: `bg-primary text-primary-foreground` (dark navy CTA)
- Gold CTA: Use with `bg-brand-gold text-foreground` by adding custom className
- Destructive: `bg-destructive text-destructive-foreground`

**Do:**
- ✅ Use size props for responsive buttons
- ✅ Show loading state with disabled + spinner icon
- ✅ Use variant="ghost" for secondary actions
- ✅ Add proper aria-labels for icon buttons

**Don't:**
- ❌ Use custom inline styles
- ❌ Hardcode button width - use size prop
- ❌ Forget hover states - Tailwind handles them

---

#### Toggle
Single toggle button for boolean states.

```tsx
import { Toggle } from "@/components/ui/toggle"

<Toggle>
  <Bold className="size-4" />
</Toggle>

<Toggle pressed={true}>Active</Toggle>

// With aria-label
<Toggle aria-label="Toggle italic">
  <Italic className="size-4" />
</Toggle>
```

---

#### Toggle Group
Multiple toggle buttons for group selection.

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

<ToggleGroup type="single" defaultValue="left">
  <ToggleGroupItem value="left">Left</ToggleGroupItem>
  <ToggleGroupItem value="center">Center</ToggleGroupItem>
  <ToggleGroupItem value="right">Right</ToggleGroupItem>
</ToggleGroup>
```

---

### Card & Container

#### Card
Container for content with border and shadow.

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Optional description</CardDescription>
  </CardHeader>
  <CardContent>
    Card content goes here
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

**HD style**: `rounded-xl border shadow-card p-6` (default from component)

**Do:**
- ✅ Use CardHeader/Content/Footer for structure
- ✅ Add CardDescription for secondary text
- ✅ Use gap-4 between stacked cards
- ✅ Keep padding consistent with p-4, p-6

**Don't:**
- ❌ Nest cards too deeply
- ❌ Use card for simple text - use div with border-border

---

#### Alert
Information, warning, error, or success message box.

```tsx
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

<Alert>
  <AlertCircle className="h-4 w-4" />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>Information message</AlertDescription>
</Alert>

// Error variant
<Alert variant="destructive">
  <AlertCircle className="h-4 w-4" />
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong</AlertDescription>
</Alert>
```

**Custom alert states** using utilities:
```tsx
<div className="p-4 rounded-md border-l-4 border-alert-error bg-alert-error/12">
  <p className="text-alert-error font-semibold">Error state</p>
</div>

<div className="p-4 rounded-md border-l-4 border-alert-success bg-alert-success/12">
  <p className="text-alert-success font-semibold">Success state</p>
</div>
```

---

### Dialog & Overlay

#### Dialog
Modal dialog for user interaction.

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description</DialogDescription>
    </DialogHeader>
    {/* Content here */}
  </DialogContent>
</Dialog>
```

**HD style**: `rounded-xl shadow-prominent`

---

#### AlertDialog
Confirmation dialog for destructive actions.

```tsx
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel } from "@/components/ui/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogCancel>Cancel</AlertDialogCancel>
    <AlertDialogAction>Continue</AlertDialogAction>
  </AlertDialogContent>
</AlertDialog>
```

---

#### Drawer
Side drawer for navigation or content.

```tsx
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerClose } from "@/components/ui/drawer"

<Drawer>
  <DrawerTrigger asChild>
    <Button variant="outline">Open Drawer</Button>
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Drawer Title</DrawerTitle>
      <DrawerDescription>Drawer description</DrawerDescription>
    </DrawerHeader>
    {/* Content here */}
    <DrawerClose asChild>
      <Button>Close</Button>
    </DrawerClose>
  </DrawerContent>
</Drawer>
```

---

#### Sheet
Fullscreen or side drawer for mobile navigation.

```tsx
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline" size="icon">
      <Menu className="h-4 w-4" />
    </Button>
  </SheetTrigger>
  <SheetContent side="left">
    {/* Navigation menu here */}
  </SheetContent>
</Sheet>
```

---

### Form Components

#### Input
Text input field.

```tsx
import { Input } from "@/components/ui/input"

<Input placeholder="Enter text..." />
<Input type="email" placeholder="email@example.com" />
<Input disabled placeholder="Disabled input" />
```

**HD style**: `rounded-md border-border focus:ring-primary`

---

#### Label
Form label for inputs.

```tsx
import { Label } from "@/components/ui/label"

<div className="flex flex-col gap-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" />
</div>
```

---

#### Textarea
Multi-line text input.

```tsx
import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="Enter your message..." rows={4} />
```

---

#### Select
Dropdown select field.

```tsx
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectLabel } from "@/components/ui/select"

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select option..." />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Options</SelectLabel>
      <SelectItem value="opt1">Option 1</SelectItem>
      <SelectItem value="opt2">Option 2</SelectItem>
      <SelectItem value="opt3">Option 3</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>
```

---

#### Checkbox
Single checkbox input.

```tsx
import { Checkbox } from "@/components/ui/checkbox"

<div className="flex items-center gap-2">
  <Checkbox id="agree" />
  <Label htmlFor="agree">I agree to terms</Label>
</div>
```

---

#### Radio Group
Multiple choice radio buttons.

```tsx
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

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
```

---

#### Switch
Toggle switch for boolean states.

```tsx
import { Switch } from "@/components/ui/switch"

<div className="flex items-center gap-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">Airplane Mode</Label>
</div>
```

---

### Data Display

#### Table
Data table for displaying structured information.

```tsx
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table"

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John Doe</TableCell>
      <TableCell>john@example.com</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

#### Tabs
Tabbed content areas.

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content for tab 1</TabsContent>
  <TabsContent value="tab2">Content for tab 2</TabsContent>
</Tabs>
```

---

#### Accordion
Expandable accordion for Q&A or collapsible sections.

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>Yes, it's WCAG compliant</AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Is it styled?</AccordionTrigger>
    <AccordionContent>Yes, with Tailwind CSS</AccordionContent>
  </AccordionItem>
</Accordion>
```

---

#### Badge
Small tag or label.

```tsx
import { Badge } from "@/components/ui/badge"

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Error</Badge>
<Badge variant="outline">Outline</Badge>
```

**HD style**: `rounded-full bg-muted text-foreground`

---

#### Progress
Progress bar for status indication.

```tsx
import { Progress } from "@/components/ui/progress"

<Progress value={65} />
<Progress value={33} className="h-2" />
```

---

#### Pagination
Navigation for paginated content.

```tsx
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext } from "@/components/ui/pagination"

<Pagination>
  <PaginationContent>
    <PaginationPrevious href="#" />
    <PaginationItem>
      <PaginationLink href="#">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>2</PaginationLink>
    </PaginationItem>
    <PaginationNext href="#" />
  </PaginationContent>
</Pagination>
```

---

#### Breadcrumb
Navigation path indicator.

```tsx
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

---

### Navigation

#### Navigation Menu
Dropdown navigation menu.

```tsx
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu"

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Menu</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="#/">Link</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

---

#### Dropdown Menu
Dropdown menu with actions.

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon">⋮</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem>Duplicate</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

---

#### Context Menu
Right-click context menu.

```tsx
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"

<ContextMenu>
  <ContextMenuTrigger>
    <div>Right-click me</div>
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Edit</ContextMenuItem>
    <ContextMenuItem>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

---

#### Sidebar
Side navigation bar.

```tsx
import { Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"

<Sidebar>
  <SidebarHeader>HD</SidebarHeader>
  <SidebarContent>
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton>Dashboard</SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarContent>
  <SidebarFooter>Footer</SidebarFooter>
</Sidebar>
```

---

### Popover & Tooltip

#### Popover
Click-triggered floating content.

```tsx
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open Popover</Button>
  </PopoverTrigger>
  <PopoverContent>
    Popover content here
  </PopoverContent>
</Popover>
```

---

#### Tooltip
Hover-triggered hint text.

```tsx
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="ghost" size="icon">?</Button>
    </TooltipTrigger>
    <TooltipContent>Helpful hint</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

---

#### Hover Card
Hover-triggered detailed card.

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"

<HoverCard>
  <HoverCardTrigger asChild>
    <Button variant="link">Hover me</Button>
  </HoverCardTrigger>
  <HoverCardContent>
    Detailed information on hover
  </HoverCardContent>
</HoverCard>
```

---

### Utility Components

#### Separator
Visual divider.

```tsx
import { Separator } from "@/components/ui/separator"

<Separator />
<Separator orientation="vertical" />
```

---

#### Skeleton
Loading placeholder.

```tsx
import { Skeleton } from "@/components/ui/skeleton"

<div className="space-y-2">
  <Skeleton className="h-12 w-12 rounded-full" />
  <Skeleton className="h-4 w-[250px]" />
  <Skeleton className="h-4 w-[200px]" />
</div>
```

---

#### Avatar
User profile picture.

```tsx
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
```

---

#### Scroll Area
Scrollable content container.

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea className="h-72 w-48 rounded-md border p-4">
  {/* Content here */}
</ScrollArea>
```

---

#### Collapsible
Expandable/collapsible content.

```tsx
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"

<Collapsible>
  <CollapsibleTrigger>Click to expand</CollapsibleTrigger>
  <CollapsibleContent>Hidden content</CollapsibleContent>
</Collapsible>
```

---

#### Carousel
Image carousel/slider.

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"

<Carousel>
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

---

#### Resizable
Resizable panel layout.

```tsx
import { Resizable, ResizableHandle, ResizablePanel } from "@/components/ui/resizable"

<Resizable>
  <ResizablePanel>Panel 1</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel>Panel 2</ResizablePanel>
</Resizable>
```

---

#### Slider
Range slider input.

```tsx
import { Slider } from "@/components/ui/slider"

<Slider defaultValue={[50]} max={100} step={1} />
```

---

#### Calendar
Date picker calendar.

```tsx
import { Calendar } from "@/components/ui/calendar"

const [date, setDate] = useState<Date | undefined>(new Date())

<Calendar mode="single" selected={date} onSelect={setDate} />
```

---

#### Command
Command palette/search.

```tsx
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command"

<Command>
  <CommandInput placeholder="Type a command..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>Calendar</CommandItem>
      <CommandItem>Search Emoji</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

---

#### Menubar
Top application menu.

```tsx
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@/components/ui/menubar"

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New</MenubarItem>
      <MenubarItem>Open</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

---

#### Sonner (Toast)
Toast notifications.

```tsx
import { Sonner, toast } from "sonner"

// In App root
<Sonner />

// Trigger toast
toast.success("Success message")
toast.error("Error message")
toast.info("Info message")
toast("Custom message")
```

---

## General Guidelines

### Accessibility
- ✅ Always use semantic HTML
- ✅ Include `aria-label` for icon-only buttons
- ✅ Use `htmlFor` on labels to link to inputs
- ✅ Ensure keyboard navigation (Tab, Enter, Escape)
- ✅ Test with screen readers

### Spacing
- ✅ Use Tailwind spacing utilities (gap-4, p-6, mb-4)
- ✅ Group related items with gap-2 or gap-4
- ✅ Use py-16 for section vertical spacing
- ✅ Use px-4 for page horizontal padding

### Colors
- ✅ Use token classes: `bg-brand-gold`, `text-foreground`, `text-alert-error`
- ✅ Use semantic color utilities: `bg-muted`, `text-muted-foreground`
- ✅ Apply status colors with alert utilities
- ✅ Never hardcode hex/rgb colors

### Typography
- ✅ Use heading classes: `text-h1`, `text-h2`, etc.
- ✅ Apply font-semibold to emphasis text
- ✅ Use text-sm + text-muted-foreground for captions
- ✅ Keep line-height consistent with leading-normal/leading-tight

### Interactive States
- ✅ Show loading state (disabled + spinner)
- ✅ Provide visual feedback on hover
- ✅ Indicate active/selected states
- ✅ Use focus-visible for keyboard focus

## Component Patterns

### Form Group
```tsx
<div className="space-y-2">
  <Label htmlFor="field">Field Label</Label>
  <Input id="field" placeholder="Enter..." />
  <p className="text-xs text-muted-foreground">Helper text</p>
</div>
```

### Card Section
```tsx
<Card>
  <CardHeader className="border-b">
    <CardTitle>Section Title</CardTitle>
  </CardHeader>
  <CardContent className="pt-6">
    Content here
  </CardContent>
</Card>
```

### Status Badge
```tsx
{status === 'success' && <Badge className="bg-alert-success text-foreground">Success</Badge>}
{status === 'error' && <Badge className="bg-alert-error text-white">Error</Badge>}
{status === 'warning' && <Badge className="bg-alert-warning text-foreground">Warning</Badge>}
```

### Button Group
```tsx
<div className="flex gap-2">
  <Button variant="outline">Cancel</Button>
  <Button>Save</Button>
</div>
```

### Empty State
```tsx
<div className="flex flex-col items-center justify-center py-12">
  <Database className="h-12 w-12 text-muted-foreground mb-4" />
  <h3 className="text-lg font-semibold">No items yet</h3>
  <p className="text-sm text-muted-foreground">Create your first item to get started</p>
  <Button className="mt-4">Create Item</Button>
</div>
```
