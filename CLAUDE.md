# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This repository contains a modular static website for EDMFG (Electronic Design Automation Manufacturing Group), featuring a main corporate website and multiple specialized product/service pages.

## Project Structure

The website uses a modular architecture with shared components:

- **Main entry point**: `edmfg_refactored.html` - Corporate homepage with complete navigation
- **Shared components**:
  - `header.html` - Navigation header loaded dynamically
  - `style.css` - Global stylesheet
  - `main.js` - Shared JavaScript functionality
- **Individual pages**: Separate HTML files for each section (company info, products, services)
- **Static assets**: `resources/` directory containing images and other assets

## Development Workflow

### Running the Development Server
```bash
npm install    # Install http-server dependency
npm start      # Start development server at http://localhost:8080
```

### Viewing Pages Directly
```bash
# Open the main homepage
start edmfg_refactored.html

# Individual pages can be opened directly but may lack full navigation
start company_overview.html
start questa_products_webpage.html
```

## Architecture Overview

### Modular Design Pattern
The website follows a component-based architecture:

1. **Dynamic Header Loading**: Each page loads `header.html` via JavaScript fetch, ensuring consistent navigation across all pages
2. **Shared Styling**: All pages reference `style.css` for consistent visual design
3. **Shared Functionality**: `main.js` provides common JavaScript features like mobile navigation
4. **Individual Content Pages**: Each page focuses on specific content while maintaining the overall site structure

### Key Pages and Structure

**Main Website (`edmfg_refactored.html`)**:
- Corporate homepage with hero section, services overview, and contact information
- Dynamically loads header navigation
- Includes mobile-responsive navigation overlay

**Navigation Structure** (`header.html`):
- 회사소개 (Company): `company_overview.html`, `ceo_message.html`
- 제품 (Products): `questa_products_webpage.html`, `prodesign_systems.html`, `coventor_platform.html`, `concept_engineering.html`
- 솔루션 (Solutions): `do254_compliance.html`, `verification_services.html`
- 서비스 (Services): `technical_consulting.html`, `system_integration.html`, `training.html`
- 문의하기 (Contact): `contact.html`

**Specialized Pages**:
- `questa_products_webpage.html` - Comprehensive Siemens EDA Questa verification tools showcase
- Service-specific pages for different EDMFG offerings
- Company information and contact pages

## Technical Implementation

### JavaScript Architecture
- **Component initialization**: `initializeHeader()` function in `main.js` sets up navigation after header loads
- **Mobile navigation**: Responsive menu system with overlay for mobile devices
- **Dynamic loading**: Header component loaded via fetch API for modularity
- **Event handling**: Dropdown menus, mobile toggles, and responsive behavior

### CSS Architecture
- **External stylesheet**: `style.css` provides all styling (no inline CSS)
- **Responsive design**: Mobile-first approach with CSS Grid and Flexbox
- **Korean typography**: Optimized for Korean language content with English technical terms
- **Component styling**: Modular CSS classes for header, navigation, and page-specific elements

### Content Management
All content is static HTML with Korean language primary content and English technical terminology. Each page contains hardcoded content specific to its section. Navigation links are managed in `header.html` and automatically included across all pages.

The modular approach allows for:
- Easy addition of new pages by creating HTML files and updating header navigation
- Consistent styling and functionality across all pages
- Maintainable codebase with separation of concerns