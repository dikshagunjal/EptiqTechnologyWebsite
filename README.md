# Eptiq Technologies Website

A modern, professional 6-page React website for Eptiq Technologies - a product and service-based IT company.

## 🌟 Features

- **6 Complete Pages**: Home, Services, Products, Industries, About, Contact
- **Premium Design**: Modern aesthetics with navy blue and orange color scheme
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Engaging micro-interactions and transitions
- **SEO Optimized**: Proper meta tags and semantic HTML

## 📦 Tech Stack

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **React Icons** - Icon library
- **CSS3** - Custom styling with CSS variables

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed (v16 or higher).

### Installation

1. Navigate to the project directory:
```bash
cd eptiq-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

### Build for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## 📄 Pages

1. **Home** - Hero section with company overview, stats, and service highlights
2. **Services** - Detailed categorization of all IT services offered
3. **Products** - Comprehensive product catalog (ERP, MES, Inventory, Tools Management, etc.)
4. **Industries** - Industries served with beautiful card layouts
5. **About** - Company information, mission, vision, and working process
6. **Contact** - Contact form and company contact details

## 🎨 Design System

The website uses a comprehensive design system with:
- **Colors**: Navy blue primary, orange accents
- **Typography**: Inter for body text, Poppins for headings
- **Components**: Reusable cards, buttons, and form elements
- **Animations**: Smooth transitions and hover effects

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- Mobile devices (< 576px)
- Tablets (< 768px)
- Desktop (> 768px)

## 🔧 Customization

### Updating Colors

Edit the CSS variables in `src/index.css`:
```css
:root {
  --primary-navy: #0a1f44;
  --accent-orange: #ff6b35;
  /* ... other variables */
}
```

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.jsx`
3. Update navigation in `src/components/Header.jsx`

## 📝 Content

Content is sourced from the existing Eptiq Technologies website (https://eptiq.in/) and organized to showcase:
- IT Services (Development, Cloud, AI, Marketing, etc.)
- Software Products (ERP, MES, Inventory Management, etc.)
- Industries served
- Company information

## 🤝 Contributing

This is a custom website built for Eptiq Technologies. For modifications or enhancements, please contact the development team.

## 📧 Contact

For any questions or support:
- Email: info@eptiq.in
- Website: https://eptiq.in/

---

Built with ❤️ by Eptiq Technologies
