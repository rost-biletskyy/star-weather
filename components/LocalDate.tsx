'use client';
import { useEffect, useState } from 'react';
import { cityDate, time } from '@/utils/time';
export function useClock(initial: number) {
    const [now, setNow] = useState(initial);
    useEffect(() => {
        const tick = () => setNow(Math.floor(Date.now() / 1000));
        tick();
        const timer = setInterval(tick, 15000);
        return () => clearInterval(timer);
    }, [initial]);
    return now;
}
export default function LocalDate({ now, offset }: { now: number; offset: number }) {
    const dt = useClock(now);
    return (
        <p>
            {cityDate(dt, offset).toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'short' })} ·{' '}
            {time(dt, offset)} local
        </p>
    );
}
