export interface EventCardProps {
    id: number;
    title: string;
    description: string;
    date: string;       
    time: string;       
    location: string;
    category: string;
    imageUrl?: string;  
    isFeatured?: boolean;
    ticketPrice?: number; 
}

function CategoryBadge({ category }: { category: string }) {
    const colorMap: Record<string, string> = {
        Seminar:     'bg-blue-100 text-blue-700',
        Workshop:    'bg-purple-100 text-purple-700',
        Orientasi:   'bg-pink-100 text-pink-700',
        Olahraga:    'bg-green-100 text-green-700',
    };
    const colorClass = colorMap[category] ?? 'bg-gray-100 text-gray-600';

    return (
        <span className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${colorClass}`}>
            {category}
        </span>
    );
}

export default function EventCard({
    title,
    description,
    date,
    time,
    location,
    category,
    imageUrl,
    isFeatured = false,
    ticketPrice,
}: EventCardProps) {

    const hargaDisplay =
        ticketPrice === undefined || ticketPrice === null || ticketPrice === 0
            ? 'GRATIS'
            : `Rp ${ticketPrice.toLocaleString('id-ID')}`;

    return (
        <article
            className={[
                'group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md',
                'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
                isFeatured ? 'ring-2 ring-indigo-500' : '',
            ].join(' ')}
        >
            {/* ── Gambar / Placeholder ── */}
            <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={title}
                        className="h-58 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center">
                        <svg
                            className="h-16 w-16 text-indigo-300"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                    </div>
                )}

                {/* Badge "Featured" — hanya muncul jika props isFeatured = true */}
                {isFeatured && (
                    <div className="absolute top-3 left-3 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white shadow">
                        ⭐ Unggulan
                    </div>
                )}

                {/* Harga di pojok kanan atas */}
                <div
                    className={[
                        'absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold shadow',
                        hargaDisplay === 'GRATIS'
                            ? 'bg-emerald-500 text-white'
                            : 'bg-white text-indigo-700',
                    ].join(' ')}
                >
                    {hargaDisplay}
                </div>
            </div>

            {/* ── Body Kartu ── */}
            <div className="flex flex-1 flex-col gap-3 p-5">

                {/* Kategori — datang dari props.category */}
                <CategoryBadge category={category} />

                {/* Judul Acara */}
                <h2 className="text-lg leading-snug font-bold text-gray-800 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {title}
                </h2>

                {/* Deskripsi singkat */}
                <p className="text-sm text-gray-500 line-clamp-2 flex-1">
                    {description}
                </p>

                {/* Info tanggal, waktu, lokasi */}
                <div className="mt-1 space-y-1.5 border-t border-gray-100 pt-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        {/* Icon kalender */}
                        <svg className="h-4 w-4 shrink-0 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {/* Props date dan time dirender di sini */}
                        <span>{date} · {time}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* Icon lokasi */}
                        <svg className="h-4 w-4 shrink-0 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {/* Props location */}
                        <span className="truncate">{location}</span>
                    </div>
                </div>

                {/* Tombol aksi */}
                <button
                    className="mt-2 w-full cursor-pointer rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white
                    transition-colors duration-200 hover:bg-indigo-700 active:scale-95"
                >
                    Daftar Sekarang →
                </button>
            </div>
        </article>
    );
}
