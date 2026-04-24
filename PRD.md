# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Project Name

Net-Change — IT Services Website

---

## Objective

Build a modern, responsive IT services website with clean UI, optimized performance, and scalable structure. The website must clearly present services, projects, and allow user interaction via inquiry forms.

---

## Tech Stack

* Frontend: React.js (or Next.js App Router)
* Styling: SCSS / CSS Modules
* Routing: React Router (if React) / App Router (if Next.js)
* State Management: useState / useContext
* Assets: Local images only (no external URLs)

---

## Core Pages

### 1. Home Page

* Hero section (title, subtitle, CTA button)
* Services overview (3–6 cards)
* Featured projects
* About preview
* Contact CTA section

---

### 2. Services Page

* List of all services
* Each service card includes:

  * Icon (local image)
  * Title
  * Short description
  * “View Details” button

---

### 3. Service Detail Page

* Banner section
* Detailed explanation
* Features list
* Technologies used
* Process steps
* CTA (Contact / Inquiry)

---

### 4. Projects Page

* Grid layout of projects
* Each project includes:

  * Image (local)
  * Title
  * Short description

---

### 5. Project Detail Page

* Project overview
* Problem statement
* Solution provided
* Tech stack used
* Screenshots (local images)
* Results / outcome

---

### 6. Blog Page

* List of blog posts
* Each post includes:

  * Title
  * Thumbnail
  * Short excerpt

---

### 7. Blog Detail Page

* Full blog content
* Structured sections with headings
* Sticky sidebar:

  * Table of contents (active section highlight)

---

### 8. Contact Page

* Contact form:

  * Name
  * Email
  * Message
* Basic validation
* Success message

---

## UI/UX Requirements

* Clean, minimal IT-company style
* Consistent spacing and typography
* Responsive design (mobile + tablet + desktop)
* Navbar:

  * Fixed or sticky
  * Subtle background + border for visibility
* Footer:

  * Company info
  * Links
  * Social icons

---

## Component Structure

* Navbar
* Footer
* HeroSection
* ServiceCard
* ProjectCard
* BlogCard
* SectionWrapper
* Button (reusable)

---

## Functional Requirements

1. Routing between all pages must work correctly
2. Components must be reusable and modular
3. Images must be stored locally in `/assets`
4. No broken links or console errors
5. Smooth scrolling for internal links
6. Active link highlight in navbar

---

## Advanced UI Feature (Important)

### Table of Contents (Blog & Project Detail Pages)

* Display list of sections
* Highlight active section on scroll
* Smooth scroll navigation
* Sticky sidebar layout

---

## Performance Requirements

* Optimize images
* Avoid unnecessary re-renders
* Use lazy loading where possible

---

## Constraints

* Do NOT use random external UI libraries
* Do NOT fetch images from the internet
* Keep code clean and readable
* Do NOT break existing structure while updating

---

## Iteration Plan (Execution Steps)

### Iteration 1

* Setup project structure
* Create Navbar + Footer
* Build Home Page

### Iteration 2

* Build Services Page + Service Detail Page

### Iteration 3

* Build Projects Page + Project Detail Page

### Iteration 4

* Build Blog Page + Blog Detail Page with TOC

### Iteration 5

* Build Contact Page
* Add validation

### Iteration 6

* Improve UI/UX and responsiveness
* Fix all bugs and errors

---

## Definition of Done

* All pages implemented
* Fully responsive UI
* No console errors
* Clean code structure
* Smooth navigation
* All images local and working

---
