# Design Guidelines: Web Contact Scraper

## Design Approach
**System-Based Approach** inspired by Linear and Notion's clean, utility-focused interfaces. This is a productivity tool prioritizing efficiency, clarity, and ease of use over visual flair.

## Core Design Principles
1. **Clarity First**: Scannable results with clear visual hierarchy
2. **Efficient Interaction**: Minimal clicks to accomplish tasks
3. **Data-Centric**: Information presented in digestible, organized formats
4. **Trust & Reliability**: Professional appearance that instills confidence in the tool's accuracy

---

## Typography

**Font Stack**: Inter (Google Fonts)
- Headings: 600 weight, sizes: 2xl (main title), xl (section headers)
- Body text: 400 weight, base size for labels and descriptions
- Data display: 500 weight, sm size for emails/phones (mono font family for technical data)
- Buttons: 500 weight, base size

**Reading Optimization**: Use monospace font (JetBrains Mono or similar) for displaying emails and phone numbers to improve scannability and technical feel.

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, and 8
- Component padding: p-6 or p-8
- Section gaps: gap-6 or gap-8
- Tight groupings: gap-2 or gap-4
- Generous section separation: mb-8 or mb-12

**Container Strategy**:
- Main application container: max-w-4xl mx-auto (centered, readable width)
- Full viewport height: min-h-screen
- Vertical padding: py-12 or py-16

**Grid Structure**: Single-column primary layout with optional 2-column split for results (emails | phone numbers) on larger screens using `grid grid-cols-1 lg:grid-cols-2 gap-6`

---

## Component Library

### Input Form Section
**URL Input Field**:
- Full-width input with border, rounded corners (rounded-lg)
- Padding: px-4 py-3
- Clear focus states with ring effect
- Placeholder text: "Enter website URL (e.g., https://example.com)"
- Label above input with helpful hint text below in muted style

**Submit Button**:
- Primary CTA style, prominent and inviting
- Padding: px-6 py-3
- Positioned to right of input or below on mobile
- Loading state with spinner when processing
- Disabled state when URL invalid

### Results Display Section
**Section Headers**:
- "Emails Found (X)" and "Phone Numbers Found (X)" with count badges
- Divider line below headers for clear separation

**Data Cards/Lists**:
- Each email/phone displayed in individual card or list item
- Light background to distinguish from page background
- Padding: p-4
- Rounded corners: rounded-md
- Border for subtle definition
- Monospace font for actual contact data
- Hover state: slight background shift for interactivity feedback

**Copy-to-Clipboard Buttons**:
- Icon-only button (clipboard icon) positioned to the right of each contact
- Small size but easily clickable (p-2)
- Tooltip on hover showing "Copy to clipboard"
- Success feedback: icon changes to checkmark briefly after copying

**Empty States**:
- Centered message when no results: "No contacts found" with helpful icon
- Suggestions text: "Try a different URL or check if the page contains contact information"

**Error Display**:
- Alert-style component with icon
- Padding: p-4
- Clear error message with suggestion to retry
- Positioned prominently above results area

### Navigation/Header (Optional minimal header)
**Application Title**: "Contact Scraper" - bold, left-aligned
**Subtitle/Tagline**: Brief description in muted text

---

## Interaction Patterns

1. **Form Submission**: 
   - Enter URL → Submit button activates
   - Loading indicator replaces button text
   - Results slide/fade in below form

2. **Copy Functionality**:
   - Click clipboard icon → instant copy
   - Visual feedback: icon morphs to checkmark for 2 seconds
   - Optional toast notification: "Copied to clipboard"

3. **Multiple Scrapes**:
   - Results persist with form above for easy re-scraping
   - "Clear Results" button to reset

4. **Responsive Behavior**:
   - Mobile: Stacked single column
   - Desktop: Form at top, results in 2-column grid below

---

## Visual Hierarchy

**Priority Order**:
1. URL input form (primary interaction)
2. Submit button (clear CTA)
3. Results count headers
4. Individual contact items
5. Copy actions
6. Error messages (when present)

**Visual Weight Distribution**:
- Form section: 25% of vertical space
- Results section: 75% of vertical space when populated
- Balanced empty state when no results

---

## Accessibility
- All form inputs with proper labels and ARIA attributes
- Focus visible on all interactive elements with ring utility
- High contrast between text and backgrounds
- Keyboard navigation support (Tab through all interactive elements)
- Screen reader friendly result announcements
- Skip to results link for keyboard users

---

## Icons
**Library**: Heroicons (via CDN)
- Clipboard icon for copy actions
- Check icon for success states  
- Alert/Warning icon for errors
- Search/Globe icon for URL input decoration (optional)

---

## Special Considerations
- **Performance**: Display results incrementally if scraping large pages
- **URL Validation**: Visual indicator (green checkmark/red X) next to input as user types
- **Result Organization**: Alphabetical sorting for emails, as-found order for phones
- **Export Option**: "Export All" button to download as CSV/JSON (future enhancement indicator)