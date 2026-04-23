# Jemputan - Wedding Invitation Builder

A modern, feature-rich web application for creating and customizing beautiful wedding invitation websites. Built with React, TypeScript, and Vite, Jemputan provides an intuitive drag-and-drop editor for designing personalized digital invitations.

## 🎯 Overview

Jemputan (Indonesian word for "invitation") is a comprehensive wedding invitation builder that enables users to:

- Create custom wedding invitation websites without coding
- Use pre-designed templates as starting points
- Drag-and-drop editing with real-time preview
- Customize colors, fonts, images, and layouts
- Support for multiple device sizes (mobile, tablet, desktop)
- Publish and share invitations via shareable URLs

## ✨ Key Features

### Widget System
The application includes a rich widget catalog for different invitation elements:

- **Hero/Cover** - Full-screen cover with bride and groom names and wedding date
- **Heading** - Section titles with customizable text and background images
- **Date & Time** - Wedding date, time, and reception details
- **Venue** - Location information and address
- **Programme** - Timeline of wedding day events
- **Map** - Interactive venue map integration
- **Message Wall** - Guest messages and well-wishes
- **Countdown** - Countdown timer to the wedding date
- **Gallery** - Photo gallery showcase
- **Music** - Background music player
- **RSVP** - Guest confirmation form
- **Gift** - Gift registry or wishlist section
- **Menu** - Wedding menu/food options

### Customization Options
- **Theme Customization** - Background, text (ink), and accent colors
- **Typography** - Choose from Google Fonts for serif, script, and UI fonts
- **Responsive Design** - Optimize layouts for different screen sizes
- **Image Management** - Upload and manage custom images
- **Layering & Reordering** - Rearrange widget order on the canvas
- **Templates** - Pre-designed starting templates

### Tier System
- **Basic Tier** - Access to essential widgets and features
- **Pro Tier** - Full access to all widgets and advanced customization options

## 🏗️ Project Structure

```
jemputan/
├── src/
│   ├── components/
│   │   ├── editor/                 # Editor UI components
│   │   │   ├── EditorLayout.tsx    # Main editor layout
│   │   │   ├── Canvas.tsx          # Editable canvas
│   │   │   ├── LeftPanel.tsx       # Widget catalog sidebar
│   │   │   ├── RightPanel.tsx      # Settings panel
│   │   │   ├── Topbar.tsx          # Top navigation
│   │   │   ├── TemplateModal.tsx   # Template selector
│   │   │   ├── WidgetFrame.tsx     # Widget preview container
│   │   │   └── widget-editors/     # Individual widget editors
│   │   ├── invitation/             # Invitation rendering
│   │   │   ├── InvitationRenderer.tsx  # Main renderer
│   │   │   ├── WidgetRenderer.tsx      # Widget rendering logic
│   │   │   ├── Ornament.tsx            # Decorative elements
│   │   │   └── widgets/            # Widget display components
│   │   └── ui/                     # Reusable UI components
│   │       ├── ColorField.tsx
│   │       ├── FontPicker.tsx
│   │       ├── ImageUpload.tsx
│   │       └── AlignGrid.tsx
│   ├── data/
│   │   ├── widget-catalog.ts       # Widget definitions
│   │   ├── templates.ts            # Pre-designed templates
│   │   ├── default-widgets.ts      # Default widget configurations
│   │   ├── google-fonts.ts         # Available Google Fonts
│   │   └── index.ts                # Data exports
│   ├── hooks/
│   │   ├── useGoogleFonts.ts       # Load Google Fonts
│   │   ├── useCssVars.ts           # Apply CSS theme variables
│   │   ├── useFitScale.ts          # Responsive scaling
│   │   ├── useCountdown.ts         # Countdown timer logic
│   │   └── useImageUpload.ts       # Image upload handling
│   ├── lib/
│   │   ├── widget-factory.ts       # Widget creation utilities
│   │   └── youtube.ts             # YouTube integration
│   ├── routes/
│   │   ├── __root.tsx              # Root layout
│   │   ├── editor.tsx              # Editor page route
│   │   ├── i.$slug.tsx             # Public invitation page
│   │   ├── preview.tsx             # Preview page
│   │   ├── published.tsx           # Published invitation view
│   │   └── index.tsx               # Landing page
│   ├── store/
│   │   ├── editor.store.ts         # Editor state management
│   │   ├── canvas.store.ts         # Canvas-specific state
│   │   └── index.ts                # Store exports
│   ├── types/
│   │   ├── widget.types.ts         # Widget type definitions
│   │   ├── catalog.types.ts        # Catalog types
│   │   ├── settings.types.ts       # Settings types
│   │   └── index.ts                # Type exports
│   ├── styles/
│   │   └── globals.css             # Global styles
│   └── main.tsx                    # Application entry point
├── public/                         # Static assets
├── index.html                      # HTML template
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript configuration
└── package.json                    # Project dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jemputan
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📦 Tech Stack

### Core
- **React** ^19.2.5 - UI library
- **TypeScript** ~6.0.2 - Type safety
- **Vite** ^8.0.10 - Build tool and development server

### Routing & State Management
- **TanStack Router** ^1.168.23 - Type-safe routing
- **Zustand** ^5.0.12 - Lightweight state management

### UI & Icons
- **Lucide React** ^1.8.0 - Icon library
- **CSS** - Styling with CSS variables for theming

### Development Tools
- **ESLint** - Code quality
- **TypeScript ESLint** - TypeScript linting

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run lint` | Run ESLint to check code quality |
| `npm run preview` | Preview production build locally |

## 🎨 Editor Features

### Left Panel - Widget Catalog
Browse and add widgets to your invitation. Widgets are organized by category:
- Header
- Text
- Details
- Interactive
- Gallery & Media
- Guest Interaction

### Right Panel - Settings
Customize the selected widget:
- Specific widget properties (text, dates, images)
- Global theme settings (colors, fonts)
- Layer management and reordering

### Canvas
Central editing area with:
- Real-time preview
- Drag-to-select widget editing
- Device-specific viewport (mobile, tablet, desktop)
- Zoom controls for precise editing

### Responsive Design
Switch between device sizes to optimize layout:
- **Mobile** - Optimized for phones
- **Tablet** - Medium-sized displays
- **Desktop** - Full-size displays

## 🎯 Widget Development

Each widget has three main components:

1. **Editor Component** (`src/components/editor/widget-editors/`)
   - Props configuration UI
   - Real-time preview updates

2. **Display Component** (`src/components/invitation/widgets/`)
   - Renders the widget in the invitation
   - Receives props from editor

3. **Type Definition** (`src/types/widget.types.ts`)
   - TypeScript interface for widget props

### Adding a New Widget

1. Define the type interface in `src/types/widget.types.ts`
2. Add widget entry to `WIDGET_CATALOG` in `src/data/widget-catalog.ts`
3. Create editor component in `src/components/editor/widget-editors/`
4. Create display component in `src/components/invitation/widgets/`
5. Add widget factory logic in `src/lib/widget-factory.ts`

## 🎨 Theming System

The application uses CSS variables for theming, defined in the editor store:

```typescript
customTheme: {
  bg: '#F4EFE8',        // Background color
  ink: '#2B2520',       // Text color
  accent: '#A0825B',    // Accent color
  backgroundImage: null // Optional background image
}
```

These variables are applied globally via `useCssVars` hook, allowing all widgets to respect the theme.

### Custom Fonts

Three font categories can be customized:
- **Serif** - For headings and titles
- **Script** - For decorative text (bride/groom names)
- **UI** - For body text and labels

Fonts are loaded from Google Fonts API and applied dynamically.

## 💾 State Management

### Editor Store (`src/store/editor.store.ts`)
Manages the entire editor state:
- Selected widget
- All widgets and their properties
- Global settings (theme, fonts)
- Template selection
- Device/zoom level
- UI tab state

State is persisted to localStorage via Zustand middleware.

### Canvas Store (`src/store/canvas.store.ts`)
Handles canvas-specific state for the editor.

## 🌐 Routing

The application uses TanStack Router with the following routes:

- `/` - Redirects to editor
- `/editor` - Main editor interface
- `/i/:slug` - Public invitation page
- `/preview` - Preview mode
- `/published` - Published invitation view

## 🔧 Development Tips

### Hot Module Replacement (HMR)
Vite provides instant updates as you edit code and components.

### Type Safety
Take advantage of TypeScript's strict mode for safer development. All widget props should have proper type definitions.

### Component Organization
- Keep editor components separate from display components
- Use custom hooks for reusable logic
- Maintain clear separation of concerns

### CSS Variables
Use CSS variables defined in the theme for consistency:
```css
background-color: var(--color-bg);
color: var(--color-ink);
accent-color: var(--color-accent);
```

## 📄 License

This project is private and intended for personal use.

## 🤝 Contributing

This is a personal project. For contributions or improvements, please discuss with the project maintainer.

## 📞 Support

For issues or questions regarding the project, please refer to the project documentation or contact the maintainer.

---

Built with ❤️ for wedding celebrations
