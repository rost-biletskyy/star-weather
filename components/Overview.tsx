import { LuMapPin } from 'react-icons/lu';
import type { Current } from '@/types/WeatherType';
import type { City } from '@/types/CityType';
import LocalDate from './LocalDate';
import WeatherIcon from './WeatherIcon';

export default function Overview({ data, city, now, offset }: { data: Current; city: City; now: number; offset: number }) {
    const condition = data.weather[0];
    return (
        <section
            className="panel hero flex flex-col justify-between gap-4"
            data-sky={condition.main}
            data-night={condition.icon.endsWith('n')}
        >
            <svg className="hills" viewBox="0 0 440 120" preserveAspectRatio="none" aria-hidden>
                <path fill="#8dbeee" opacity=".15" d="M0 83 75 63 100 70 183 40 217 51 296 15 327 28 390 8 440 33V120H0Z" />
                <path fill="#102646" opacity=".42" d="M0 40 58 61 130 51 220 82 300 58 364 63 440 21V120H0Z" />
                <path fill="#0d1b35" opacity=".5" d="M0 77 95 93 160 81 234 96 330 72 373 77 440 52V120H0Z" />
            </svg>
            <div title={`${city.lat.toFixed(3)}°, ${city.lon.toFixed(3)}°`}>
                <h1 className="flex items-center gap-2">
                    <LuMapPin className="shrink-0" />
                    <span>
                        {city.name}, {city.country}
                    </span>
                </h1>
                <LocalDate now={now} offset={offset} />
            </div>
            <div className="reading flex items-center justify-between">
                <div>
                    {Math.round(data.temp)}°<span>C</span>
                </div>
                <WeatherIcon condition={condition} />
            </div>
            <div>
                <h2>{condition.description}</h2>
                <p>Feels like {data.feels_like.toFixed(1)}°C</p>
            </div>
        </section>
    );
}
