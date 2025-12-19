# Users Table Application

Angular application with advanced filtering, sorting, and pagination features for managing user data.

## Features

- **Advanced Filtering**
  - Text search (name, email)
  - Multi-select filters (position, level, technology, employment type)
  - Real-time filtering with debouncing
  - Reactive Forms integration with ControlValueAccessor

- **Sorting**
  - Sort by any column (name, email, position, level, technology, age, salary)
  - Ascending/descending toggle
  - Material Design sort indicators

- **Pagination**
  - Classic pagination (20 items per page)
  - Infinite scroll mode
  - Toggle between modes
  - Auto-scroll to top on page change

- **Data Management**
  - 1000 mock users
  - Resolver-based data loading
  - Centralized filter state
  - Independent service-based architecture

## Tech Stack

- **Framework:** Angular 21
- **UI Library:** Angular Material 21
- **Forms:** Reactive Forms
- **Styling:** SCSS
- **Testing:** Vitest
- **Build Tool:** Angular CLI

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm 10.9.3

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`

### Build

```bash
npm run build
```

Build artifacts will be stored in the `dist/` directory.

### Testing

```bash
npm test
```

## Project Structure

```
src/app/
├── api/                    # API service
├── components/
│   ├── filter/            # Text filter component
│   ├── multiselect-filter/ # Multi-select filter component
│   └── users-table/       # Main table component
├── models/                # Data models
├── pages/
│   └── users/            # Users page
├── resolvers/            # Route resolvers
└── services/
    ├── data-service.ts
    ├── table-filter-service.ts
    ├── table-sort-service.ts
    ├── pagination-service.ts
    ├── infinite-scroll-service.ts
    └── id-name-mapper-service.ts
```

## Architecture

### Component Pattern

- **Smart Components:** Handle business logic and state management
- **Dumb Components:** Pure presentational components with ControlValueAccessor
- **Services:** Reusable business logic (filtering, sorting, pagination)

### State Management

- Reactive Forms for filter state
- Signals for UI state
- Service-based state for data transformation

### Filtering System

- **Text Filters:** Name and email with debouncing (300ms)
- **Multi-select Filters:** Position, level, technology, employment type
- **Empty State Handling:** Empty filters show all data
- **Combined Filters:** All filters work together seamlessly

## Key Services

### TableFilterService

Handles all filtering logic with support for text and multi-select filters.

### TableSortService

Generic sorting service for any data type with Material Sort integration.

### PaginationService

Calculates pagination slices for classic pagination mode.

### InfiniteScrollService

Manages infinite scroll state and data loading.

## Testing

Comprehensive unit tests for core services:

- TableFilterService (18 test cases)
- Coverage: Text filters, multi-select filters, combined filters, edge cases, state management

## Performance Optimizations

- OnPush change detection strategy
- Debounced filter inputs (300ms)
- Distinct filter state changes
- Efficient array operations
- IntersectionObserver for infinite scroll

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

