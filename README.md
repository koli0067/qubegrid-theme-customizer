# QubeGrid — Storefront Theme Customization Interface

A frontend storefront theme customizer built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. Users can customize branding, colors, typography, header/navigation, hero section, featured products, and footer content while seeing instant updates in a responsive Desktop and Mobile live preview. All state is managed locally in the browser using React context, hooks, mock data, and `localStorage` without requiring a backend.

## Live Demo & Repository

- **Live Deployment:** `https://qubegrid-theme-customizer.vercel.app/`
- **GitHub Repository:** `https://github.com/koli0067/qubegrid-theme-customizer`

## Key Features

### Core Live Preview & Customization
- **Instant Live Preview:** Changes to store settings, text, toggles, colors, fonts, and sections update the storefront immediately without page reloads.
- **Desktop & Mobile Preview Modes:** Switch between full-width desktop view and mobile preview frame.
- **Dynamic Theme Colors & Typography:** Updates `--theme-primary` and `--theme-secondary` CSS variables along with selectable Google Fonts (`Inter`, `Poppins`, `Roboto`, `Playfair Display`).
- **Section Visibility & Product Controls:** Enable/disable Hero and Featured Products sections, edit navigation menus and social links, adjust displayed product count, and toggle featured products.
- **Browser Persistence:** Automatically saves theme state to `localStorage` and restores it on reload.

### Bonus Features Implemented
- **Undo / Redo History:** Step backward and forward through theme edits via toolbar buttons or keyboard shortcuts (`Ctrl+Z` / `Ctrl+Y`, and `Cmd+Z` / `Cmd+Shift+Z` on macOS).
- **Section Reordering:** Reorder storefront main sections (`hero` and `products`) using drag-and-drop or up/down buttons.
- **Local Image Upload Preview:** Select local image files via `FileReader` (with file type and size validation) or enter an image URL for the header logo and hero background with no backend upload API.
- **Reusable Dynamic Form Renderer:** Renders configuration-driven form fields (`text`, `textarea`, `color`, `select`, `toggle`, `image`) with conditional visibility and grid column spans.
- **Smooth Preview Mode Transitions:** Uses smooth CSS transitions when switching between Desktop and Mobile preview modes.
- **Reset Confirmation Dialog:** Displays a custom modal dialog asking for confirmation before discarding customizations and resetting to default values.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** `lucide-react`
- **State & Storage:** React Context, React Hooks (`useState`, `useEffect`, `useCallback`, `useMemo`), Mock Data, Browser `localStorage`

## Getting Started Locally

### Prerequisites
- **Node.js** (v18.18 or later recommended)
- **npm** (or `pnpm` / `yarn`)

### Installation & Running

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/koli0067/qubegrid-theme-customizer.git](https://github.com/koli0067/qubegrid-theme-customizer.git)
   cd qubegrid-theme-customizer
