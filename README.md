# Map Location App

A simple map application that allows users to select locations on a street-view map and save them to a database.

## Features

- Interactive map with OpenStreetMap tiles
- Click to select any location on the map
- Automatic address lookup (reverse geocoding)
- Save locations to SQLite database
- View all previously saved locations
- Delete saved locations

## Tech Stack

- **Frontend:** Vue.js 3, Vuex, Leaflet
- **Backend:** Node.js, Express
- **Database:** SQLite (sql.js)

## Installation

### Prerequisites

- Node.js (v16 or higher)

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/WorksampleMap.git
   cd WorksampleMap
   ```

2. Install server dependencies:
   ```bash
   cd server
   npm install
   ```

3. Install client dependencies:
   ```bash
   cd ../client
   npm install
   ```

## Running the Application

You need to run both the backend server and the frontend development server.

### Start the backend (Terminal 1):
```bash
cd server
npm start
```
The API server will run on http://localhost:3000

### Start the frontend (Terminal 2):
```bash
cd client
npm run dev
```
The application will be available at http://localhost:5173

## Usage

1. Open http://localhost:5173 in your browser
2. Click anywhere on the map to select a location
3. The address will be automatically retrieved
4. Click "Save Location" to store it in the database
5. View all saved locations in the panel on the right
6. Click the × button to delete a saved location

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/locations | Get all saved locations |
| POST | /api/locations | Save a new location |
| DELETE | /api/locations/:id | Delete a location |

## Project Structure

```
WorksampleMap/
├── server/
│   ├── index.js        # Express server and API routes
│   ├── database.js     # SQLite database setup
│   └── package.json
├── client/
│   ├── src/
│   │   ├── main.js
│   │   ├── App.vue
│   │   ├── store/
│   │   │   └── index.js    # Vuex store
│   │   └── components/
│   │       ├── MapView.vue         # Map component
│   │       └── LocationHistory.vue # Saved locations list
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```
