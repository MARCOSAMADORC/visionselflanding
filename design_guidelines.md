# VisionSelf.ai Design Guidelines

## Design Approach

**Reference-Based Strategy**: Drawing inspiration from Airbnb (aspirational product showcase), Notion (clean dashboard experience), and Stripe (premium credibility). This hybrid platform requires distinct visual treatments for marketing (logged-out) versus SaaS dashboard (logged-in) experiences.

## Typography System

**Font Families** (via Google Fonts):
- Primary: Inter (UI, body text, dashboard) - weights: 400, 500, 600, 700
- Accent: Space Grotesk (headlines, hero statements) - weights: 500, 700

**Type Scale**:
- Hero Headlines: text-5xl md:text-6xl lg:text-7xl (Space Grotesk Bold)
- Section Headlines: text-3xl md:text-4xl lg:text-5xl (Space Grotesk Medium)
- Subheadlines: text-xl md:text-2xl (Inter Medium)
- Body: text-base md:text-lg (Inter Regular)
- UI Labels: text-sm md:text-base (Inter Medium)
- Small print: text-xs md:text-sm (Inter Regular)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm

**Container Widths**:
- Full-width sections: w-full with max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- Content sections: max-w-6xl mx-auto
- Text content: max-w-prose mx-auto
- Dashboard: max-w-screen-2xl mx-auto

**Section Padding**: py-12 md:py-16 lg:py-24 for marketing, py-6 md:py-8 for dashboard

## Marketing Site (Logged-Out Experience)

### Header
Sticky navigation with blur backdrop, height h-16 md:h-20
- Logo left, navigation center, dual CTAs right ("Tengo el Libro" + "Login/Empezar Gratis")
- Mobile: hamburger menu with full-screen overlay navigation

### Hero Section (80vh min-height)
Two-column asymmetric layout (40/60 split on desktop):
- Left: Headline stack with Space Grotesk, CTA buttons (primary + secondary), trust indicator ("Fusiona Neurociencia + IA + Gestión")
- Right: Dynamic visual montage - physical book + mobile app interface mockup showing "Duelo de Avatares" feature
- Sticky bar above fold: Preventa banner with fire emoji, urgent copy, single CTA

### Diagnostic Quiz Section (Section 2)
Full-width with centered max-w-4xl container
- Large centered question headline
- Two interactive card options side-by-side (grid-cols-1 md:grid-cols-2 gap-8)
- Each card: Icon/visual, title, description list, hover state with subtle lift
- Anchor text below in italic emphasis

### Feature Showcase (Section 3)
Four feature blocks, alternating left/right layouts:
- Each feature: Image/demo on one side, content on other (grid-cols-1 lg:grid-cols-2 gap-12)
- Feature 1 (Vision Generator): Before/after slider mockup
- Feature 2 (Life Wheel): Circular diagram visualization
- Feature 3 (Retro-Plan): Timeline graphic flowing right-to-left
- Feature 4 (Sócrates AI): Chat interface preview
- Numbers/badges prominently displayed (e.g., "2.0", "5 Whys")

### Book Section (Section 4)
Centered layout with book cover hero image
- Grid showcase of 5 parts (grid-cols-2 md:grid-cols-5 gap-4)
- Each part: Icon + title in cards
- Redemption form module: Card with shadow, form fields for Amazon Order ID, prominent submit button

### Community Gallery (Section 5)
Pinterest-style masonry grid (use CSS columns or grid-auto-flow)
- columns-2 md:columns-3 lg:columns-4 gap-4
- Anonymized vision images with subtle overlay on hover
- Squad badges below gallery (horizontal scroll on mobile)
- Testimonial cards interspersed within gallery

### Experiences Section (Section 6)
Three-column grid (grid-cols-1 md:grid-cols-3 gap-8)
- Workshop card, Retiro card, Charlas card
- Each: Image header, title, description, date/details, CTA button

### Footer
Rich multi-column footer (grid-cols-1 md:grid-cols-4 gap-8)
- Column 1: Logo + tagline
- Column 2: Quick links (El Método, Casos de Éxito, etc.)
- Column 3: Newsletter signup form
- Column 4: Social links + author credit
- Bottom bar: Legal links, copyright

## Dashboard (Logged-In Experience)

### Dashboard Layout
Sidebar navigation (fixed left, w-64) + main content area
- Sidebar: Logo top, nav items with icons, user credits counter bottom, upgrade CTA for free users
- Main: px-6 md:px-8 py-6 with max-w-7xl

### Dashboard Components
**Credit Counter Card**: Fixed top-right showing remaining credits with icon, progress bar for free tier

**Tool Cards**: Grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6)
- Each card: Icon, tool name, description, usage stats, launch button
- Lock icon overlay for premium-only features on free tier

**Vision Generator Interface**:
- Two-column: Upload area (drag-drop zone) + generated image preview
- Below: Goal text input (textarea), generate button, settings collapse
- Gallery view: Grid of past generations with hover actions

**Life Wheel Interface**:
- Circular interactive SVG diagram center-stage
- Sliders for 8 life areas surrounding or below
- AI analysis card showing identified weak area with recommendations

**Retro-Plan Timeline**:
- Horizontal scrollable timeline (future right, today left)
- Milestone nodes with connecting lines
- Expandable detail cards for each phase
- "Ficha Maestra" summary card prominent

**Sócrates AI Chat**:
- Traditional chat interface, messages left (AI) right (user)
- Starter question prompts as chips/buttons
- Mode selector toggle (Empático, Socrático Duro, Estratega)

## Component Library

**Buttons**:
- Primary: Rounded-lg px-6 py-3 font-medium with arrow icon
- Secondary: Outlined variant, same sizing
- Ghost: Text-only with underline on hover
- All buttons: Smooth transitions, clear focus states

**Cards**:
- Base: Rounded-xl with subtle shadow, p-6, border
- Feature cards: Larger p-8, hover lift transform
- Dashboard cards: Tighter p-4, organized sections

**Forms**:
- Input fields: Rounded-lg border px-4 py-3, clear focus ring
- Labels: text-sm font-medium mb-2
- Helper text: text-xs below field
- Error states: Red border + icon + message

**Badges**: Rounded-full px-3 py-1 text-xs font-medium for status, credits, premium labels

**Icons**: Use Heroicons (outline for navigation, solid for emphasis)

## Images

**Hero Section**: Large dynamic composition showing physical book propped up next to smartphone displaying app interface with "Duelo de Avatares" split-screen feature

**Feature Demos**: Screenshot mockups of each tool interface - keep backgrounds clean, show realistic but aspirational UI states

**Community Gallery**: User-generated vision images (use placeholder diverse lifestyle/achievement imagery)

**Book Cover**: High-resolution product photography with professional lighting

**Author Photo**: Professional headshot for footer/about section

## Key Patterns

**Dual Identity**: Clear visual distinction between marketing site (generous spacing, large imagery, persuasive copy) and dashboard (compact, functional, data-focused)

**Progressive Disclosure**: Free users see locked premium features with upgrade prompts, not hidden entirely

**Social Proof Throughout**: Testimonials, user count, image gallery scattered across marketing flow

**Sticky CTAs**: Preventa banner, upgrade prompt, always accessible without being intrusive

**Mobile-First Grid**: All multi-column layouts stack to single column on mobile with appropriate spacing adjustments