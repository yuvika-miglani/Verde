# Verde - Digital Twin for CO₂ Emissions in Urban Settings

Verde is a cutting-edge React.js web application that serves as a digital twin platform for visualizing, analyzing, and optimizing CO₂ emissions in urban environments. The platform is specifically designed for green architects, city planners, and environmental researchers

## Features

- **Interactive 3D City Mapping**: Utilizes CesiumJS for realistic 3D visualization of urban environments
- **CO₂ Hotspot Identification**: Real-time mapping of carbon emission hotspots in red
- **Drag-and-Drop Interventions**: Simulate the impact of green solutions like CO₂ capture units and vertical gardens
- **Subscription Models**: Multiple pricing tiers for different user needs
- **User Authentication**: Secure login and signup with role-based access
- **Dark Green & Black Aesthetic**: Modern UI with edgy animations and terminal effects

## Technology Stack

- **Frontend**: React.js with JSX
- **3D Visualization**: CesiumJS via Resium
- **Routing**: React Router
- **Animations**: Framer Motion
- **UI Components**: Styled Components
- **Particle Effects**: tsParticles
- **Build Tool**: Vite

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/            # Page components
├── styles/           # Global styles
├── assets/           # Static assets
├── App.jsx           # Main app component
└── main.jsx          # Entry point
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Key Components

### Opening Animation
An engaging entrance animation with particle effects and a loading spinner.

### Header
Navigation bar with links to Home, About, Services, Dashboard, and authentication buttons.

### Home Page
Landing page with hero section, features, and call-to-action.

### About Page
Information about the Verde mission and team.

### Services Page
Detailed service descriptions and subscription plans.

### Login/Signup
Authentication pages with form validation.

### Dashboard
Main application interface featuring:
- Project details form
- CO₂ intervention tools
- Applied interventions list
- 3D map visualization (CesiumJS)

## Customization

To customize the application:

1. Update colors in `src/styles/App.css`
2. Modify component styles in their respective CSS files
3. Add new pages in the `src/pages/` directory
4. Extend functionality in the component files

## Deployment

Build the application for production:

```bash
npm run build
```

The output will be in the `dist/` directory, ready for deployment to any static hosting service.


## 📞 Contact


For inquiries, please reach out to [yuvika.miglani@gmail.com](mailto:yuvika.miglani@gmail.com).

## License

This project is proprietary and confidential. All rights reserved.
