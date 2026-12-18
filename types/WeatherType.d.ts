export interface WeatherEntity {
    id: number;
    main: string;
    description: string;
    icon: string;
}
export interface HourlyEntity {
    pop?: number;
    dt: number;
    temp: number;
    weather: WeatherEntity[];
}
export interface Current extends HourlyEntity {
    sunrise: number;
    sunset: number;
    feels_like: number;
    pressure: number;
    humidity: number;
    dew_point: number;
    clouds: number;
    visibility: number;
    wind_speed: number;
    wind_deg: number;
}
export interface DailyEntity {
    dt: number;
    min: number;
    max: number;
    wind: number;
    condition: WeatherEntity;
}
export interface WeatherType {
    offset: number;
    current: Current;
    hourly: HourlyEntity[];
    daily: DailyEntity[];
}
