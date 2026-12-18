import { useId } from 'react';
import type { WeatherEntity } from '@/types/WeatherType';

export default function WeatherIcon({ condition }: { condition: WeatherEntity }) {
    const id = useId().replace(/:/g, '');
    const code = condition.icon.slice(0, 2);
    const clear = code === '01';
    const night = condition.icon.endsWith('n');
    const rain = ['09', '10', '11'].includes(code);
    const snow = code === '13';
    const fog = code === '50';
    const cloud = 'M27 80a19 19 0 0 1-1-38 28 28 0 0 1 54-2 20 20 0 1 1 4 40Z';
    return (
        <svg className="weather-icon" viewBox="0 0 112 112" role="img" aria-label={condition.description}>
            <defs>
                <linearGradient id={id + 'cloud'} x2=".24" y2="1">
                    <stop stopColor="#fff" />
                    <stop offset=".5" stopColor="#dceaff" />
                    <stop offset="1" stopColor="#8daeda" />
                </linearGradient>
                <radialGradient id={id + 'sun'} cx=".35" cy=".28" r=".78">
                    <stop stopColor="#fff6a4" />
                    <stop offset="1" stopColor="#ffad32" />
                </radialGradient>
            </defs>
            {(clear || code === '02' || code === '10') && (
                <g transform={clear ? 'translate(56 56)' : 'translate(76 35) scale(.72)'}>
                    {night ?
                        <path fill="#ffdf93" d="M-4-37A38 38 0 1 0 36 12 34 34 0 0 1-4-37" />
                    :   <>
                            <circle r="31" fill={`url(#${id}sun)`} />
                            {Array.from({ length: 12 }, (_, i) => (
                                <path
                                    key={i}
                                    d="M0 -40v-7"
                                    stroke="#ffd669"
                                    strokeWidth="6"
                                    strokeLinecap="round"
                                    transform={`rotate(${i * 30})`}
                                />
                            ))}
                        </>
                    }
                </g>
            )}
            {!clear && (
                <g transform={rain || snow || fog ? 'translate(0 -5)' : 'translate(0 5)'}>
                    {code === '04' && <path d={cloud} transform="translate(32 -7) scale(.76)" fill="#91add2" />}
                    <path
                        d={cloud}
                        fill={`url(#${id}cloud)`}
                        transform={['02', '04', '10'].includes(code) ? 'translate(0 15) scale(.9)' : ''}
                    />
                </g>
            )}
            {code === '11' ?
                <path fill="#ffcd55" d="M55 64h18L57 83h12l-30 26 10-20H37Z" />
            :   rain && <path d="M34 86l-5 10m28-10-8 17m30-17-5 10" stroke="#52ceff" strokeWidth="7" strokeLinecap="round" />}
            {fog && <path d="M20 86h72M32 99h48" stroke="#bed3ea" strokeWidth="6" strokeLinecap="round" />}
            {snow &&
                [32, 56, 80].map(x => (
                    <path key={x} transform={`translate(${x} 93)`} d="M0-10V10M-9-5 9 5M-9 5 9-5" stroke="#bef1ff" strokeWidth="4" />
                ))}
        </svg>
    );
}
