import OpenWeather from '@/lib/OpenWeather';
import type { Current, WeatherType, HourlyEntity } from '@/types/WeatherType';
import { dayKey } from './time';

interface Period extends Pick<HourlyEntity, 'dt' | 'weather'> {
    pop: number;
    main: { temp: number };
    wind: { speed: number };
}
interface Observation extends Omit<Period, 'pop'> {
    timezone: number;
    sys: Pick<Current, 'sunrise' | 'sunset'>;
    main: Pick<Current, 'temp' | 'feels_like' | 'humidity' | 'pressure'>;
    wind: { deg: number; speed: number };
    clouds: { all: number };
    visibility: number;
}

function dailyForecast(periods: Period[], offset: number) {
    const groups = new Map<string, Period[]>();
    for (const period of periods) {
        const key = dayKey(period.dt, offset);
        const group = groups.get(key) ?? [];
        group.push(period);
        groups.set(key, group);
    }
    return Array.from(groups.values(), items => {
        const temps = items.map(i => i.main.temp);
        const counts = new Map<number, number>();
        for (const item of items) {
            const id = item.weather[0].id;
            counts.set(id, (counts.get(id) ?? 0) + 1);
        }
        const mostCommon = Math.max(...Array.from(counts.values()));
        const representative = items.find(i => counts.get(i.weather[0].id) === mostCommon) ?? items[0];
        return {
            dt: items[0].dt,
            min: Math.min(...temps),
            max: Math.max(...temps),
            wind: items.reduce((sum, i) => sum + i.wind.speed, 0) / items.length,
            condition: representative.weather[0],
        };
    });
}

export default async function fetchWeather({ lat, lon }: { lat: number; lon: number }): Promise<WeatherType> {
    const params = { lat, lon };
    const [
        { data: c },
        {
            data: { list },
        },
    ] = await Promise.all([
        OpenWeather.get<Observation>('data/2.5/weather', { params }),
        OpenWeather.get<{ list: Period[] }>('data/2.5/forecast', { params }),
    ]);
    const { temp, humidity } = c.main;
    const alpha = (17.27 * temp) / (237.7 + temp) + Math.log(humidity / 100);
    return {
        offset: c.timezone,
        current: {
            ...c.main,
            sunrise: c.sys.sunrise,
            sunset: c.sys.sunset,
            dt: c.dt,
            weather: c.weather,
            visibility: c.visibility,
            clouds: c.clouds.all,
            wind_deg: c.wind.deg,
            wind_speed: c.wind.speed,
            dew_point: (237.7 * alpha) / (17.27 - alpha),
        },
        hourly: list.slice(0, 24).map(({ dt, main, weather, pop }) => ({ dt, pop, temp: main.temp, weather })),
        daily: dailyForecast(list, c.timezone),
    };
}
