// OpenWeather provides the location's offset in seconds east of UTC.
export function cityDate(dt: number, offset: number) {
    return new Date((dt + offset) * 1000);
}
export function time(dt: number, offset: number) {
    return cityDate(dt, offset).toISOString().slice(11, 16);
}
export function dayKey(dt: number, offset: number) {
    return cityDate(dt, offset).toISOString().slice(0, 10);
}
export function weekday(dt: number, offset: number) {
    return cityDate(dt, offset).toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'short' });
}
