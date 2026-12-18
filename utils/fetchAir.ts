import OpenWeather from '@/lib/OpenWeather';
import type { Air } from '@/types/AirType';
export default async function fetchAir({ lat, lon }: { lat: number; lon: number }) {
    const { data } = await OpenWeather.get<{ list: Air[] }>('data/2.5/air_pollution', { params: { lat, lon } });
    return data.list[0] ?? null;
}
