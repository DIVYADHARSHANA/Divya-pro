# Smart Classroom Frontend

React-based web interface for managing classroom timetables.

## Prerequisites

- **Node.js 14+**
- **npm 6+** or **yarn 1.22+**

## Project Structure

```
frontend/
├── public/
│   ├── index.html - Main HTML file
│   ├── manifest.json - PWA manifest
│   └── robots.txt - SEO configuration
├── src/
│   ├── components/
│   │   ├── AddSchedule.js - Form to add schedules
│   │   ├── ViewSchedule.js - Display schedules table
│   │   └── Navbar.js - Navigation component
│   ├── pages/
│   │   └── Home.js - Home page
│   ├── services/
│   │   └── api.js - API service layer
│   ├── App.js - Main app component
│   ├── App.css - App styles
│   ├── index.js - React entry point
│   └── index.css - Global styles
├── package.json - Dependencies and scripts
├── .env.example - Environment variables template
├── Dockerfile - Container configuration
├── nginx.conf - Nginx configuration
└── README.md
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create `.env` file from template:

```bash
cp .env.example .env
```

Edit `.env` if needed:
```
REACT_APP_API_URL=http://localhost:8080/api
```

### 3. Start Development Server

```bash
npm start
```

The app will open automatically at `http://localhost:3000`

## Available Scripts

### Development

```bash
npm start
```

Runs the app in development mode with hot reload.

### Production Build

```bash
npm run build
```

Creates optimized production build in the `build/` directory.

### Testing

```bash
npm test
```

Runs the test suite in interactive mode.

### Eject Configuration

```bash
npm run eject
```

**Note:** This is a one-way operation. Once done, you can't use `npm eject` again.

## Features

### Components

#### Navbar
- Navigation between pages
- Links to Home, Add, and View screens

#### Home Page
- Welcome screen with application title
- Brief description

#### Add Schedule
- Form to add new timetable entries
- Fields: Subject, Teacher, Room, Time
- Input validation
- Error and success messages
- Loading state during submission

#### View Schedule
- Displays all schedule entries in a table
- Loading indicator
- Error handling
- Empty state message

## API Integration

### API Service (`services/api.js`)

Centralized API client with methods:

```javascript
scheduleAPI.addSchedule(data)        // Add new schedule
scheduleAPI.getAllSchedules()         // Get all schedules
scheduleAPI.getScheduleById(id)       // Get schedule by ID
scheduleAPI.updateSchedule(id, data)  // Update schedule
scheduleAPI.deleteSchedule(id)        // Delete schedule
```

### Configuration

Base URL is configurable via environment variables:

```
REACT_APP_API_URL=http://localhost:8080/api
```

## Styling

### CSS Architecture

- **index.css** - Global styles and resets
- **App.css** - Component-specific styles with CSS variables

### CSS Variables

```css
--primary-color: #007bff
--secondary-color: #6c757d
--success-color: #28a745
--danger-color: #dc3545
--navbar-bg: #222
--border-color: #ddd
```

### Responsive Design

- Mobile-first approach
- Container max-width: 1200px
- Flexible layouts
- Touch-friendly buttons and inputs

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Docker Deployment

### Build Image

```bash
docker build -t classroom-frontend:latest .
```

### Run Container

```bash
docker run -d \
  --name classroom-frontend \
  -p 80:80 \
  -e REACT_APP_API_URL=http://backend:8080/api \
  classroom-frontend:latest
```

Access at `http://localhost`

## Configuration for Different Environments

### Development
```bash
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_ENV=development
```

### Production
```bash
REACT_APP_API_URL=https://api.example.com
REACT_APP_ENV=production
```

## Troubleshooting

### Port 3000 Already in Use

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### API Connection Error

1. Verify backend is running: `http://localhost:8080`
2. Check REACT_APP_API_URL in .env
3. Verify CORS settings in backend

### Build Fails

```bash
# Clear cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules

# Reinstall
npm install
```

### Async Data Issues

- Check browser console for API errors
- Verify backend response format
- Check network tab in DevTools

## Performance Optimization

### Code Splitting

Import components lazily in App.js:

```javascript
const AddSchedule = React.lazy(() => import('./components/AddSchedule'));
const ViewSchedule = React.lazy(() => import('./components/ViewSchedule'));
```

### Caching

API responses can be cached using React Query or SWR.

## Testing

### Unit Tests

```bash
npm test -- --coverage
```

### E2E Testing

Integration with Cypress or Playwright (can be added).

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance

## Security

- HTTPS support (production)
- CORS configuration
- Input validation
- No sensitive data in frontend code

## Performance Tips

1. Use `.env` to control API endpoint
2. Enable production build minification
3. Use lazy loading for routes
4. Implement error boundaries
5. Monitor bundle size

## License

MIT License

## Support

For issues, check the main project README or create an issue in the repository.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
