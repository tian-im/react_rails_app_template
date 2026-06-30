export type CatalogEntry = {
  name: string;
  description: string;
  importPath: string;
};

export const uiComponents: CatalogEntry[] = [
  {
    name: "Aura",
    description:
      "Aura wrapper component with light effect, color, and size variants",
    importPath: "~/components/ui/Aura",
  },
  {
    name: "Button",
    description:
      "Button component with color, size, style, and loading variants",
    importPath: "~/components/ui/Button",
  },
  {
    name: "Calendar",
    description:
      "Calendar component with variant prop for Cally, React Day Picker, and Vanilla Calendar Pro styling",
    importPath: "~/components/ui/Calendar",
  },
  {
    name: "Checkbox",
    description: "Checkbox component with color and size variants",
    importPath: "~/components/ui/Checkbox",
  },
  {
    name: "Collapse",
    description:
      "Compound collapse component with Title and Content sub-components and arrow, plus, open, close modifier props",
    importPath: "~/components/ui/Collapse",
  },
  {
    name: "Fab",
    description:
      "Floating action button component with speed dial, flower layout, close, and main action sub-components",
    importPath: "~/components/ui/Fab",
  },
  {
    name: "Fieldset",
    description:
      "Compound fieldset component with Legend and Label sub-components",
    importPath: "~/components/ui/Fieldset",
  },
  {
    name: "FileInput",
    description: "File input component with color, size, and ghost variants",
    importPath: "~/components/ui/FileInput",
  },
  {
    name: "Footer",
    description:
      "Footer component with center, horizontal, vertical variants and Title sub-component for column headers",
    importPath: "~/components/ui/Footer",
  },
  {
    name: "FloatingLabel",
    description: "Floating label wrapper for input elements",
    importPath: "~/components/ui/FloatingLabel",
  },
  {
    name: "Input",
    description: "Input component with color, size, ghost, and plain variants",
    importPath: "~/components/ui/Input",
  },
  {
    name: "Label",
    description: "Label component that can render as span, p, label, or div",
    importPath: "~/components/ui/Label",
  },
  {
    name: "Link",
    description: "Link component with color and hover variants",
    importPath: "~/components/ui/Link",
  },
  {
    name: "Select",
    description: "Select component with color, size, ghost, and plain variants",
    importPath: "~/components/ui/Select",
  },
  {
    name: "Textarea",
    description: "Textarea component with color, size, and ghost variants",
    importPath: "~/components/ui/Textarea",
  },
  {
    name: "TextRotate",
    description:
      "Text rotate component for animating through a list of words in a loop",
    importPath: "~/components/ui/TextRotate",
  },
  {
    name: "ThemeController",
    description:
      "Theme controller input component for switching daisyUI themes via checkbox or radio",
    importPath: "~/components/ui/ThemeController",
  },
  {
    name: "Timeline",
    description:
      "Timeline component with Start, Middle, End sub-components and vertical, snap-icon, compact variants",
    importPath: "~/components/ui/Timeline",
  },
  {
    name: "Toggle",
    description: "Toggle switch component with color and size variants",
    importPath: "~/components/ui/Toggle",
  },
  {
    name: "Radio",
    description: "Radio button component with color and size variants",
    importPath: "~/components/ui/Radio",
  },
  {
    name: "Rating",
    description:
      "Rating component with size, half-star, and rating-hidden variants",
    importPath: "~/components/ui/Rating",
  },
  {
    name: "Progress",
    description: "Progress bar component with color variants",
    importPath: "~/components/ui/Progress",
  },
  {
    name: "Range",
    description:
      "Range slider component with color, size, and vertical variants",
    importPath: "~/components/ui/Range",
  },
  {
    name: "Table",
    description:
      "Table component with size, zebra, and pinned rows/columns variants",
    importPath: "~/components/ui/Table",
  },
  {
    name: "Badge",
    description: "Badge component with color, size, and style variants",
    importPath: "~/components/ui/Badge",
  },
  {
    name: "Breadcrumbs",
    description:
      "Breadcrumbs component for displaying navigation hierarchy with a scrollable container",
    importPath: "~/components/ui/Breadcrumbs",
  },
  {
    name: "Kbd",
    description: "Keyboard key component with size variants",
    importPath: "~/components/ui/Kbd",
  },
  {
    name: "Loading",
    description:
      "Loading spinner component with animation style and size variants",
    importPath: "~/components/ui/Loading",
  },
  {
    name: "Carousel",
    description:
      "Carousel component with snap alignment and vertical direction variants",
    importPath: "~/components/ui/Carousel",
  },
  {
    name: "Card",
    description:
      "Compound card component with Body, Title, and Actions sub-components and size, border, dash, side, image-full variants",
    importPath: "~/components/ui/Card",
  },
  {
    name: "Chat",
    description:
      "Compound chat component with Image, Header, Footer, and Bubble sub-components and color variants",
    importPath: "~/components/ui/Chat",
  },
  {
    name: "Diff",
    description:
      "Diff component for side-by-side comparison of two items with a resizable divider",
    importPath: "~/components/ui/Diff",
  },
  {
    name: "Divider",
    description:
      "Divider component with color, direction, and placement variants",
    importPath: "~/components/ui/Divider",
  },
  {
    name: "Dock",
    description:
      "Dock component for bottom navigation with size variants and label sub-component",
    importPath: "~/components/ui/Dock",
  },
  {
    name: "Drawer",
    description:
      "Drawer sidebar component with Toggle, Content, Side, and Overlay sub-components for showing/hiding a sidebar",
    importPath: "~/components/ui/Drawer",
  },
  {
    name: "Dropdown",
    description:
      "Dropdown component for toggleable menus and overlays with placement and modifier variants",
    importPath: "~/components/ui/Dropdown",
  },
  {
    name: "Skeleton",
    description: "Skeleton component for loading placeholder states",
    importPath: "~/components/ui/Skeleton",
  },
  {
    name: "Mask",
    description: "Mask component for cropping content to common shapes",
    importPath: "~/components/ui/Mask",
  },
  {
    name: "MegaMenu",
    description:
      "MegaMenu component with size, wide, full, vertical variants and Tab/Panel/Active sub-components",
    importPath: "~/components/ui/MegaMenu",
  },
  {
    name: "Pagination",
    description:
      "Pagination component using join for grouping page navigation buttons",
    importPath: "~/components/ui/Pagination",
  },
  {
    name: "Menu",
    description:
      "Menu component for vertical and horizontal navigation lists with size, title, and submenu support",
    importPath: "~/components/ui/Menu",
  },
  {
    name: "Filter",
    description:
      "Filter container for radio/checkbox filter groups with reset support",
    importPath: "~/components/ui/Filter",
  },
  {
    name: "RadialProgress",
    description:
      "Radial progress indicator with value, size, and thickness customization",
    importPath: "~/components/ui/RadialProgress",
  },
  {
    name: "Countdown",
    description: "Countdown component with animated number transitions",
    importPath: "~/components/ui/Countdown",
  },
  {
    name: "Tabs",
    description:
      "Compound tabs component with Tab and Content sub-components and box, border, lift style variants",
    importPath: "~/components/ui/Tabs",
  },
  {
    name: "Swap",
    description:
      "Swap component for toggling between two visual states with animation effects",
    importPath: "~/components/ui/Swap",
  },
  {
    name: "Stat",
    description:
      "Compound stats component with Stat, Title, Value, Desc, Figure, and Actions sub-components",
    importPath: "~/components/ui/Stat",
  },
  {
    name: "Steps",
    description:
      "Steps component for displaying a sequence of process steps with color and direction variants",
    importPath: "~/components/ui/Steps",
  },
  {
    name: "Join",
    description: "Join component for grouping items with connected borders",
    importPath: "~/components/ui/Join",
  },
  {
    name: "Stack",
    description: "Stack component for layering elements on top of each other",
    importPath: "~/components/ui/Stack",
  },
  {
    name: "Status",
    description:
      "Status indicator component with color and size variants for showing presence, system health, or notification states",
    importPath: "~/components/ui/Status",
  },
  {
    name: "HoverGallery",
    description:
      "Hover gallery component for displaying a set of images that reveal on horizontal hover",
    importPath: "~/components/ui/HoverGallery",
  },
  {
    name: "Hover3D",
    description:
      "Hover 3D wrapper component that adds a 3D tilt effect on mouse hover",
    importPath: "~/components/ui/Hover3D",
  },
  {
    name: "Hero",
    description:
      "Hero component with Content and Overlay sub-components for large display boxes with title and description",
    importPath: "~/components/ui/Hero",
  },
  {
    name: "Indicator",
    description:
      "Indicator component for placing badges and other elements on corners",
    importPath: "~/components/ui/Indicator",
  },
  {
    name: "Accordion",
    description:
      "Accordion component using radio inputs, wrapping Collapse for exclusive accordion behavior",
    importPath: "~/components/ui/Accordion",
  },
  {
    name: "Alert",
    description: "Alert component with color, variant, and direction styles",
    importPath: "~/components/ui/Alert",
  },
  {
    name: "Toast",
    description: "Toast component for stacking notifications on page corners",
    importPath: "~/components/ui/Toast",
  },
  {
    name: "Tooltip",
    description:
      "Tooltip component with position, alignment, and color variants",
    importPath: "~/components/ui/Tooltip",
  },
  {
    name: "Validator",
    description:
      "Validator hint component for displaying validation messages on form controls",
    importPath: "~/components/ui/Validator",
  },
  {
    name: "Avatar",
    description:
      "Avatar component with presence indicators, placeholder, and group variants",
    importPath: "~/components/ui/Avatar",
  },
  {
    name: "Modal",
    description:
      "Modal dialog component with Box, Action, and Backdrop sub-components, placement variants, and open state",
    importPath: "~/components/ui/Modal",
  },
  {
    name: "MockupBrowser",
    description:
      "Browser mockup component with toolbar for displaying browser-like UI previews",
    importPath: "~/components/ui/MockupBrowser",
  },
  {
    name: "MockupCode",
    description:
      "Code mockup component with line sub-component for displaying code snippets in a terminal-like box",
    importPath: "~/components/ui/MockupCode",
  },
  {
    name: "MockupPhone",
    description:
      "Phone mockup component with camera and display sub-components for mobile UI previews",
    importPath: "~/components/ui/MockupPhone",
  },
  {
    name: "MockupWindow",
    description:
      "Window mockup component for displaying OS window-like UI previews",
    importPath: "~/components/ui/MockupWindow",
  },
  {
    name: "Navbar",
    description:
      "Compound navbar component with Start, Center, and End sub-components for top navigation bars",
    importPath: "~/components/ui/Navbar",
  },
  {
    name: "Otp",
    description: "OTP input component with size, color, and joined variants",
    importPath: "~/components/ui/Otp",
  },
  {
    name: "List",
    description:
      "List component for displaying rows of data with layout control",
    importPath: "~/components/ui/List",
  },
];

export function getComponent(name: string): CatalogEntry | undefined {
  return uiComponents.find((c) => c.name.toLowerCase() === name.toLowerCase());
}
