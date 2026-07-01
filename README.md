# Wildfire Tracker

A React app that displays active wildfires on an interactive Google Map using real-time data from NASA's EONET API.

## Features

- Interactive Google Map centered on the western US
- Fire markers for all active wildfires reported by NASA in the last 20 days
- Click any marker to see the fire's name and ID
- Data automatically refreshes every 5 minutes

## Data Source

Wildfire data is sourced from [NASA EONET v3](https://eonet.gsfc.nasa.gov/docs/v3). EONET tracks natural events detected by NASA satellites — coverage may not include all active fires.

## Getting Started

### Prerequisites

- Node.js
- A [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript) key with the **Maps JavaScript API** enabled

### Installation

1. Clone the repo
   ```bash
   git clone https://github.com/your-username/wildfire-tracker.git
   cd wildfire-tracker
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up your environment variables
   ```bash
   cp .env.example .env
   ```
   Then open `.env` and replace `your_google_maps_api_key_here` with your actual key.

4. Start the app
   ```bash
   npm start
   ```

## Built With

- [React](https://react.dev/)
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)
- [@react-google-maps/api](https://react-google-maps-api-docs.netlify.app/)
- [NASA EONET API](https://eonet.gsfc.nasa.gov/docs/v3)
- [@iconify/react](https://iconify.design/)
