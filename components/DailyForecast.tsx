import type { DailyEntity } from '@/types/WeatherType';
import { LuCalendarDays, LuWind } from 'react-icons/lu';
import { dayKey, weekday } from '@/utils/time';
import WeatherIcon from './WeatherIcon';
export default function DailyForecast({ data, now, offset }: { data: DailyEntity[]; now: number; offset: number }) {
    const low = Math.min(...data.map(d => d.min)),
        high = Math.max(...data.map(d => d.max));
    const position = (v: number) => (high === low ? 50 : (100 * (v - low)) / (high - low));
    return (
        <section className="panel daily flex flex-col">
            <h2>
                <LuCalendarDays />
                {data.length ? data.length + '-day forecast' : 'Daily forecast'}
            </h2>
            {!data.length && <p>Forecast unavailable</p>}
            <ul className="grid auto-rows-fr flex-1">
                {data.map(d => {
                    const today = dayKey(d.dt, offset) === dayKey(now, offset);
                    return (
                        <li key={d.dt} aria-current={today ? 'date' : undefined}>
                            <b>{today ? 'Today' : weekday(d.dt, offset)}</b>
                            <WeatherIcon condition={d.condition} />
                            <span>{Math.round(d.min)}°</span>
                            <div>
                                <i style={{ left: position(d.min) + '%', right: 100 - position(d.max) + '%' }} />
                            </div>
                            <b>{Math.round(d.max)}°</b>
                            <span>
                                <LuWind />
                                {Math.round(d.wind)} m/s
                            </span>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
