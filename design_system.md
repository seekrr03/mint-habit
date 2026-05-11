# Mint Habit: Design System Template

This document serves as the absolute source of truth for the **Mint Habit** platform aesthetic. It specifies the visual rules, typography, and foundational hex colors. Any developer or tool updating the UI must adhere strictly to these guidelines.

## 1. Color Palette: The 'Fresh Mint' Core
The entire project is anchored by the vibrant Pale Mint Green: **`#98FB98`**. 
This is a high-energy, exceptionally fresh green that dictates a light, airy, and hyper-clean UI.

### Primary Accents
- **Mint Brand / Primary CTA**: `#98FB98` (Tailwind: `bg-mint-primary`)
- **Mint Hover State**: `#79f079` (Tailwind: `bg-mint-hover`)

### Backgrounds & Surfaces (Light Mode)
- **Base Background**: `#ffffff` (Pure White) - Used for the main app canvas to allow the `#98FB98` to pop instantly.
- **Surface / Card Backing**: `#f7fdf7` (Mint White) - Used for faint distinction between structural elements (like sidebars and UI panes).

### Typography & Contrast Colors
- **Primary Text**: `#022c22` (Deep Forest) - Black can feel heavy against pale mint, so we use extremely dark green for maximum readability and softness.
- **Secondary Text (Paragraphs)**: `#115e59` (Slate Teal) - Softer deep teal for descriptions. 
- **Subtle borders/lines**: `#d1fada` (Soft Mint Border)

## 2. Typography
The platform uses Vercel's standard, highly-legible **Geist** font.
- Headings: `font-sans font-extrabold tracking-tighter`
- Buttons & Badges: `font-sans font-bold uppercase tracking-wider`
- Body Text: `font-sans font-medium text-lg leading-relaxed`

## 3. Structural Semantics
- **Border Radii (Shapes)**: The aesthetic relies on modern, soft cornering. Use `rounded-2xl` and `rounded-3xl` for major UI cards, and `rounded-full` for all buttons and badges. 
- **Shadows**: Avoid harsh gray shadows. We rely on soft, tinted glowing shadows using Tailwind's arbitrary values (e.g. `shadow-[0_10px_40px_-10px_rgba(152,251,152,0.6)]`) for primary elements.
- **Borders**: All primary UI panels should have extremely delicate, translucent green borders (e.g. `border border-mint-primary/20`).

## 4. Reusable Layout Tokens
- **Padding on Sections**: `py-24 px-6` for horizontal alignment.
- **Containers**: `max-w-7xl mx-auto` to centrally anchor the "weightless" feel.
- **Button Stance**: High padding `px-8 py-4` with flex positioning to keep interactions extremely touch-friendly (crucial for our mobile PWA deployment).
