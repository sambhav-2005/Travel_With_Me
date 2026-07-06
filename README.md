# Travel-With-Me

Travel-With-Me is a web-based travel planner that helps users discover destinations, build trip itineraries, and manage travel details collaboratively. The project was created by sambhav, sidak, priyanshu, and parag as a semester/group project to provide a friendly, easy-to-use platform for planning trips.

## Features

- Browse popular destinations and attractions
- Create, edit, and save multi-day itineraries
- Add notes, packing lists, and travel reminders
- Collaborative planning: invite friends to view and edit an itinerary
- Responsive UI for mobile and desktop
- Basic search and filtering for destinations

## Technologies

- Frontend: HTML, CSS, JavaScript (optionally a framework like React or Vue)
- Backend: Node.js with Express (or any REST API server)
- Database: MongoDB / PostgreSQL (or other persistent storage)
- Optional: Authentication with JWT / OAuth, third-party APIs for places and maps

## Getting Started

These instructions will help you run a local copy for development and testing.

Prerequisites

- Node.js (14+)
- npm or yarn
- MongoDB or other database (if using a database-backed version)

Installation

1. Clone the repo:

   git clone https://github.com/narulasambhav24/Travel_With_Me.git
2. Install dependencies:

   cd Travel_With_Me
   npm install

3. Configure environment variables (create a .env file):

   PORT=3000
   DATABASE_URL=mongodb://localhost:27017/travel_with_me
   JWT_SECRET=your-secret

4. Run the development server:

   npm run dev

5. Open http://localhost:3000 in your browser.

## Usage

- Create an account or sign in (if authentication implemented).
- Search for destinations and add them to an itinerary.
- Create a new trip and add days, activities, and notes.
- Share the trip link with collaborators.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a feature branch: git checkout -b feature-name
3. Commit your changes: git commit -m "Add feature"
4. Push to the branch: git push origin feature-name
5. Open a Pull Request describing your changes.

Please open issues for bugs or feature requests.

## Authors

- Sambhav (sambhav)
- Sidak (sidak)
- Priyanshu (priyanshu)
- Parag (parag)

## License

This project is open source — add a license of your choice (e.g., MIT) or contact the authors.

## Contact

For questions or feedback, open an issue or reach out via GitHub profiles.
