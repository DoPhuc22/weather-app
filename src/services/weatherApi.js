const API_ENDPOINT = "https://api.openweathermap.org/data/2.5/weather";

export async function fetchWeatherByCity(cityName) {
  if (!cityName) {
    throw new Error("Thiếu tên thành phố");
  }

  const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Thiếu API key. Vui lòng cấu hình REACT_APP_OPENWEATHER_API_KEY trong file .env"
    );
  }

  const requestUrl = `${API_ENDPOINT}?q=${encodeURIComponent(
    cityName
  )}&units=metric&lang=vi&appid=${apiKey}`;
  const response = await fetch(requestUrl);

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const message = payload?.message || "Không thể lấy dữ liệu thời tiết";
    throw new Error(message);
  }

  return response.json();
}
