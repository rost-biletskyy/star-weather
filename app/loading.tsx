export default function Loading() {
    return (
        <main aria-busy="true" aria-label="Loading weather" className="dashboard grid grid-cols-12">
            {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="panel skeleton animate-pulse" />
            ))}
        </main>
    );
}
