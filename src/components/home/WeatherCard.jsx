import { WiDaySunny, WiCloud, WiRain, WiThunderstorm } from "react-icons/wi";
import { titleCase } from "../../utils/format";

function WeatherCard({ weather, location }) {
  function getWeatherIcon(code) {
    if (code >= 95) return <WiThunderstorm />;
    if (code >= 80) return <WiRain />;
    if (code >= 71) return <WiRain />;
    if (code >= 61) return <WiRain />;
    if (code >= 51) return <WiRain />;
    if (code >= 41) return <WiCloud />;
    if (code >= 31) return <WiCloud />;
    if (code >= 21) return <WiCloud />;
    if (code >= 11) return <WiCloud />;
    if (code >= 4) return <WiCloud />;
    if (code >= 1) return <WiCloud />;
    return <WiDaySunny />;
  }

  function getWeatherText(code) {
    if (code >= 95) return "Stormy";
    if (code >= 80) return "Rain Showers";
    if (code >= 71) return "Snowy";
    if (code >= 61) return "Rainy";
    if (code >= 51) return "Drizzling";
    if (code >= 41) return "Foggy";
    if (code >= 31) return "Hazy";
    if (code >= 21) return "Foggy";
    if (code >= 11) return "Foggy";
    if (code >= 4) return "Hazy";
    if (code >= 1) return "Cloudy";
    return "Clear Sky";
  }

  return (
    <div className="weather-card">
      <div className="weather-top">
        <div>
          <h3>{titleCase(location)}</h3>

          <p className="weather-status">
            {weather ? getWeatherText(weather.weathercode) : "Loading..."}
          </p>
        </div>

        <div className="weather-icon">
          {weather ? getWeatherIcon(weather.weathercode) : <WiCloud />}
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
