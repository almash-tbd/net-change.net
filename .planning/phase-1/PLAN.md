# Phase 1: Infrastructure & Icons

## Goals
Restore the essential animation infrastructure and resolve dependency/import issues in the Team section.

## Tasks

### 1. Restore ScrollObserver
- [x] Create `src/components/ScrollObserver.tsx` to handle intersection triggers for `data-animate` and `data-counter`.
- [x] Ensure it's imported in `src/app/layout.tsx`.

### 2. Fix Team Icons
- [x] Audit `lucide-react` available icons for social media.
- [x] Implement `Twitter`, `Linkedin`, `Github` correctly (using aliases or correct names like `X`, `LinkedinIcon` if available, or fallback to generic `Share2`, `Globe`). 
- [x] *Note*: The user reverted to the broken imports, so I must fix them again using verified names.

### 3. Verify System
- [x] Check `animations.css` for any missing keyframes needed for background effects.
- [x] Verify that `framer-motion` and the CSS system co-exist without layout shifts.

## Verification Plan
- [ ] Run `npm run dev` and scroll through all sections.
- [ ] Check console for Lucide import errors.
- [ ] Verify that "Success Projects" counter increments on scroll in `About.tsx`.
