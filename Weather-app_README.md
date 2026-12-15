# Weather App

A simple weather app that shows live weather for any city. Type a city name, and the page updates with the current temperature, condition and local time.

## Features

- Shows the current temperature (°C), weather condition and condition icon
- Search for any city worldwide
- Displays the city's local time and day of the week
- Loads weather for a default city (Chandigarh) when the page opens
- Clean, minimal layout built with plain HTML, CSS and JavaScript (no frameworks)

## Tech Stack

- HTML5
- CSS3 (Flexbox)
- JavaScript (ES6, `async/await`, Fetch API)
- [WeatherAPI](https://www.weatherapi.com/) for live weather data

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Mustkim1204/Weather-app.git
   cd Weather-app
   ```
2. Create a free account at [weatherapi.com](https://www.weatherapi.com/) and copy your API key.
3. Open `script.js` and replace the key in the `url` variable inside `fetchresult` with your own key.
4. Open `index.html` in your browser (or use the VS Code Live Server extension).

> Never share or commit a real API key to a public repository. Use your own key and keep it private.

## Project Structure

```
Weather-app/
├── index.html    # Page structure
├── style.css     # Styling
├── script.js     # Fetches and displays weather data
└── tempimg.webp  # Placeholder weather image
```

## How It Works

1. On load, `script.js` calls the WeatherAPI "current weather" endpoint for the default city.
2. When you submit the search form, it fetches data for the city you typed.
3. The response is used to update the temperature, city name, condition icon/text, and local time and day on the page.

## Future Improvements

- Show a friendly message when a city is not found or the network fails
- Use HTTPS for API requests and keep the API key out of the front-end code
- Add a 3-day forecast and a Celsius/Fahrenheit toggle
- Make the layout responsive for small screens
- Change the background based on the weather condition

## Author

**Mustkim**, [GitHub](https://github.com/Mustkim1204)
