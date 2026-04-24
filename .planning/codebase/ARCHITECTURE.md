# Architecture

## Component Model
- **Functional Components**: React with Hooks.
- **Client Components**: Most UI sections are marked with `"use client"`.
- **Layouts**: Next.js App Router layouts for global state and headers/footers.

## Animation Architecture
- **Framer Motion**: Used for some complex interactions (Stats, Team, ServiceHighlights).
- **CSS-Triggered**: Elements with `data-animate` are intended to be triggered via `is-visible` class (IntersectionObserver pattern).
