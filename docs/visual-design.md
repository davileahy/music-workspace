# Initial Visual Guidelines

## Goal

Set an initial visual direction for Music Workspace: simple, modern, streamlined, and appealing, with beige tones as the foundation and references to the Liquid Glass style.

These guidelines inform the initial interface and may evolve as the product is validated. They do not define a final visual identity.

## Principles

- **Simplicity:** show only elements that help users navigate or use the current feature.
- **Clarity:** prioritize readability, visual hierarchy, and quick understanding of controls.
- **Minimalism:** use direct icons and few decorative elements.
- **Consistency:** reuse the same visual patterns and components across different areas.
- **Responsiveness:** keep the interface usable on small and large screens.
- **Accessibility:** preserve contrast and visible focus for text and controls.

## Visual Direction

### Palette

- Beige is the initial primary color of the interface.
- Supporting colors should complement beige without competing with the content.
- The initial interface uses a warm beige background (`#f2ecdf`), a lighter beige surface (`#faf8f3`), and a deeper beige accent (`#e8decc`).
- Dark stone and amber-brown tones provide readable text and diagram accents.

### Liquid Glass

- Use Liquid Glass references on selected surfaces, such as navigation, panels, or controls that need emphasis.
- The effect may combine subtle transparency, background blur, delicate borders, and soft shadows.
- Apply the effect sparingly to keep content readable and the interface visually light.
- Do not use the effect on every element or allow it to reduce contrast or readability.

### Icons

- Prefer simple, recognizable icons directly related to the action or section they represent.
- Keep icon style, size, and visual weight consistent.
- Avoid decorative icons without a clear purpose.
- The initial navbar uses a small inline music mark; no icon library dependency is required.
- The interface uses Inter with system sans-serif fallbacks and does not load an external font.

## Components and Styling

- Use Tailwind CSS as the standard approach for configuring and applying styles in the interface.
- Build the interface from reusable components, keeping each component focused and consistent.
- When a visual pattern repeats, represent it with a reusable component or composition instead of duplicating markup and styles.
- Keep component names and responsibilities clear; avoid abstractions before there is actual repetition.
- Tailwind classes and components should follow this visual direction without introducing separate visual patterns on each page.

## Initial Visual Scope

- Apply these guidelines to the navbar and the first tools interface.
- Use the Liquid Glass treatment on the navbar, chord cards, and loading surface.
- Keep the presentation simple to prioritize feature validation.
- Do not add animations, ornamentation, or interface elements that do not support navigation, reading, or use of the tools.

## Future Refinements

- Palette adjustments may be made as the interface is validated.
