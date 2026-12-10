# foodfind-live-search
A responsive food menu application featuring real-time search and filtering using JavaScript. FoodFind provides the foundation for a food discovery experience, with a clean layout, food-focused styling and responsive design.

## Overview

FoodFind is a frontend web project centred around a modern food discovery and menu browsing experience. Its design combines a warm colour palette, clean typography, structured content sections and responsive layouts to create an approachable food-focused interface.

The project includes a foundational HTML structure, CSS styling and a JavaScript entry point. Its stylesheet establishes the visual design for key interface elements, including the navigation header, hero section, food menu, search interface, category filters, food cards and shopping cart panel.

## Key Design Features

The project includes styling for the following interface components:

- **Responsive Navigation:** A structured header with branding, navigation links and a shopping cart indicator.
- **Hero Section:** A prominent introductory section with supporting text, visual content and a primary call-to-action.
- **Food Menu Layout:** A structured menu section designed to display food items in a responsive grid.
- **Search Interface:** A search bar layout designed for food discovery.
- **Category Filters:** Interactive-style filter chips for organising menu categories.
- **Food Cards:** Dedicated card layouts with image areas, food descriptions, ratings, category tags and pricing.
- **Shopping Cart Interface:** Styling for a slide-in cart panel, item quantities, cart totals and checkout controls.
- **Empty Results State:** A dedicated layout for displaying search results when no matching items are found.
- **About Section:** A content area for communicating the project's purpose.
- **Responsive Footer:** A structured footer that adapts to different screen sizes.

These components are represented in the project's stylesheet and provide a foundation for the corresponding application interface.

## Technology Stack

FoodFind uses standard frontend web technologies:

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure and content |
| CSS3 | Layout, styling, responsive design and visual presentation |
| Vanilla JavaScript | Browser-side scripting and application entry point |
| Google Fonts | Typography using DM Sans and Playfair Display |

The project uses native HTML, CSS and JavaScript without requiring a frontend framework.

## Project Structure

```text
foodfind-live-search-main/
│
├── index.html
├── README.md
├── style.css
├── .gitignore
│
└── src/
    ├── css/
    │   └── style.css
    │
    └── js/
        └── script.js
```

### File and Directory Descriptions

| File/Directory | Description |
|---|---|
| `index.html` | Main HTML entry point for the application. Defines the document structure and references the application styles and JavaScript. |
| `README.md` | Project documentation containing the overview, setup instructions and technical information. |
| `style.css` | Main visual design stylesheet containing the extended FoodFind interface styling, colour variables, layouts and responsive breakpoints. |
| `src/css/style.css` | Base stylesheet containing the global CSS reset and foundational body styling. |
| `src/js/script.js` | JavaScript entry point for browser-side application scripting. |
| `.gitignore` | Git ignore configuration file. |

## User Interface and Styling

The visual design uses a warm, food-inspired colour palette and a combination of modern sans-serif and serif typography.

### Colour Palette

The extended stylesheet defines the following CSS custom properties:

| Variable | Colour | Purpose |
|---|---|---|
| `--orange` | `#ed6a2c` | Primary accent colour |
| `--orange-dark` | `#d9531d` | Darker accent and hover states |
| `--ink` | `#292929` | Primary text and dark interface elements |
| `--muted` | `#77736e` | Secondary text |
| `--cream` | `#fffaf3` | Main background |
| `--paper` | `#ffffff` | Card and surface backgrounds |
| `--line` | `#eee5da` | Borders and dividers |
| `--green` | `#667b55` | Secondary accent |

### Typography

The extended stylesheet imports two Google Fonts:

- **DM Sans:** Used for general interface text, navigation, descriptions and supporting content.
- **Playfair Display:** Used for prominent headings and selected display elements.

### Responsive Design

The extended stylesheet includes responsive breakpoints at:

- **800px:** Adjusts the hero layout, food card grid and navigation spacing.
- **600px:** Optimises the interface for mobile devices, including a single-column hero and food card layout, adjusted navigation and mobile-friendly spacing.

The layouts use CSS Grid, Flexbox, fluid sizing and responsive typography to accommodate different screen sizes.

## Getting Started

### Prerequisites

To work with the project, you need:

- A modern web browser (Chrome, Firefox, Edge or Safari).
- A code editor such as Visual Studio Code.
- Basic knowledge of HTML, CSS and JavaScript.


### Installation

**1. Clone the repository**

```bash
git clone <repository-url>
```

**2. Navigate to the project directory**

```bash
cd foodfind-live-search-main
```

**3. Open the project**

Open the project folder in your preferred code editor.

### Running the Application

Since the project uses standard HTML, CSS and JavaScript, it can be opened directly in a web browser.

To stop the server, press `Ctrl + C` in the terminal.

## JavaScript Entry Point

The project uses a dedicated JavaScript file located at:

```text
src/js/script.js
```

The current script contains an application startup confirmation:

```javascript
console.log("FoodFind application loaded successfully!");
```

This provides a basic indication that the JavaScript entry point has loaded successfully in the browser.



## Browser Compatibility

The project uses standard HTML5, CSS3 and JavaScript features supported by modern browsers.

Recommended browsers include:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Apple Safari


## Acknowledgements

- Google Fonts for the DM Sans and Playfair Display typefaces.

---

