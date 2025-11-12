import { useState } from "react";
import "./App.css";
import WeatherSearchForm from "./components/WeatherSearchForm";
import WeatherDetails from "./components/WeatherDetails";
import { fetchWeatherByCity } from "./services/weatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastQuery, setLastQuery] = useState("");

  const handleSearch = async (cityName) => {
    const query = cityName.trim();
    if (!query) {
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const data = await fetchWeatherByCity(query);
      console.log("Dữ liệu thời tiết nhận được:", data);
      setWeather(data);
      setLastQuery(data?.name || query);
    } catch (fetchError) {
      setWeather(null);
      setLastQuery(query);
      setError(fetchError.message || "Đã xảy ra lỗi không xác định");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <main className="app-container">
        <h1 className="app-title">Tra cứu thời tiết</h1>
        <p className="app-subtitle">
          Nhập tên thành phố để xem thông tin thời tiết hiện tại.
        </p>
        <WeatherSearchForm
          initialValue={lastQuery}
          onSearch={handleSearch}
          isLoading={isLoading}
        />
        {error && (
          <p className="app-error" role="alert">
            {error}
          </p>
        )}
        {isLoading && <p className="app-loading">Đang tải dữ liệu…</p>}
        {!isLoading && weather && <WeatherDetails weather={weather} />}
        {!isLoading && !weather && !error && (
          <p className="app-placeholder">
            Hãy bắt đầu bằng cách nhập tên một thành phố.
          </p>
        )}
      </main>
    </div>
  );
}

export default App;
