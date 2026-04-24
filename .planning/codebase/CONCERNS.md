# Concerns

## Technical Debt
- **Icon Imports**: `lucide-react` version issues causing lint errors with `Twitter`, `Linkedin`, `Github`.
- **Animation Fragmentation**: Mix of `framer-motion` and custom CSS triggers after partial reverts.
- **Missing Utilities**: `ScrollObserver.tsx` was deleted, breaking existing `data-animate` triggers.

## Performance
- **Heavy Layouts**: Some sections use large background images which may need optimization.
- **Animation Overhead**: Infinite animations need to stay subtle to avoid CPU spikes.

## Scalability
- **Hardcoded Data**: Many sections (Services, Team, Blog) use hardcoded arrays. Moving to a CMS or data files is recommended.
