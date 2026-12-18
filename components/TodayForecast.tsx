'use client';
import { useState } from 'react';
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Filler, Tooltip } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { LuThermometer, LuClock } from 'react-icons/lu';
import type { HourlyEntity } from '@/types/WeatherType';
import { time, weekday } from '@/utils/time';
import WeatherIcon from './WeatherIcon';
ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Filler, Tooltip);

export default function TodayForecast({ data, offset }: { data: HourlyEntity[]; offset: number }) {
    const [hours, setHours] = useState(24);
    const [page, setPage] = useState(0);
    const periods = data.slice(0, hours / 3);
    const start = Math.max(0, Math.min(page * 6, periods.length - 6));
    const labels = periods.map(p => time(p.dt, offset));
    const values = periods.map(p => p.temp);
    const day = (i: number) => weekday(periods[i].dt, offset);
    return (
        <section className="panel forecast flex flex-col">
            <div className="forecast-head flex items-center justify-between flex-wrap gap-2">
                <h2>
                    <LuThermometer />
                    Temperature forecast
                </h2>
                <div className="ranges flex">
                    {[24, 48, 72].map(h => (
                        <button
                            key={h}
                            aria-pressed={hours === h}
                            onClick={() => {
                                setHours(h);
                                setPage(0);
                            }}
                        >
                            {h}h
                        </button>
                    ))}
                </div>
            </div>
            {!data.length ?
                <p>Forecast unavailable</p>
            :   <>
                    <div className="chart relative flex-1 min-h-48">
                        <Line
                            aria-label="Temperature in degrees Celsius by local time"
                            options={{
                                maintainAspectRatio: false,
                                animation: false,
                                interaction: { mode: 'index', intersect: false },
                                plugins: {
                                    tooltip: {
                                        backgroundColor: '#24344b',
                                        padding: 12,
                                        cornerRadius: 10,
                                        displayColors: false,
                                        callbacks: {
                                            title: items => day(items[0].dataIndex) + ' · ' + items[0].label,
                                            label: item => item.parsed.y.toFixed(1) + ' °C',
                                        },
                                    },
                                },
                                scales: {
                                    x: {
                                        border: { display: false },
                                        grid: { display: false },
                                        ticks: {
                                            color: '#a8b9cf',
                                            maxRotation: 0,
                                            autoSkipPadding: 20,
                                            callback: (_, i) => (hours === 24 ? labels[i] : [day(i), labels[i]]),
                                        },
                                    },
                                    y: {
                                        border: { display: false },
                                        grace: '12%',
                                        grid: { color: '#ffffff12' },
                                        ticks: { color: '#a8b9cf', maxTicksLimit: 6, padding: 8, callback: value => value + '°' },
                                    },
                                },
                            }}
                            data={{
                                labels,
                                datasets: [
                                    {
                                        data: values,
                                        cubicInterpolationMode: 'monotone',
                                        fill: 'start',
                                        pointRadius: hours === 24 ? 3 : 1.5,
                                        pointHoverRadius: 6,
                                        pointHoverBorderWidth: 2,
                                        pointHoverBorderColor: '#fff',
                                        pointBackgroundColor: '#72dafa',
                                        pointBorderWidth: 0,
                                        borderWidth: 3,
                                        borderColor: ({ chart }) => {
                                            const gradient = chart.ctx.createLinearGradient(0, 0, chart.width, 0);
                                            gradient.addColorStop(0, '#508fff');
                                            gradient.addColorStop(1, '#22d3ee');
                                            return gradient;
                                        },
                                        backgroundColor: ({ chart }) => {
                                            const gradient = chart.ctx.createLinearGradient(0, 0, 0, chart.height);
                                            gradient.addColorStop(0, '#409cff52');
                                            gradient.addColorStop(1, '#409cff00');
                                            return gradient;
                                        },
                                    },
                                ],
                            }}
                        />
                    </div>
                    <div className="hour-head flex items-center justify-between gap-2">
                        <h2>
                            <LuClock />
                            Hourly forecast
                        </h2>
                        <div className="flex">
                            <button aria-label="Earlier periods" disabled={!start} onClick={() => setPage(page - 1)}>
                                ‹
                            </button>
                            <button aria-label="Later periods" disabled={start + 6 >= periods.length} onClick={() => setPage(page + 1)}>
                                ›
                            </button>
                        </div>
                    </div>
                    <ul aria-live="polite" className="hours grid grid-cols-3 sm:grid-cols-6">
                        {periods.slice(start, start + 6).map((p, i) => (
                            <li key={p.dt} className="tile" aria-current={start + i === 0 ? 'time' : undefined}>
                                <span>
                                    {day(start + i)} {labels[start + i]}
                                </span>
                                <WeatherIcon condition={p.weather[0]} />
                                <strong>{Math.round(p.temp)}°</strong>
                                <span>{p.weather[0].main}</span>
                            </li>
                        ))}
                    </ul>
                </>
            }
        </section>
    );
}
