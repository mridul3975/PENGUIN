```markdown
# Design System Specification: The Industrial Curator

## 1. Overview & Creative North Star
The visual language of this design system is rooted in **"Industrial Minimalism."** It is an aesthetic that prioritizes the raw architectural beauty of space, the precision of high-end manufacturing, and the clarity of editorial typography. 

Our **Creative North Star** is the concept of the **Digital Gallery**. We treat every interface not as a grid of widgets, but as a curated exhibition. We break the "template" look by utilizing intentional asymmetry, wide-open white space, and a high-contrast relationship between deep obsidian blacks and soft, warm off-whites. This system rejects the clutter of traditional UI, favoring "breathing room" that forces the user’s focus onto content and primary actions.

---

## 2. Colors
Our palette is a sophisticated blend of architectural neutrals and high-impact functional accents.

### The Foundation
*   **Surface & Background (`#faf9f5`):** This is our "Canvas." It is not a sterile white, but a warm, limestone-inspired neutral that reduces eye strain and feels premium.
*   **Primary (`#000000`):** Used for anchors. It represents the "Industrial" weight—solid, heavy, and authoritative.

### Tonal Hierarchy
We use the `surface-container` tiers to define information architecture:
*   **Surface Container Lowest (`#ffffff`):** Reserved for the highest-level cards or floating elements.
*   **Surface Container High/Highest (`#e9e8e4` / `#e3e2df`):** Used to "recess" sections or create structural contrast without borders.

### The Rules of Engagement
*   **The "No-Line" Rule:** Prohibit the use of 1px solid borders for sectioning. Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` sidebar sitting against a `surface` main content area provides all the separation a premium UI needs.
*   **Signature Textures:** For high-priority CTAs or hero moments, apply a subtle gradient transitioning from `primary` (#000000) to `primary-container` (#3c3b3b). This adds a "machined metal" depth that prevents the black from feeling flat.
*   **The Glass Rule:** For floating navigation or overlays, utilize the `surface` color at 80% opacity with a `20px` backdrop blur. This ensures the "Gallery" background bleeds through, maintaining environmental context.

---

## 3. Typography
The typography system uses a "Dual-Engine" approach to balance art and engineering.

*   **The Art Director (Manrope):** Used for `display` and `headline` roles. Manrope’s geometric yet open structure provides the "Modern Editorial" feel. Use large scales (e.g., `display-lg` at 3.5rem) with tighter letter-spacing (-0.02em) to create an authoritative presence.
*   **The Technical Engineer (Inter):** Used for `title`, `body`, and `label` roles. Inter provides maximum legibility for technical data, filenames, and descriptions.

**Hierarchy Note:** Always pair a `headline-lg` in Manrope with a `body-md` in Inter. This high-contrast pairing between "curated headline" and "functional data" is what creates the premium editorial feel.

---

## 4. Elevation & Depth
In this design system, depth is a matter of "Tonal Stacking," not artificial lighting.

*   **The Layering Principle:** Instead of shadows, stack containers. Place a `surface-container-lowest` card on a `surface-container-low` section. This creates a "soft lift" that feels architectural rather than digital.
*   **Ambient Shadows:** If a floating state is required (e.g., a modal), use an ultra-diffused shadow. 
    *   *Formula:* `0px 24px 48px rgba(27, 28, 26, 0.06)`. The shadow must be a tinted version of `on-surface` to mimic natural light.
*   **The "Ghost Border":** Per the reference aesthetic, cards may use a border only if it is "Ghosted." Use the `outline-variant` token (#c6c6c6) at **20% opacity**. It should be felt rather than seen.
*   **Roundedness:** We lean into organic industrialism.
    *   **Buttons/Chips:** Use `full` (9999px) for a "pill" shape that feels tactile and modern.
    *   **Cards:** Use `DEFAULT` (1rem) to maintain a soft, approachable structure.

---

## 5. Components

### Buttons
*   **Primary:** Background: `primary` (#000000); Text: `on-primary` (#e5e2e1). Shape: `full` (pill). 
*   **Secondary:** Background: `none`; Border: `outline` at 20%; Text: `on-surface`.
*   **Interaction:** On hover, the Primary button should scale slightly (1.02x) rather than just changing color.

### Cards & Lists
*   **Forbid Divider Lines:** Never use a horizontal rule to separate list items. Use vertical padding (from the `lg` spacing scale) and subtle `surface-variant` backgrounds on hover to indicate row selection.
*   **The "Mitrex" Card:** As seen in the reference, cards should be `surface-container-lowest` with a `Ghost Border`. Action icons (like the download arrow) should be nestled in the bottom right with ample padding to maintain the "Gallery" look.

### Chips (Action & Filter)
*   Used for status or small actions. Use `surface-container-high` for the background with `label-md` typography. When "Selected," use the `tertiary` (#771400) or `primary` (#000000) to provide a punch of industrial color.

### Input Fields
*   Text inputs should forgo the four-sided box. Use a `surface-container-low` background with a `2px` bottom-only border in `outline`. This keeps the UI feeling light and "open."

---

## 6. Do's and Don'ts

### Do
*   **DO** use extreme whitespace. If you think there is enough space, add 16px more.
*   **DO** align text to a strict baseline grid to maintain the industrial "machined" feel.
*   **DO** use `tertiary` (#771400) sparingly for high-alert items or successful states (like the orange checkmark in the reference), as it provides a sophisticated pop against the neutrals.

### Don't
*   **DON'T** use standard 1px black borders. It breaks the "premium" illusion and makes the UI look like a wireframe.
*   **DON'T** use pure grey shadows. Always tint shadows with the `on-surface` color to maintain warmth.
*   **DON'T** crowd the corners. Elements should always have at least `1rem` of internal padding from the container edge.
*   **DON'T** use more than two font weights in a single view. Let size and color (using `on-surface-variant`) do the work of hierarchy.

---

**Director's Closing Note:** Remember, this system is about the *absence* of noise. Every element you add must earn its place on the canvas. If a border doesn't help the user, remove it. If a shadow feels heavy, replace it with a color shift. Build for the curator, not the collector.```