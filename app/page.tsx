import Link from 'next/link';
import Overview from '@/components/Overview';
import WeatherInfo from '@/components/WeatherInfo';
import TodayForecast from '@/components/TodayForecast';
import DailyForecast from '@/components/DailyForecast';
import Map from '@/components/Map';
import AirQuality from '@/components/AirQuality';
import SunPosition from '@/components/SunPosition';
import fetchWeather from '@/utils/fetchWeather';
import fetchAir from '@/utils/fetchAir';
import fetchGeo from '@/utils/fetchGeo';
import { LuMapPin, LuCloudOff } from 'react-icons/lu';

export default async function Page({ searchParams }: { searchParams: { q?: string | string[] } }) {
    const q = (Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q)?.trim() || '';
    try {
        const city = await fetchGeo(q);
        if (!city)
            return (
                <main className="panel message">
                    <LuMapPin />
                    <h1>{q ? 'City not found' : 'Find your local weather'}</h1>
                    <p>{q ? 'Check the spelling or include a country code.' : 'Enter a city in the search bar to see its forecast.'}</p>
                    <nav aria-label="Suggested cities" className="flex flex-wrap justify-center gap-2 mt-2">
                        {['Lviv', 'Kyiv', 'London'].map(name => (
                            <Link key={name} className="tile px-4 py-3" href={`/?q=${name}`}>
                                {name}
                            </Link>
                        ))}
                    </nav>
                </main>
            );
        const [{ current, hourly, daily, offset }, air] = await Promise.all([fetchWeather(city), fetchAir(city).catch(() => null)]);
        const now = Math.floor(Date.now() / 1000);
        return (
            <main className="dashboard grid grid-cols-12">
                <Overview city={city} data={current} offset={offset} now={now} />
                <WeatherInfo data={current} offset={offset} next={hourly[0]} />
                <div className="environment grid">
                    <AirQuality data={air} />
                    <SunPosition sunrise={current.sunrise} sunset={current.sunset} offset={offset} now={now} />
                </div>
                <TodayForecast key={city.lat + ':' + city.lon} data={hourly} offset={offset} />
                <DailyForecast data={daily} offset={offset} now={now} />
                <Map lat={city.lat} lon={city.lon} />
            </main>
        );
    } catch {
        return (
            <main role="alert" className="panel message">
                <LuCloudOff />
                <h1>Weather unavailable</h1>
                <p>We couldn’t load the latest readings. Try searching again.</p>
                <a href={q ? '/?q=' + encodeURIComponent(q) : '/'}>Retry</a>
            </main>
        );
    }
}
