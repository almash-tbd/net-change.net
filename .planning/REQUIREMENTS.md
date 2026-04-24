# Requirements

## 1. Background Animations (High Impact)
Enhance all 10 major sections with subtle, slow-moving (6s–12s) background animations.

### 1.1 Hero Section
- Animated shapes/particles (floating blobs).
- Gradient shift (slow-moving background color).
- Light pulse effects.

### 1.2 Services & Featured Work
- Moving gradient lines (subtle grid feel).
- Hover-triggered backglows for cards.
- Dark overlay gradient transitions.

### 1.3 CTA & Footer
- Bold animated gradient background for CTA.
- Minimal particles and slow gradient shift for Footer.

## 2. Infrastructure & Clean-up
Restore lost functionality and resolve linting errors across the codebase.

### 2.1 Intersection Observer Restoration
- Restore `ScrollObserver.tsx` or implement a more robust replacement to handle `data-animate` triggers for elements that were partially migrated.

### 2.2 Icon Exports Fix
- Resolve the `lucide-react` missing exports for `Twitter`, `Linkedin`, and `Github` in `Team.tsx`.

## 3. Global Motion Quality
- Ensure all animations use `transform` and `opacity` only (GPU acceleration).
- Maintain `prefers-reduced-motion` compliance.
- Speed consistency: 5s–12s loops for all background elements.
