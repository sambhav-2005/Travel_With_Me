# ⚡ Quick Start Guide

## Get Running in 30 Seconds

### Step 1: Navigate to the project
```bash
cd /workspace/react-app
```

### Step 2: Start the development server
```bash
npm run dev
```

### Step 3: Open your browser
```
http://localhost:5173
```

That's it! 🎉

## What You'll See

1. **Home Page** with:
   - Search functionality
   - Destinations slider
   - Featured tours
   - Auto-playing slideshow

2. **Click "Sign up"** to create an account

3. **Click "Log in"** to access your dashboard

4. **Explore**:
   - Try the search categories
   - Click destinations
   - Browse featured tours
   - Check the flight search

## Test the Full Flow

1. **Sign up** a new user:
   - Name: John Doe
   - Email: john@example.com
   - Phone: 1234567890
   - Password: password123

2. **Log in** with those credentials

3. **View Dashboard** - You'll see your personalized dashboard

4. **Log out** - Returns to home page

## Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Troubleshooting

### Port already in use?
```bash
# Kill the process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use a different port
npm run dev -- --port 3000
```

### Need to reinstall?
```bash
rm -rf node_modules package-lock.json
npm install
```

## Features to Try

- ✅ Click different search categories (Hotels, Restaurants, Flights)
- ✅ Use the navigation dropdowns (Discover, Trips, Reviews)
- ✅ Slide through destinations
- ✅ Click on tour cards
- ✅ Test the WhatsApp button
- ✅ Sign up and create an account
- ✅ Log in and out
- ✅ Search for flights (try: Chandigarh → Delhi)

## Project Structure

```
src/
├── components/     ← Reusable UI components
├── pages/          ← Page components
├── context/        ← Global state
└── App.jsx         ← Main app with routing
```

## Need More Info?

- 📖 **README.md** - Complete setup guide
- 🔄 **MIGRATION_GUIDE.md** - Technical details
- 📊 **PROJECT_SUMMARY.md** - Full overview

---

**Happy coding! 🚀**
