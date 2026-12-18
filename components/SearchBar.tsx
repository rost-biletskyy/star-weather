'use client';
import { Suspense, useTransition } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { LuSearch, LuCloud, LuSparkles, LuLoader } from 'react-icons/lu';
function Search() {
    const params = useSearchParams();
    const router = useRouter();
    const [pending, start] = useTransition();
    return (
        <form
            role="search"
            action="/"
            method="get"
            onSubmit={event => {
                event.preventDefault();
                const q = String(new FormData(event.currentTarget).get('q')).trim();
                if (!q) return;
                const next = new URLSearchParams(params.toString());
                next.set('q', q);
                start(() => {
                    if (q === params.get('q')) router.refresh();
                    else router.push(`/?${next.toString()}`);
                });
            }}
        >
            <LuSearch aria-hidden />
            <input
                key={params.get('q')}
                type="search"
                aria-label="City"
                name="q"
                defaultValue={params.get('q') || ''}
                required
                pattern=".*\S.*"
                placeholder="Search for a city…"
            />
            <button disabled={pending}>
                {pending ?
                    <LuLoader className="animate-spin" aria-label="Searching" />
                :   'Search'}
            </button>
        </form>
    );
}
export default function SearchBar() {
    return (
        <header className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="brand flex items-center gap-3">
                <span>
                    <LuCloud />
                    <LuSparkles />
                </span>
                Star Weather
            </Link>
            <Suspense fallback={<div className="h-12" />}>
                <Search />
            </Suspense>
        </header>
    );
}
