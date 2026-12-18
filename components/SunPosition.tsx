'use client';
import { LuSun, LuSunrise, LuSunset } from 'react-icons/lu';
import { time } from '@/utils/time';
import { useClock } from './LocalDate';
export default function SunPosition({ sunrise, sunset, offset, now }: { sunrise: number; sunset: number; offset: number; now: number }) {
    const dt = useClock(now);
    const minutes = Math.round((sunset - sunrise) / 60);
    const t = Math.max(0, Math.min(1, (dt - sunrise) / (sunset - sunrise)));
    const x = 16 + 288 * t,
        y = 84 - 272 * t * (1 - t);
    return (
        <section className="panel sun">
            <h2>
                <LuSun />
                Sun position{' '}
                {minutes > 0 && (
                    <small>
                        {Math.floor(minutes / 60)}h {minutes % 60}m
                    </small>
                )}
            </h2>
            {minutes > 0 ?
                <>
                    <svg className="trajectory" viewBox="0 0 320 96" aria-hidden>
                        <defs>
                            <linearGradient id="dawn" x2="0" y2="1">
                                <stop stopColor="#ffbd44" stopOpacity=".19" />
                                <stop offset="1" stopColor="#ff9433" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path d="M16 84Q160 -52 304 84" fill="url(#dawn)" stroke="#897459" strokeDasharray="4 5" strokeWidth="2" />
                        <path d="M0 84H320" stroke="#485060" />
                        <path d={`M16 84Q${16 + 144 * t} ${84 - 136 * t} ${x} ${y}`} fill="none" stroke="#ffba57" strokeWidth="2" />
                        {t > 0 && t < 1 && <circle cx={x} cy={y} r="8" fill="#ffcd64" style={{ filter: 'drop-shadow(0 0 6px #ffa52e)' }} />}
                    </svg>
                    <div className="flex justify-between">
                        <span>
                            <LuSunrise />
                            Sunrise <b>{time(sunrise, offset)}</b>
                        </span>
                        <span>
                            <LuSunset />
                            Sunset <b>{time(sunset, offset)}</b>
                        </span>
                    </div>
                </>
            :   <p>Daylight times unavailable</p>}
        </section>
    );
}
