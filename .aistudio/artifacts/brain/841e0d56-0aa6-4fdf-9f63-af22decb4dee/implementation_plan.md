# Dashboard Reorder & Uniform Subject Notes Cards

Rearranges the Scholar Notes Dashboard so Recently Opened Files sits beside Today's Schedule for instant document access while Attendance & Analytics expands into a balanced full-width bottom section, and standardizes both individual resource card heights and overall three-pane heights inside Subject Notes.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> All three layout decisions below were confirmed during clarification and will govern execution:

- **Top-Right Recently Opened Files**: Render as a compact vertical file list inside the right column next to Today's Schedule (showing document title, subject code, category label, opened timestamp, and single-line `View` + download icon actions) so nothing clips or scrolls horizontally.
- **Full-Width Attendance & Analytics**: Place in the bottom Dashboard section with subject attendance progress bars on the left and the weekly study hours bar chart on the right in a balanced two-column split.
- **Subject Notes Uniform Sizing**: Enforce consistent height across all three browser panes (desktop stretch with internal scroll for long lists) **and** fixed minimum/uniform height across every resource card in the middle pane using line clamping and footer pinning.

---

## 1. Overview & Core Concept

- **What It Does**: Improves daily study ergonomics by bringing frequently opened PDFs and notes above the fold beside today's classes, giving attendance analytics wider breathing room below, and removing jagged vertical height differences across the Subject Notes library.
- **Target Audience / Persona**: University students in Fall '26 switching quickly between arriving for class, opening recent lecture materials, and browsing subject repositories.
- **Key Value**: Eliminates horizontal table squeezing on desktop, balances visual weight across Dashboard rows, and makes scanning Subject Notes faster with predictable card rhythm.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Dashboard Overview**:
   - Top row pairs **Today's schedule** (`7` columns) with **Recently opened files** (`5` columns) using `items-stretch` so both panels finish on a clean horizontal baseline.
   - Each recent-file row displays a single truncated title line, quiet monospace metadata (`Subject · Category · Opened`), and right-aligned `View` (opens quick preview modal) and `Download` (triggers file download + toast) controls. A header link jumps straight to the full Subject Notes library.
   - Middle row retains the 7-course **Class-wise attendance** compact card strip unchanged.
   - Bottom row anchors `#analytics-section` (**Attendance & analytics**) at full width, preserving the sidebar `Attendance` smooth-scroll target. Left half displays the 4 subject breakdown bars (with live percentages from Today's schedule); right half displays the Mon–Sun study hours bar chart with interactive day hover readouts and a taller, easier-to-read vertical scale.
2. **Subject Notes 3-Pane Library**:
   - All three columns—**Subjects** (`3` cols), **Materials** (`5` cols), and **Document Preview** (`4` cols)—stretch to an equal, viewport-balanced height on desktop (`lg:h-[calc(100vh-14.5rem)] lg:min-h-[600px]`), keeping headers pinned and letting each pane scroll independently when content overflows.
   - Every resource card in the middle pane uses a uniform height structure (`h-[136px]` with `flex flex-col justify-between`), a clamped 2-line title (`line-clamp-2`), single-line truncated metadata, non-wrapping category tag, and a footer pinned cleanly to the bottom border. Whether a card is a class note, slide deck, textbook PDF, or external link, all cards match identically in size.
   - The inline **Document Preview** pane uses `flex-1 overflow-y-auto` on its excerpt canvas so the `Open Full Viewer` and `Download PDF` actions remain anchored cleanly at the bottom edge matching the sibling panes.

### Visual Identity & Theme
- **Aesthetic Direction**: Preserves the exact utilitarian academic editorial aesthetic from the Stitch design system.
- **Color Palette & Mood**: Unchanged warm stone canvas (`--color-light-surface: #FAF8F5`), crisp white lowest containers (`#FFFFFF`), muted low containers (`#F4F2EE`), hairline borders (`#D4D2CD`), slate-indigo secondary accent (`#525C8C`), pale sky (`#D6EDFF`), icy blue (`#ACD7EC`), wisteria (`#8B95C9`), and semantic crimson (`#BA1A1A`) strictly for below-80% attendance alerts.
- **Typography & Hierarchy**: `Space Grotesk` display headings, `Instrument Sans` UI copy/labels, and `Space Mono` with `tabular-nums` for timestamps, counts, and attendance percentages.
- **Component Styling & Layout**: Single-elevation flat cards with 1px hairline borders, 4px default radius, single-line `whitespace-nowrap` action buttons, and generous consistent outer padding (`p-4` to `p-6`).

### Interactive Feedback & Motion
- Existing micro-interactions remain under 200ms (`transition-colors duration-100`, `transition-all duration-200` on attendance bars).
- Empty states inside Subject Notes (when a filter or search returns zero items) center cleanly inside the uniform middle pane height.
- All modal previews, upload flows, delete confirmations, file downloads, and completion toasts remain fully active.

---

## 3. Key Product Decisions & Trade-Offs

- **Compact File List vs. 5-Column Table in Top-Right Dashboard Slot**:
  - *Chosen Approach*: Compact vertical rows with stacked metadata and right-aligned actions.
  - *Why*: A 5-column table inside a 5-column desktop rail forces awkward horizontal scrolling or multi-line title wrapping. A compact list keeps titles legible and every action immediately clickable.
  - *Alternatives Considered*: Keeping the full table with horizontal scroll (causes hidden actions) or widening to 6/6 (squeezes class schedule room/instructor details).
- **Side-by-Side Analytics at Full Width**:
  - *Chosen Approach*: 2-column internal split (subject progress bars on left, weekly study hours chart on right) divided by a subtle hairline rule on desktop.
  - *Why*: Stretching 4 single progress bars across 1,100px+ makes labels and right-aligned percentages hard to scan across the eye-line. Pairing them beside the weekly chart creates compact, readable measure and balanced height.
- **Equal-Height 3 Panes + Uniform Resource Cards**:
  - *Chosen Approach*: Desktop viewport-fitted equal panes with internal scroll + fixed-height resource cards (`line-clamp-2` titles and `mt-auto` footers).
  - *Why*: Eliminates the "one tall pane, two short panes" staircase effect and stops long textbook or playlist titles from stretching individual cards taller than neighbors. On mobile/tablet (`< lg`), panes naturally stack vertically without cramped scroll traps.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌───────────────────────────────────────────────────────────────────────┐
│                    Shared Workspace State Provider                    │
│     (schedule · subjects · recentFiles · resources · toasts)          │
└───────────────────┬───────────────────────────────┬───────────────────┘
                    │                               │
                    ▼                               ▼
┌───────────────────────────────────┐ ┌─────────────────────────────────┐
│          Dashboard View           │ │       Subject Notes View        │
├───────────────────────────────────┤ ├─────────────────────────────────┤
│ Row 1 (12-col, items-stretch)     │ │ 3-Pane Row (lg: equal height)   │
│ ┌─────────────────┬─────────────┐ │ │ ┌────────┬───────────┬────────┐ │
│ │ Today's Schedule│ Recently    │ │ │ │Subjects│ Materials │Preview │ │
│ │ (7 cols)        │ Opened List │ │ │ │(3 cols)│ (5 cols)  │(4 cols)│ │
│ │ • Attendance    │ (5 cols)    │ │ │ │        │ ┌───────┐ │        │ │
│ │   toggle        │ • View/DL   │ │ │ │Scroll  │ │Card H │ │Scroll  │ │
│ └─────────────────┴─────────────┘ │ │ │List    │ │Fixed  │ │Excerpt │ │
│                                   │ │ │        │ ├───────┤ │        │ │
│ Row 2: Class-Wise Attendance (7)  │ │ │        │ │Card H │ │Pinned  │ │
│                                   │ │ │        │ │Fixed  │ │Footer  │ │
│ Row 3: Attendance & Analytics     │ │ │        │ └───────┘ │Actions │ │
│ ┌────────────────┬──────────────┐ │ │ └────────┴───────────┴────────┘ │
│ │ Subject Bars   │ Weekly Study │ │ └─────────────────────────────────┘
│ │ (Left Half)    │ Chart (Right)│ │
│ └────────────────┴──────────────┘ │
└───────────────────────────────────┘
```

### Data Model & State
- Zero schema or storage changes required. Existing `schedule`, `subjects`, `recentFiles`, and `resources` state slices continue to power both screens with live `localStorage` persistence.

### Interactive Component & State Mapping
- **Dashboard `Attendance` Sidebar Link**: Continues scrolling smoothly to `#analytics-section`, which now resides cleanly in the full-width bottom section.
- **Dashboard Attendance Toggle**: Mutates session + subject attendance counts, immediately updating both the middle 7-course strip and the bottom left analytics bars.
- **Dashboard Recently Opened Compact Rows**: `View` sets active preview modal item (with deep link to full PDF viewer or subject library); download icon calls the blob download helper and fires toast feedback.
- **Subject Notes Uniform Resource Cards**: Clicking `View`/`Preview` updates the pinned right-hand preview pane; `Download`/`Watch`/`Open link` fires download or link toast; `Delete` opens confirmation modal and removes the item cleanly without breaking sibling card heights.
