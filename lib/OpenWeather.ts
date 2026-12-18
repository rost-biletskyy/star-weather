import axios from 'axios';
export default axios.create({
    baseURL: 'https://api.openweathermap.org',
    timeout: 10000,
    params: { appid: process.env.OPENWEATHER_API_KEY || process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY, units: 'metric' },
});
