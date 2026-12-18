import { LuMap } from 'react-icons/lu';
export default function Map({ lat, lon }: { lat: number; lon: number }) {
    return (
        <section className="panel wind flex flex-col">
            <h2>
                <LuMap />
                Wind map
            </h2>
            <iframe
                title="Interactive wind map"
                className="w-full flex-1"
                src={`https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=default&metricTemp=default&metricWind=default&zoom=10&overlay=wind&product=ecmwf&level=surface&lat=${lat}&lon=${lon}&message=true`}
            />
        </section>
    );
}
