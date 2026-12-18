import type { Air } from '@/types/AirType';
import { LuWaves } from 'react-icons/lu';
const levels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very poor'];
const colors = ['#4adea5', '#a3e46b', '#facc63', '#fb9363', '#f67a9f'];
const labels = { pm2_5: 'PM₂.₅', pm10: 'PM₁₀', co: 'CO', nh3: 'NH₃', no: 'NO', no2: 'NO₂', o3: 'O₃', so2: 'SO₂' };
export default function AirQuality({ data }: { data: Air | null }) {
    const index = (data?.main.aqi ?? 0) - 1;
    return (
        <section className="panel air">
            <h2>
                <LuWaves />
                Air quality <small>µg/m³</small>
            </h2>
            {data && levels[index] ?
                <>
                    <div className="flex items-center justify-between">
                        <strong style={{ color: colors[index] }}>{levels[index]}</strong>
                        <span>AQI {index + 1} / 5</span>
                    </div>
                    <div className="meter" aria-hidden>
                        {colors.map((color, i) => (
                            <div key={color} style={{ background: color }}>
                                {i === index && <i />}
                            </div>
                        ))}
                    </div>
                    <dl className="grid grid-cols-4 gap-2">
                        {(Object.keys(labels) as (keyof typeof labels)[]).map(key => (
                            <div className="tile" key={key}>
                                <dt>{labels[key]}</dt>
                                <dd>{data.components[key].toFixed(1)}</dd>
                            </div>
                        ))}
                    </dl>
                </>
            :   <p>Air readings unavailable</p>}
        </section>
    );
}
