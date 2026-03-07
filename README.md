# Jobby App

A modern, responsive job search application built with React that allows users to browse, search, and filter job opportunities with a professional UI design.

## 🚀 Features

### 🔐 Authentication
- Secure login system with JWT token authentication
- Protected routes for authenticated users
- Automatic redirect to login for unauthenticated access

### 🏠 Home Page
- Clean, modern landing page with call-to-action
- Responsive hero section with background images
- Easy navigation to job listings

### 💼 Jobs Page
- **Advanced Search**: Search jobs by title, company, or skills
- **Smart Filters**: 
  - Employment Type (Full Time, Part Time, Freelance, Internship)
  - Salary Range (10 LPA, 20 LPA, 30 LPA, 40 LPA and above)
- **Professional Sidebar**: Sticky navigation with profile section and filters
- **Grid Layout**: Responsive job cards display
- **Job Count**: Real-time count of available jobs
- **Sort Options**: Sort by relevance, latest, or salary

### 📋 Job Details
- Comprehensive job information display
- Company details and website links
- Skills requirements with visual icons
- Life at company section
- Similar job recommendations
- Rating and salary information

### 🎨 Modern UI/UX
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Active Navigation**: Visual indicators for current page
- **Smooth Transitions**: Hover effects and micro-interactions
- **Professional Styling**: Modern color scheme and typography
- **Loading States**: Elegant loaders for async operations
- **Error Handling**: User-friendly failure views with retry options

## 🛠 Technologies Used

### Frontend
- **React 17.0.1**: Component-based UI framework
- **React Router DOM 5.2.0**: Client-side routing
- **React Icons 4.2.0**: Icon library
- **React Loader Spinner 4.0.0**: Loading animations

### Styling
- **CSS3**: Modern styling with flexbox and grid
- **Responsive Design**: Mobile-first approach
- **CSS Variables**: Consistent theming
- **Animations**: Smooth transitions and hover effects

### HTTP & Data
- **Fetch API**: HTTP requests to backend
- **JS-Cookie 2.2.1**: Cookie management
- **JWT Authentication**: Secure token-based auth

### Development Tools
- **Create React App**: Development environment
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Husky**: Git hooks

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px (3-column grid layout)
- **Tablet**: 768px - 1024px (2-column grid layout)
- **Mobile**: < 768px (Single column layout)
- **Small Mobile**: < 576px (Optimized spacing)

## 🔑 Sample Login Credentials

```
Username: rahul
Password: rahul@2021
```

## 🚀 Getting Started

### Prerequisites
- Node.js (>= 10.13.0)
- npm (>= 6.0.0)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Anandkumar2290/JOBBY-APP.git
   cd JOBBY-APP
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run lint` - Runs ESLint for code quality
- `npm run lint:fix` - Automatically fixes linting issues
- `npm run format` - Formats code with Prettier

## 🌐 API Integration

The app integrates with the following APIs:

- **Authentication**: `https://apis.ccbp.in/login`
- **Profile**: `https://apis.ccbp.in/profile`
- **Jobs**: `https://apis.ccbp.in/jobs`
- **Job Details**: `https://apis.ccbp.in/jobs/:id`

## 📁 Project Structure

```
src/
├── components/
│   ├── Header/          # Navigation header with active tabs
│   ├── LoginForm/       # Login authentication form
│   ├── Home/           # Landing page
│   ├── Jobs/           # Job listings with filters
│   ├── JobItem/        # Individual job details
│   ├── JobCard/        # Job card component
│   ├── Profile/        # User profile section
│   ├── EmploymentType/  # Employment type filter
│   ├── SalaryRange/     # Salary range filter
│   ├── SkillItem/       # Skill display component
│   ├── SimilarJobItem/  # Similar job recommendations
│   ├── NotFound/        # 404 error page
│   └── ProtectedRoute/  # Authentication wrapper
├── App.css              # Global styles
├── App.js               # Main app component
└── index.js             # App entry point
```

## 🎯 Key Features Implementation

### Authentication Flow
1. User enters credentials
2. JWT token received and stored in cookies
3. Automatic redirect to home page
4. Protected routes check authentication status
5. Logout clears token and redirects to login

### Job Search & Filtering
- Real-time search with debouncing
- Multiple filter combinations
- API calls with query parameters
- Loading states during data fetching
- Empty state handling

### Responsive Design
- Fixed header navigation
- Collapsible sidebar on mobile
- Grid layout adjustments
- Touch-friendly interactions
- Optimized images and fonts

## 🔧 Development Notes

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Performance Optimizations
- Lazy loading components
- Optimized re-renders
- Efficient API calls
- Image optimization
- CSS animations

### Code Quality
- ESLint configuration
- Prettier formatting
- Component-based architecture
- Reusable UI components
- Semantic HTML5

---

**Built with ❤️ using React and modern web technologies**
