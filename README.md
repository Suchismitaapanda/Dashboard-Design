# Dashboard Design

A modern, responsive analytics dashboard built with React, Vite, and Tailwind CSS. Features real-time data visualization with charts, filtering capabilities, and an intuitive user interface.

## Features

- 📊 **Interactive Charts** - Bar charts and data visualizations using Recharts
- 🎨 **Modern UI** - Built with Tailwind CSS for responsive design
- 📱 **Responsive Layout** - Works seamlessly on desktop and mobile devices
- 🔍 **Filtering** - Filter data by multiple referrer categories
- 🚀 **Fast Performance** - Built with Vite for optimized builds
- 💬 **Toast Notifications** - Action feedback with toast messages

## Project Structure

```
src/
├── components/
│   ├── ActionToast.jsx          # Toast notification component
│   ├── ChartsSection.jsx        # Deals amount chart section
│   ├── Header.jsx               # Main header with branding
│   ├── Pageheader.jsx           # Page-level header with filters
│   ├── PlatformValueChart.jsx   # Platform value visualization
│   ├── RevenueSection.jsx       # Revenue analytics section
│   ├── Sidebar.jsx              # Navigation sidebar
│   ├── TopBar.jsx               # Top navigation bar
│   └── UserStats.jsx            # User statistics components
├── App.jsx                       # Main app component
├── main.jsx                      # Entry point
└── index.css                     # Global styles
```

## Dependencies

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - React charting library
- **Lucide React** - Icon library
- **PostCSS** - CSS transformation tool

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Dashboard_Design
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

Create a production-optimized build:
```bash
npm run build
```

## Preview

Preview the production build locally:
```bash
npm run preview
```

## Configuration Files

- **vite.config.js** - Vite configuration
- **tailwind.config.js** - Tailwind CSS configuration
- **postcss.config.js** - PostCSS configuration
- **netlify.toml** - Netlify deployment configuration
- **vercel.json** - Vercel deployment configuration

## Key Components

### PageHeader
A header component with title, subtitle, and filter options.

### ChartsSection (DealsSection)
Displays deals amount broken down by referrer category with an interactive bar chart.

### Sidebar
Navigation sidebar with icon rail and collapsible menu sections.

### RevenueSection
Shows revenue statistics and key performance indicators.

### UserStats
Displays user-related statistics including tables and platform analytics.

## Styling

The dashboard uses Tailwind CSS for styling with a custom color scheme:
- Primary accent: Pink (#EA4C89, #E1306C)
- Background: Light gray (#f4efef)
- Text: Dark gray and gray tones

## Features in Development

- [ ] Real-time data updates
- [ ] Export data functionality
- [ ] Custom date range filtering
- [ ] Dark mode support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is part of an assignment.

## Contributing

For local development, ensure all changes pass the build process:
```bash
npm run build
```

## Support

For issues or questions, please refer to the project documentation or contact the development team.
