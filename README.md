# Prasanna's Portfolio

A modern, responsive 3D portfolio website built with **React**, **Vite**, and **Three.js**. Showcasing my projects, skills, experience, and services as a Full Stack Developer and Data Science Enthusiast.

## Features

- **3D Interactive Elements** - Smooth animations and 3D models using Three.js and React Three Fiber
- **Responsive Design** - Fully optimized for mobile, tablet, and desktop with Tailwind CSS
- **Modern UI/UX** - Clean, minimalist design with smooth scrolling and hover effects
- **Project Showcase** - Display of featured projects with live demos and detailed descriptions
- **Experience Timeline** - Professional experience and internship details
- **Skills Section** - Organized display of technical skills and technologies
- **Contact Section** - Easy way to get in touch
- **Performance Optimized** - Fast load times with lazy loading and asset optimization

## Tech Stack

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Parallax Tilt** - Tilt effects on components

### Build Tools

- **ESLint** - Code quality and linting
- **PostCSS** - CSS transformations

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/DuvvuLakshmiPrasanna/DuvvuLakshmiPrasanna-Prasanna_Portfolio.git
cd DuvvuLakshmiPrasanna-Prasanna_Portfolio
```

2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Experience.jsx
│   ├── Feedbacks.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Tech.jsx
│   ├── Works.jsx        # Projects section
│   ├── canvas/          # 3D components
│   │   ├── Ball.jsx
│   │   ├── Computers.jsx
│   │   ├── Earth.jsx
│   │   └── Stars.jsx
├── constants/           # Constants and project data
├── hoc/                 # Higher-order components
├── utils/               # Utility functions
├── assets/              # Images and icons
├── styles/              # Global and component styles
└── App.jsx              # Main app component
```

## Projects Included

1. **AI World** - Multi-feature AI tools platform with interactive sections
2. **Placify** - Student-focused career guidance website
3. **Notice Hub** - Digital notice board web application

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

This portfolio is optimized for deployment on:

- **GitHub Pages**
- **Vercel**
- **Netlify**
- Any static hosting platform

Update the `base` URL in `vite.config.js` if deploying to a subdirectory.

## Performance Optimizations

- Lazy loading of images and components
- Code splitting with Vite
- Image optimization with ImageKit CDN
- Responsive asset loading based on device

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Author

**Prasanna Duvvu**

- Portfolio: https://duvvulakshmiprasanna.github.io/Prasanna_Portfolio/
- GitHub: https://github.com/DuvvuLakshmiPrasanna
- Email: duvvulakshmiprasanna@gmail.com

## License

This project is open source and available under the MIT License.

## Acknowledgments

- React and Vite communities for excellent tools and documentation
- Three.js for 3D graphics capabilities
- Tailwind CSS for styling utilities
- Framer Motion for smooth animations
