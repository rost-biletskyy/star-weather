import OpenWeather from '@/lib/OpenWeather';
import type { City } from '@/types/CityType';
import axios from 'axios';
import { headers } from 'next/headers';

export default async function fetchGeo(q: string): Promise<City | null> {
    const detected = !q && !process.env.IPINFO_API_KEY && headers().get('x-vercel-ip-city');
    if (detected) q = decodeURIComponent(detected);
    if (q) {
        const { data } = await OpenWeather.get<City[]>('geo/1.0/direct', { params: { q, limit: 1 } });
        return data[0] ?? null;
    }
    const token = process.env.IPINFO_API_KEY;
    if (!token) return null;
    const ip = headers().get('x-forwarded-for')?.split(',')[0] || headers().get('x-real-ip') || '';
    const { data } = await axios.get<{ city: string; country: string; region: string; loc?: string }>(
        'https://ipinfo.io/' + (ip.startsWith('::') ? '' : ip),
        { params: { token }, timeout: 8000 },
    );
    if (!data.loc) return null;
    const [lat, lon] = data.loc.split(',').map(Number);
    return { name: data.city, country: data.country, state: data.region, lat, lon };
}
