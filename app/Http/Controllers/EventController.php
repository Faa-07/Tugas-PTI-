<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class EventController extends Controller
{
    /**
     * Kirim data acara ke halaman React via Inertia props.
     * Di proyek nyata, data ini bisa diambil dari database (Event::all()).
     */
    public function index(): Response
    {
        // ── Data acara (simulasi database) ──────────────────────────
        // Setiap array = satu set props yang diteruskan ke <EventCard />
        $events = [
            [
                'id'          => 1,
                'title'       => 'Sharing Session Manajemen Organisasi',
                'imageUrl'    => 'https://cdn2.sifestunsri.com/img/proker/ssmo2-card.png',
                'description' => 'Sharing session mengenai dasar-dasar manajemen organisasi, kepemimpinan, komunikasi tim, serta strategi membangun organisasi mahasiswa yang efektif dan berkelanjutan.',
                'date'        => '15 Juli 2025',
                'time'        => '09:00 WIB',
                'location'    => 'Dewan Perwakilan Daerah RI Provinsi Sumatera Selatan',
                'category'    => 'Seminar',
                'isFeatured'  => false,
                'ticketPrice' => 0,
            ],
            [
                'id'          => 2,
                'title'       => 'Seminar Job Finding',
                'imageUrl'    => 'https://cdn2.sifestunsri.com/img/proker/sjf-card.png',
                'description' => 'Seminar yang membahas strategi mencari pekerjaan, menyusun CV dan portofolio, menghadapi wawancara kerja, serta tips membangun karier bagi mahasiswa dan fresh graduate.',
                'date'        => '22 Juli 2025',
                'time'        => '08:30 WIB',
                'location'    => 'Gedung BAPELKES',
                'category'    => 'Seminar',
                'isFeatured'  => true,
                'ticketPrice' => 15000,
            ],
            [
                'id'          => 3,
                'title'       => 'UI/UX Exhibition',
                'imageUrl'    => 'https://cdn2.sifestunsri.com/img/proker/exhibition-card.png',
                'description' => 'Pameran karya UI/UX hasil kreativitas mahasiswa yang menampilkan berbagai desain aplikasi dan website inovatif, disertai sesi presentasi serta penilaian dari praktisi industri.',
                'date'        => '28 Juli 2025',
                'time'        => '10:00 WIB',
                'location'    => 'Gedung BAPELKES',
                'category'    => 'Seminar',
                'isFeatured'  => true,
                'ticketPrice' => 0,
            ],
            [
                'id'          => 4,
                'title'       => 'Workshop Desain Grafis',
                'imageUrl'    => 'https://cdn2.sifestunsri.com/img/proker/wdg-card.png',
                'description' => 'Workshop interaktif yang membahas teknik dasar hingga lanjutan desain grafis menggunakan Adobe Photoshop, Illustrator, dan Canva untuk kebutuhan digital maupun cetak.',
                'date'        => '1–3 Agustus 2025',
                'time'        => '09:00 WIB',
                'location'    => 'Zoom',
                'category'    => 'Workshop',
                'isFeatured'  => false,
                'ticketPrice' => 0,
            ],
            [
                'id'          => 5,
                'title'       => 'Lomba 17 Agustus',
                'imageUrl'    => 'https://cdn2.sifestunsri.com/img/proker/17-card.png',
                'description' => 'Rangkaian perlombaan dalam rangka memperingati Hari Kemerdekaan Republik Indonesia yang meliputi berbagai permainan tradisional, olahraga, dan kompetisi antarmahasiswa.',
                'date'        => '17 Agustus 2025',
                'time'        => '08:00 WIB',
                'location'    => 'Jakabaring Sport City Palembang',
                'category'    => 'Olahraga',
                'isFeatured'  => false,
                'ticketPrice' => 0,
            ],
            [
                'id'          => 6,
                'title'       => 'Inagurasi',
                'imageUrl'    => 'https://cdn2.sifestunsri.com/img/proker/inagurasi-card.png',
                'description' => 'Acara puncak penyambutan mahasiswa baru yang dimeriahkan dengan penampilan seni, hiburan, penghargaan, serta pengukuhan sebagai bagian dari keluarga besar kampus.',
                'date'        => '20 Agustus 2025',
                'time'        => '10:00 WIB',
                'location'    => 'Grand Atyasa Convention Center Palembang',
                'category'    => 'Orientasi',
                'isFeatured'  => false,
                'ticketPrice' => 100000,
            ],
                        [
                'id'          => 7,
                'title'       => 'PKKMB Unsri 2026',
                'imageUrl'    => 'https://cdn2.sifestunsri.com/img/proker/pkkmb-card.png',
                'description' => 'Program Pengenalan Kehidupan Kampus bagi Mahasiswa Baru Universitas Sriwijaya yang bertujuan memperkenalkan lingkungan kampus, sistem akademik, organisasi kemahasiswaan, serta nilai-nilai kampus.',
                'date'        => '13-15 Agustus 2025',
                'time'        => '06:00 WIB',
                'location'    => 'Universitas Sriwijaya Indralaya',
                'category'    => 'Orientasi',
                'isFeatured'  => true,
                'ticketPrice' => 0,
            ],
                        [
                'id'          => 8,
                'title'       => 'SI Fest 2026',
                'imageUrl'    => 'https://cdn2.sifestunsri.com/img/proker/sifest-card.png',
                'description' => 'Festival tahunan Program Studi Sistem Informasi yang menghadirkan seminar teknologi, kompetisi, pameran proyek mahasiswa, bazar, hiburan, serta berbagai kegiatan untuk civitas akademika.',
                'date'        => '28 September 2025',
                'time'        => '10:00 WIB',
                'location'    => 'Grand Atyasa Convention Center Palembang',
                'category'    => 'Seminar',
                'isFeatured'  => true,
                'ticketPrice' => 100000,
            ],
        ];

        // ── Kirim data ke halaman React via Inertia ─────────────────
        return Inertia::render('Events', [
            'events'      => $events,
            'totalEvents' => count($events),
        ]);
    }
}
