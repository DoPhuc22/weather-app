const formatTemperature = (value) => {
  if (typeof value !== "number") {
    return "—";
  }
  return `${Math.round(value)}°C`;
};

const formatWind = (speed) => {
  if (typeof speed !== "number") {
    return "—";
  }
  return `${speed.toFixed(1)} m/s`;
};

const formatHumidity = (value) => {
  if (typeof value !== "number") {
    return "—";
  }
  return `${value}%`;
};

const formatTimestamp = (timestamp, timezoneOffset) => {
  if (!timestamp) {
    return "—";
  }
  const localMillis = (timestamp + timezoneOffset) * 1000;
  const date = new Date(localMillis);
  return date.toUTCString().slice(17, 22);
};

const FLAG_CDN_BASE = "https://flagcdn.com";

const getCountryFlagSrc = (countryCode) => {
  if (!countryCode || countryCode.length !== 2) {
    return "";
  }

  const lower = countryCode.toLowerCase();
  return `${FLAG_CDN_BASE}/48x36/${lower}.png`;
};

function WeatherDetails({ weather }) {
  if (!weather) {
    return null;
  }

  const {
    name,
    weather: weatherItems = [],
    main = {},
    wind = {},
    sys = {},
    timezone = 0,
  } = weather;

  const primaryWeather = weatherItems[0];
  const countryFlagSrc = getCountryFlagSrc(sys.country);

  return (
    <section className="weather-details" aria-live="polite">
      <header className="weather-details__header">
        <div>
          <p className="weather-details__location">
            {countryFlagSrc && (
              <img
                className="weather-details__flag"
                src={countryFlagSrc}
                srcSet={`${countryFlagSrc.replace("48x36", "96x72")} 2x`}
                width="24"
                height="18"
                loading="lazy"
                alt={`Quốc kỳ ${sys.country}`}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            )}
          </p>
          <p className="weather-details__location">{name}</p>
          <p className="weather-details__description">
            {primaryWeather?.description}
          </p>
        </div>
        <p className="weather-details__temperature">
          {formatTemperature(main.temp)}
        </p>
      </header>

      <dl className="weather-details__metrics">
        <div>
          <dt>Nhiệt độ cảm nhận</dt>
          <dd>{formatTemperature(main.feels_like)}</dd>
        </div>
        <div>
          <dt>Độ ẩm</dt>
          <dd>{formatHumidity(main.humidity)}</dd>
        </div>
        <div>
          <dt>Tốc độ gió</dt>
          <dd>{formatWind(wind.speed)}</dd>
        </div>
        <div>
          <dt>Mức thấp</dt>
          <dd>{formatTemperature(main.temp_min)}</dd>
        </div>
        <div>
          <dt>Mức cao</dt>
          <dd>{formatTemperature(main.temp_max)}</dd>
        </div>
        <div>
          <dt>Bình minh</dt>
          <dd>{formatTimestamp(sys.sunrise, timezone)}</dd>
        </div>
        <div>
          <dt>Hoàng hôn</dt>
          <dd>{formatTimestamp(sys.sunset, timezone)}</dd>
        </div>
      </dl>
    </section>
  );
}

export default WeatherDetails;
