# Bitscale Dashboard - Project Report

## Overview

This project is a modern dashboard interface built for Bitscale, a data management platform. The dashboard provides users with a clean, intuitive interface to manage grids, workbooks, and access various features like finding companies and people. I built this using Next.js 14 with the App Router, which gave me a solid foundation for a scalable React application.

## Technology Stack

I chose Next.js 14 because it offers great performance out of the box and the App Router makes routing straightforward. For styling, I went with Tailwind CSS since it lets me build responsive layouts quickly without writing custom CSS. TypeScript was a must-have for catching errors early and making the codebase more maintainable.

**Core Technologies:**
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- React Icons (for consistent iconography)

## Project Structure

I organized the project into a few main directories:

```
fullstack_web/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Main dashboard page
│   ├── layout.tsx         # Root layout wrapper
│   └── globals.css        # Global styles and animations
├── components/            # React components
│   ├── TopHeaderBar.tsx   # Header with progress, user profile, welcome section
│   ├── LeftSidebar.tsx   # Navigation sidebar
│   ├── MainContentArea.tsx # Main content with cards and grids table
│   └── FindPeopleModal.tsx # Modal for finding people
├── config/                # Configuration management
│   ├── app.config.json   # All hardcoded values in one place
│   └── config.ts         # Type-safe config accessors
└── public/                # Static assets
    └── bitscale-logo.png
```

The structure is pretty flat - I kept components at the root level instead of nesting them too deeply. This makes it easier to find things and keeps imports simple.

## Architecture & Design Decisions

### Component Organization

I consolidated related components into single files rather than creating separate files for each small component. For example, `TopHeaderBar.tsx` contains all the header-related components like `ProgressIndicator`, `BoosterPlanButton`, `UserProfile`, etc. This approach reduces file clutter while keeping related code together.

### Configuration Management

One thing I learned early on is that hardcoding values makes maintenance a nightmare. So I created a centralized config system:

- `app.config.json` - Stores all static data (user info, button labels, table data, etc.)
- `config.ts` - Provides type-safe helper functions to access the config

This makes it super easy to update content without touching component code. Want to change a button label? Just update the JSON file.

### State Management

I used React's built-in hooks for state management:
- `useState` for local component state (active tabs, search queries, modal visibility)
- `useMemo` for optimizing the search filter in the grids table
- `useEffect` for auto-advancing the carousel

No need for Redux or Context API here since the state is mostly local to components.

## Key Features & Implementation

### 1. Responsive Layout

The dashboard uses a flexbox-based layout that prevents scrolling at the page level. The main container has `h-screen overflow-hidden`, and only specific sections (like the grids table) have internal scrolling. This creates a more app-like experience.

### 2. Dynamic Carousel

The "Latest from Bitscale" section features a carousel that:
- Auto-advances every 4 seconds
- Supports touch/swipe gestures
- Shows a pill-shaped indicator connecting two dots
- Changes colors dynamically based on the active card

I implemented this using `useState` for tracking the current index and `useEffect` for the auto-advance timer. The swipe detection uses touch events to calculate swipe distance.

### 3. Search Functionality

The grids table has real-time search that filters by name, editor, or last edited date. I used `useMemo` to optimize the filtering so it only recalculates when the search query changes. The search is case-insensitive and matches partial strings.

### 4. Modal System

The "Find People" modal is a two-panel layout:
- Left panel: Filter options with various input types
- Right panel: Results area with empty state illustration

I managed modal visibility with `useState` in the parent component and passed handlers down as props. The modal uses a backdrop overlay and prevents event bubbling when clicking inside.

### 5. Icon System

Instead of creating custom SVGs for every icon, I used `react-icons` which provides a consistent set of icons from popular icon libraries. This saved a lot of time and ensures visual consistency.

## Workflow & Development Process

### Initial Setup

1. Created Next.js project with TypeScript
2. Configured Tailwind CSS
3. Set up the basic folder structure

### Development Approach

I built the dashboard section by section:

1. **Top Header Bar** - Started with the progress indicator and user profile
2. **Left Sidebar** - Implemented navigation with active state management
3. **Main Content** - Built the carousel and grids table
4. **Modal** - Added the Find People modal last

For each section, I:
- Created the component structure first
- Added styling to match the design
- Implemented interactivity (clicks, state changes)
- Refactored to use the config system

### Refactoring Phase

After getting everything working, I went through a refactoring phase:
- Moved all hardcoded values to `app.config.json`
- Created helper functions in `config.ts` for type-safe access
- Consolidated small components into parent files
- Added proper TypeScript interfaces

### Deployment

I deployed the project to Vercel, which integrates seamlessly with Next.js. The deployment process was straightforward:
1. Build the project locally to check for errors
2. Push to Git (or deploy directly via Vercel CLI)
3. Vercel automatically builds and deploys

## Challenges & Solutions

### Challenge 1: Preventing Page Scrolling

Initially, the entire page was scrollable which didn't match the design. I solved this by:
- Adding `h-screen overflow-hidden` to the main container
- Making only specific sections scrollable with `overflow-y-auto`
- Adjusting padding and heights to fit content within the viewport

### Challenge 2: Carousel Animation

Getting the pill-shaped indicator to animate smoothly was tricky. I:
- Created a custom CSS animation using `@keyframes`
- Used React state to trigger re-animation on index change
- Applied dynamic colors based on the active card index

### Challenge 3: Browser Compatibility for Alerts

Some browsers block alerts in certain contexts. I fixed this by:
- Using `window.alert` explicitly
- Adding `typeof window !== 'undefined'` checks for SSR safety
- Ensuring alerts are triggered directly from user interactions

## Code Quality & Best Practices

### TypeScript Usage

I used TypeScript interfaces for all component props, which caught several potential bugs during development. The config system is also fully typed, so I get autocomplete and type checking when accessing configuration values.

### Component Reusability

Components like `LatestFromBitscaleCard` are designed to be reusable. They accept props for all dynamic content, making it easy to display different cards in the carousel.

### Performance Optimizations

- Used `useMemo` for expensive filtering operations
- Implemented proper key props in lists
- Avoided unnecessary re-renders by keeping state local

### Accessibility

While not fully implemented, the structure supports accessibility:
- Semantic HTML elements
- Proper button roles
- Keyboard navigation support (where applicable)

## Future Improvements

If I were to continue working on this project, I'd:

1. Add proper routing for different dashboard sections
2. Implement real API integration for data fetching
3. Add loading states and error handling
4. Implement proper authentication
5. Add unit tests for critical components
6. Optimize images with Next.js Image component
7. Add dark mode support

## Conclusion

This project gave me hands-on experience with modern React development using Next.js. The component-based architecture makes the code maintainable, and the config system makes it easy to update content. The dashboard is fully functional for the current requirements and provides a solid foundation for future enhancements.

The deployment on Vercel ensures the application is accessible and performs well. Overall, I'm satisfied with how the project turned out and the techniques I learned along the way.

