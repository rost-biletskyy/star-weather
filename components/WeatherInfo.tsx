import type { Current, HourlyEntity } from '@/types/WeatherType';
import { LuWind, LuDroplets, LuGauge, LuCloud, LuEye, LuSunrise, LuSunset, LuCloudRain, LuActivity } from 'react-icons/lu';
import { time } from '@/utils/time';
export default function WeatherInfo({ data: d, next, offset }: { data: Current; next?: HourlyEntity; offset: number }) {
    const direction = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(d.wind_deg / 45) % 8];
    const metrics = [
        {
            title: 'Wind',
            value: d.wind_speed.toFixed(1),
            unit: 'm/s',
            detail: direction + ' · ' + d.wind_deg + '°',
            Icon: LuWind,
            color: '#5eead4',
        },
        {
            title: 'Humidity',
            value: d.humidity,
            unit: '%',
            detail: Number.isFinite(d.dew_point) ? 'Dew point ' + Math.round(d.dew_point) + '°' : 'Relative',
            Icon: LuDroplets,
            color: '#60a5fa',
        },
        {
            title: 'Precipitation',
            value: next?.pop != null ? Math.round(next.pop * 100) : '—',
            unit: '%',
            detail: next ? 'By ' + time(next.dt, offset) : 'Unavailable',
            Icon: LuCloudRain,
            color: '#22d3ee',
        },
        { title: 'Pressure', value: d.pressure, unit: 'hPa', detail: 'Sea level', Icon: LuGauge, color: '#b79aff' },
        { title: 'Clouds', value: d.clouds, unit: '%', detail: 'Sky coverage', Icon: LuCloud, color: '#a5b4fc' },
        { title: 'Visibility', value: (d.visibility / 1000).toFixed(1), unit: 'km', detail: 'Horizontal', Icon: LuEye, color: '#67e8f9' },
        { title: 'Sunrise', value: d.sunrise ? time(d.sunrise, offset) : '—', detail: 'Local time', Icon: LuSunrise, color: '#fcd067' },
        { title: 'Sunset', value: d.sunset ? time(d.sunset, offset) : '—', detail: 'Local time', Icon: LuSunset, color: '#ff9966' },
    ];
    return (
        <section className="panel flex flex-col">
            <h2>
                <LuActivity />
                Weather conditions
            </h2>
            <dl className="metrics grid grid-cols-2 sm:grid-cols-4 flex-1">
                {metrics.map(({ title, value, unit, detail, Icon, color }) => (
                    <div key={title} className="tile">
                        <dt>
                            <Icon style={{ color }} />
                            {title}
                        </dt>
                        <dd>
                            {value} <span>{unit}</span>
                        </dd>
                        <dd>{detail}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
