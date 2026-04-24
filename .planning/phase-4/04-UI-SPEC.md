# UI Design Contract — Phase 4: Global UI Refinement (LIGHT THEME)

## 📋 Objective
Standardize a clean, high-contrast **Light Theme** across the website. This spec replaces the previous dark theme to ensure maximum readability and a professional "Enterprise SaaS" feel.

## 🎨 1. Color System (Light HDS)
| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Primary** | Electric Cyan | `#00C8FF` | Accents, icons, active states. |
| **Secondary** | Deep Purple | `#9D4EDD` | Secondary buttons, gradients. |
| **Background (Base)** | Pure White | `#FFFFFF` | Main backgrounds. |
| **Background (Light)** | Slate 50 | `#F8FAFC` | Section alternates, containers. |
| **Heading** | Slate 900 | `#0F172A` | All H1-H6 titles. |
| **Text** | Slate 600 | `#475569` | Body copy (high readability). |

## 🔠 2. Typography
- **Headings**: `Inter`, Ultra-Bold (900), Italic, Uppercase, Tracking-tighter (`-0.05em`), Color: `var(--heading)`.
- **Body**: `Inter`, Medium (500), Line-height 1.75, Color: `var(--text)`.

## 🧩 3. Component Standards
### A. The "Clean" Card
- **Background**: `#FFFFFF`.
- **Border**: `2px solid #E2E8F0` (Slate 200).
- **Hover State**: 
  - Border becomes `2px solid var(--primary)`.
  - Box-shadow: `0 15px 40px rgba(0, 0, 0, 0.08)`.

### B. Interactive Buttons
- **Primary**: Solid Electric Cyan, White text (if readable) or Slate 900.
- **Consultation**: Solid Cyan, Black text for high contrast.

## ✅ Verification Dimensions
- [ ] **Contrast**: All text must pass WCAG AA on white background.
- [ ] **Consistency**: No remaining `bg-bg-base` (dark) sections.

## UI-SPEC VERIFIED ✓
**Status**: APPROVED (Pivoted to Light Theme per user request)
