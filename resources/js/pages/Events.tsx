import { Head } from '@inertiajs/react';
import EventCard, { EventCardProps } from '@/components/EventCard';

// ── Type props halaman — sesuai data yang dikirim controller ──
interface EventsPageProps {
    events: EventCardProps[];
    totalEvents: number;
}

export default function Events({ events, totalEvents }: EventsPageProps) {
    return (
        <>
            <Head title="Kartu Informasi Acara" />

            <div className="min-h-screen bg-gray-50">

                {/* ── Header Halaman ── */}
                <header className="bg-white border-b border-gray-200 px-6 py-10 text-center shadow-sm">
                    <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Kartu Informasi Acara
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Menampilkan <strong>{totalEvents}</strong> acara — data dikirim dari Laravel melalui Inertia props
                    </p>
                </header>

                {/* ── Grid Kartu ── */}
                <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                    {events.length === 0 ? (
                        <p className="text-center text-gray-400">Tidak ada acara tersedia.</p>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {events.map((event) => (
                                <EventCard key={event.id} {...event} />
                            ))}
                        </div>
                    )}
                </main>

                {/* ── Footer ── */}
                <footer className="mt-10 border-t border-gray-200 py-6 text-center text-xs text-gray-400">
                    © 2026 DevEvent. All rights reserved.
                </footer>
            </div>
        </>
    );
}
