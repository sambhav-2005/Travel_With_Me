# Travel With Me - React Application

A modern, fully-featured travel booking website built with React. This application allows users to search for destinations, hotels, restaurants, flights, and manage their travel experiences.

## 🚀 Features

- **User Authentication**: Sign up, login, and logout functionality with localStorage
- **Multi-page Navigation**: Home, Signup, Dashboard, and Flights pages
- **Search Functionality**: Search for hotels, attractions, restaurants, flights, and holiday homes
- **Interactive UI**: 
  - Image sliders for destinations
  - Auto-playing slideshow in hero section
  - Dropdown menus
  - Modal login system
- **User Dashboard**: Personalized dashboard with travel history and trip planning
- **Flight Search**: Search and sort flights by price and departure time
- **Responsive Design**: Mobile-friendly interface that adapts to all screen sizes
- **WhatsApp Integration**: Quick contact button

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks
- **React Router DOM**: Client-side routing
- **Context API**: State management for authentication
- **CSS3**: Custom styling with responsive design
- **Font Awesome**: Icons
- **Google Fonts**: DM Sans and Manrope fonts
- **Vite**: Fast build tool and development server

## 📦 Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <your-repo-url>
   cd react-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

## 🏗️ Project Structure

```
react-app/
├── public/
│   ├── images/              # All image assets
│   └── favicon_io/          # Favicon files
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── LoginModal.jsx
│   │   └── WhatsAppButton.jsx
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   └── Flights.jsx
│   ├── context/             # React Context for state management
│   │   └── AuthContext.jsx
│   ├── App.jsx              # Main app component with routing
│   ├── App.css              # Global app styles
│   ├── main.jsx             # Entry point
│   └── index.css            # Base styles
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
└── README.md               # This file
```

## 🎯 Key Components

### Authentication System
- **AuthContext**: Manages user authentication state globally
- **LoginModal**: Modal component for user login
- **Signup Page**: User registration with form validation

### Pages
- **Home**: Landing page with search, destinations slider, and featured tours
- **Dashboard**: User-specific dashboard with travel history
- **Flights**: Flight search and booking interface
- **Signup**: User registration page

### Reusable Components
- **Navbar**: Navigation bar with dropdown menus
- **Footer**: Site footer with links and social media
- **WhatsAppButton**: Floating WhatsApp contact button

## 📱 Features in Detail

### Home Page
- Dynamic search bar that changes based on category selection
- Auto-playing slideshow showcasing travel experiences
- Destinations slider with navigation controls
- Featured tours with pricing and ratings

### User Authentication
- Sign up with validation (name, email, phone, password)
- Login system with error handling
- Persistent sessions using localStorage
- Protected routes (Dashboard requires login)

### Dashboard
- Personalized greeting
- Quick action cards (Plan Trip, Saved Places, Write Review)
- Travel history display
- Logout functionality

### Flight Search
- Search flights by origin and destination
- Date picker with validation (future dates only)
- Sort results by price or departure time
- Responsive flight cards

## 🎨 Styling

The application uses custom CSS with:
- Responsive breakpoints for mobile, tablet, and desktop
- Smooth transitions and hover effects
- Modern color scheme (primary: rgb(8, 8, 40))
- Clean, professional design

## 🔐 Data Storage

User data is stored in browser's localStorage:
- User credentials (name, email, phone, password)
- Login session information
- No backend required for basic functionality

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📝 Usage

1. **Sign Up**: Create a new account from the signup page
2. **Login**: Click "Log in" button in the navbar
3. **Search**: Use the search functionality on the home page
4. **Explore**: Browse destinations and featured tours
5. **Dashboard**: Access your personalized dashboard after logging in
6. **Flights**: Search for flights on the dedicated flights page

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔄 Migration from Original HTML

This React version maintains all functionality from the original HTML/CSS/JS version while adding:
- Better code organization with component-based architecture
- Improved state management
- More maintainable and scalable codebase
- Enhanced routing without page reloads
- Better user experience with React's efficient rendering

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

## 🙋‍♂️ Support

For any questions or issues, please open an issue on the repository or contact the development team.

---

**Built with ❤️ using React**
