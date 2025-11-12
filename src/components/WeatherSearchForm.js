import { useEffect, useState } from "react";

function WeatherSearchForm({ initialValue = "", onSearch, isLoading }) {
  const [city, setCity] = useState(initialValue);

  useEffect(() => {
    setCity(initialValue);
  }, [initialValue]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = city.trim();
    if (!trimmed) {
      return;
    }
    if (typeof onSearch === "function") {
      onSearch(trimmed);
    }
  };

  return (
    <form className="weather-form" onSubmit={handleSubmit}>
      <label className="weather-form__label" htmlFor="weather-city">
        Nhập tên thành phố
      </label>
      <div className="weather-form__controls">
        <input
          id="weather-city"
          className="weather-form__input"
          type="text"
          placeholder="Ví dụ: Hanoi"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          autoComplete="off"
        />
        <button
          className="weather-form__button"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Đang tra cứu…" : "Tra cứu"}
        </button>
      </div>
    </form>
  );
}

export default WeatherSearchForm;
