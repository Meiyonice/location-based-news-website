import { WiDaySunny, WiCloud, WiRain, WiThunderstorm } from "react-icons/wi";
import { titleCase } from "../../utils/format";

const WEATHER_MAP = [
  { min: 95, icon: WiThunderstorm, text: "Stormy" },
  { min: 80, icon: WiRain, text: "Rain Showers" },
  { min: 71, icon: WiRain, text: "Snowy" },
  { min: 61, icon: WiRain, text: "Rainy" },
  { min: 51, icon: WiRain, text: "Drizzling" },
  { min: 41, icon: WiCloud, text: "Foggy" },
  { min: 31, icon: WiCloud, text: "Hazy" },
  { min: 21, icon: WiCloud, text: "Foggy" },
  { min: 11, icon: WiCloud, text: "Foggy" },
  { min: 4, icon: WiCloud, text: "Hazy" },
  { min: 1, icon: WiCloud, text: "Cloudy" },
];

function getWeather(code) {
  const entry = WEATHER_MAP.find((e) => code >= e.min);
  return entry || { icon: WiDaySunny, text: "Clear Sky" };
}

function WeatherCard({ weather, location }) {
  const weatherInfo = weather ? getWeather(weather.weathercode) : null;
  const WeatherIcon = weatherInfo?.icon;

  return (
    <div className="weather-card">
      <div className="weather-top">
        <div>
          <h3>{titleCase(location)}</h3>

          <p className="weather-status">
            {weatherInfo ? weatherInfo.text : "Loading..."}
          </p>
        </div>

        <div className="weather-icon">
          {WeatherIcon ? <WeatherIcon /> : <WiCloud />}
        </div>
      </div>

      <h1 className="weather-temp">
        {weather?.temperature !== undefined
          ? `${Math.round(weather.temperature)}°`
          : "--"}
      </h1>

      <div className="weather-extra">
        <div>
          <span>Humidity</span>

          <h4>{weather?.humidity ?? "--"}%</h4>
        </div>

        <div>
          <span>Wind</span>

          <h4>
            {weather?.windspeed ?? "--"}
            km/h
          </h4>
        </div>
      </div>

      <span className="weather-date">
        {weather?.localtime
          ? new Intl.DateTimeFormat("en-US", {
              month: "numeric",
              day: "numeric",
              year: "numeric",
            }).format(new Date(weather.localtime))
          : "--"}

        {" | "}

        {weather?.localtime
          ? new Intl.DateTimeFormat("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            }).format(new Date(weather.localtime))
          : "--"}
      </span>
    </div>
  );
}

export default WeatherCard;
