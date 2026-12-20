# Project: TwoBitDev — Developer Hub Landing Page

## 1. Project Overview

Build a visually impressive, premium, interactive landing page for **TwoBitDev**, a shared developer domain owned by two developers.

The website is a central gateway where visitors can discover and access two completely independent developer portfolios.

The two portfolio routes are:

- `/person1` — First developer's portfolio.
- `/palak` — Palak's portfolio.

The homepage must introduce the shared identity and make it immediately clear that visitors can explore either developer's individual world.

This is NOT a conventional developer portfolio, corporate website or generic SaaS landing page.

It should feel like a creative technology studio, with an editorial design aesthetic, expressive typography, colourful 3D elements, sophisticated motion and a memorable visual identity.

Use the attached reference video as inspiration for layout, typography, visual storytelling, scroll interactions and animation quality. Do not copy its branding or exact design.

## 2. Brand Identity and Colour System

Use these exact brand colours:

- Deep Navy: `#030164`
- Indigo: `#363199`
- Ocean Blue: `#2D7495`
- Soft Yellow: `#E8E085`

Create gradients using combinations of these four colours.

Suggested gradients:
- Navy to Indigo
- Indigo to Ocean Blue
- Navy to Indigo to Ocean Blue
- Yellow to warm pale-yellow variations.

### Individual developer identities

Person 1:
- Background: `#030164`
- Primary typography: `#E8E085`
- Secondary accents: `#363199`, `#2D7495`

Palak:
- Background: `#E8E085`
- Primary typography: `#030164`
- Secondary accents: `#363199`, `#2D7495`

Maintain this colour inversion consistently across the two profile cards.

The website should feel like one brand with two distinct personalities.

## 3. Design Direction

Visual style:

- Modern editorial design.
- Bold, oversized typography.
- Minimal but visually rich layouts.
- Generous whitespace.
- Large rounded sections and cards.
- Abstract 3D geometric objects.
- Subtle grain/noise textures.
- Layered gradients.
- Floating elements and orbital shapes.
- Fine borders and understated decorative details.

Avoid:
- Generic SaaS templates.
- Excessive glassmorphism.
- Too many small cards.
- Excessive glowing effects.
- Unnecessary gradients on every element.
- Standard boring portfolio layouts.
- Cartoonish illustrations.

Typography should be expressive. Consider Geist, Inter, Space Grotesk or Satoshi.

Use oversized headings and interesting typographic compositions.

## 4. Homepage Sections

### SECTION A: Navigation

Create a minimal floating or fixed navigation bar.

Left:
- TwoBitDev logo.
- Logo can use a custom `</>` or geometric coding-inspired symbol.

Center:
- About
- Explore
- Contact

Right:
- "Choose your space ↗" CTA.

Navigation should be transparent or subtly blended into the background.

Add smooth scrolling for navigation links.

On mobile, use a compact hamburger menu.

### SECTION B: Hero

Create a visually striking full-screen hero.

Main heading:

"TWO MINDS.
ONE DOMAIN."

Supporting text:

"Two developers. Different worlds. A shared space to build."

Add a small decorative underline or animated accent.

On the right side, create a visually impressive abstract 3D composition featuring two interconnected geometric objects.

The two objects should represent the two developers.

Use the brand colours:
- Yellow
- Navy
- Indigo
- Ocean Blue

Possible implementation:
- CSS 3D transforms.
- React Three Fiber.
- Spline (optional).
- SVG with Motion animations.

Animation behaviour:
- Elements should float subtly.
- Slight rotation and parallax based on cursor position.
- Gentle entrance animation.
- Avoid distracting continuous movement.

Include a small scroll indicator.

### SECTION C: Choose Your Developer

This is the most important section of the homepage.

Create two large interactive profile cards.

Desktop:
- Display cards side by side.
- Approximately equal width.
- Large height.
- Rounded corners.
- Visually dominant typography.

Mobile:
- Stack cards vertically.

CARD 1 — PERSON 01

Background: `#030164`

Text: `#E8E085`

Heading:
"PERSON 01"

Description:
"Building things. Exploring ideas. Creating experiences."

CTA:
"Explore their world ↗"

Decorative visual:
- Abstract blue geometric shape.
- Floating dots.
- Layered circular or curved shapes.
- Subtle indigo gradient.

CARD 2 — PALAK

Background: `#E8E085`

Text: `#030164`

Heading:
"PALAK"

Description:
"Developer. Builder. AI enthusiast."

CTA:
"Explore my world ↗"

Decorative visual:
- Large abstract navy geometric ring.
- Blue gradient accents.
- Subtle floating elements.

### Card interactions

Use Framer Motion / Motion.

On hover:
- Card scales slightly.
- Background decorative elements move.
- Geometric shapes rotate or translate.
- CTA arrow moves to the right.
- Border or accent becomes more prominent.
- Card should feel interactive and alive.

On click:
- Person 01 navigates to `/person1`.
- Palak navigates to `/palak`.

Make the entire card clickable.

Use smooth page transitions where practical.

### SECTION D: Brand Philosophy

Create a large typographic section.

Main statement:

"Different paths.
Different ideas.
One place to build."

Use oversized text.

Reveal text line by line during scrolling.

Emphasise words like:
- Different
- Ideas
- Build

Use yellow, navy and indigo accents.

Add subtle scroll-based movement to decorative background elements.

### SECTION E: What Lives Here?

Heading:

"More than just code."

Supporting text:

"A space for projects, experiments, ideas and everything in between."

Create four visually interesting visual blocks:

1. PROJECTS
   Things we've built and shipped.

2. EXPERIMENTS
   Ideas we're exploring and bringing to life.

3. ENGINEERING
   How we approach problems and build solutions.

4. OPEN SOURCE
   Things we create and share with the community.

Use different combinations of the brand palette.

Cards should have interesting visual elements rather than simply using icons and text.

Add subtle hover interactions.

### SECTION F: Final CTA

Large statement:

"Curious about what we build?"

Supporting text:

"Choose a developer and explore their world."

Two CTA links:
- Explore Person 01
- Explore Palak

Use a strong navy and yellow composition.

### SECTION G: Footer

Include:
- TwoBitDev logo.
- Person 01 portfolio link.
- Palak portfolio link.
- GitHub links (placeholders initially).
- Contact information (placeholders initially).
- Copyright.

Footer text:

"Built with curiosity. Powered by two minds."

Keep it minimal.

## 5. Animation and Interaction Requirements

Use Motion / Framer Motion for:

- Hero entrance animations.
- Heading reveals.
- Card hover animations.
- Floating decorative elements.
- Button interactions.
- Page transitions.
- Staggered content reveals.

Use GSAP + ScrollTrigger for:

- Complex scroll-based text reveals.
- Section transitions.
- Parallax elements.
- Pinning sections where it improves the storytelling.

Use CSS for simple hover effects and decorative animations.

Animation should feel premium, smooth and intentional.

Avoid excessive animations that affect readability or performance.

Respect `prefers-reduced-motion`.

## 6. Technical Requirements

Technology stack:

- Next.js with App Router.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- Motion / Framer Motion.
- GSAP and ScrollTrigger.
- Lucide React.

Use reusable components and maintain a clean folder structure.

Use Next.js Link for internal navigation.

Use semantic HTML and accessible controls.

Make the website fully responsive.

Optimise images and animations.

Avoid unnecessary dependencies.

## 7. Responsiveness

Desktop:
- Full-width compositions.
- Large typography.
- Two side-by-side developer cards.
- Cursor-responsive decorative elements.

Tablet:
- Adjust typography and spacing.
- Preserve the visual hierarchy.
- Keep both profile cards readable.

Mobile:
- Stack profile cards.
- Reduce decorative complexity.
- Use appropriately sized headings.
- Maintain smooth interactions.
- Ensure all content is readable without horizontal scrolling.

## 8. Important Design Instructions

Do not make this look like a generic portfolio template.

The first impression should be memorable.

Use the provided reference video as a quality benchmark for:
- Visual composition.
- Motion design.
- Typography.
- Section transitions.
- Interactive storytelling.

The landing page should feel like a premium creative developer brand.

Keep the two developer identities visually distinct while preserving the shared TwoBitDev identity.

Make the homepage feel complete and intentional, not like a collection of unrelated sections.

Build the complete functional frontend, not just a static mockup.

Use placeholder links and content where personal details are unavailable.

The final result should look polished, production-ready and visually impressive.