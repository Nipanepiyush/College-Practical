const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export const POPULAR_CITIES = [
  { name: 'Mumbai', country: 'India' },
  { name: 'Pune', country: 'India' },
  { name: 'Delhi', country: 'India' },
  { name: 'Bengaluru', country: 'India' },
  { name: 'London', country: 'United Kingdom' },
  { name: 'Tokyo', country: 'Japan' },
  { name: 'New York', country: 'United States' },
];

export function mapWmoCode(code, isDay = 1) {
  if (code === 0) {
    return {
      label: 'Clear Sky',
      summary: isDay ? 'Clear and sunny skies today.' : 'Clear and calm night sky.',
      type: isDay ? 'sun' : 'moon',
    };
  }
  if (code === 1 || code === 2) {
    return {
      label: 'Partly Cloudy',
      summary: isDay ? 'Mild breeze with partly cloudy skies.' : 'Partly cloudy evening ahead.',
      type: isDay ? 'sun-cloud' : 'moon-cloud',
    };
  }
  if (code === 3) {
    return {
      label: 'Overcast',
      summary: 'Cloudy skies expected throughout the day.',
      type: 'cloud',
    };
  }
  if (code === 45 || code === 48) {
    return {
      label: 'Foggy',
      summary: 'Low visibility with misty conditions.',
      type: 'cloud',
    };
  }
  if (code >= 51 && code <= 57) {
    return {
      label: 'Light Drizzle',
      summary: 'Light drizzle expected intermittently.',
      type: isDay ? 'sun-rain' : 'moon-rain',
    };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      label: 'Rainy',
      summary: 'Expect high rain today.',
      type: isDay ? 'sun-rain' : 'rain',
    };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return {
      label: 'Snowfall',
      summary: 'Cold weather with snowfall expected.',
      type: 'snow',
    };
  }
  if (code >= 95 && code <= 99) {
    return {
      label: 'Thunderstorm',
      summary: 'Thunderstorms expected. Stay indoors.',
      type: 'thunder',
    };
  }

  return {
    label: 'Cloudy',
    summary: 'Mild weather conditions today.',
    type: isDay ? 'sun-cloud' : 'moon-cloud',
  };
}

export async function searchCityCoordinates(cityName) {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(cityName)}&count=5&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Unable to reach geocoding service.');
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error(`No city found for "${cityName}".`);
  }

  return data.results.map((item) => ({
    id: item.id,
    name: item.name,
    country: item.country || '',
    admin1: item.admin1 || '',
    latitude: item.latitude,
    longitude: item.longitude,
  }));
}

export async function fetchWeatherForecast(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,surface_pressure',
    hourly: 'temperature_2m,weather_code,is_day',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,daylight_duration',
    timezone: 'auto',
    forecast_days: '5',
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to load weather data.');
  }

  return response.json();
}

export function formatHourLabel(isoTime, isFirst) {
  if (isFirst) return 'Now';
  const hourPart = Number(isoTime.split('T')[1].split(':')[0]);
  if (hourPart === 0) return '12am';
  if (hourPart === 12) return '12pm';
  return hourPart > 12 ? `${hourPart - 12}pm` : `${hourPart}am`;
}

export function formatTemp(celsius, unit = 'C') {
  const value = unit === 'F' ? (celsius * 9) / 5 + 32 : celsius;
  return Math.round(value);
}
