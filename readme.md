# Tomorrow's Weather Forecast App

I built this project to practice handling real-time data from the OpenWeather API and managing dates in JavaScript. The goal is simple: you input latitude and longitude, and the app tells you exactly what the weather will be like tomorrow at noon.

## How it works
The main challenge with the 5-day forecast API is that it returns a massive array of 40 timestamps (one every 3 hours). Instead of using a fixed index (which would break depending on what time you make the request), I used the `.find()` method to search the JSON for the specific object matching tomorrow's date at `12:00:00`.

## Tech Stack
- **Backend:** Node.js & Express.
- **API:** OpenWeatherMap.
- **Frontend:** EJS for dynamic rendering and CSS (Flexbox) for the layout.
- **Security:** I used `dotenv` to keep my API Key off GitHub.

## How to run it locally
If you want to try it out on your machine:
1. Clone the repo.
2. Run `npm install` to get the dependencies (express, axios, dotenv, ejs).
3. Create a `.env` file in the root directory and add your key: `API_KEY=your_key_here`.
4. Start the server with `node index.js` and head over to `localhost:3000`.
