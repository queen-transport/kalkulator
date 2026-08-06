export interface Destination {
  id: string
  name: string
  /** Biaya tambahan per hari di atas tarif dasar dalam kota. */
  extraPerDay: number
  note?: string
}

// PLACEHOLDER: hanya "Dalam Kota Surabaya" yang punya tarif resmi saat ini.
// Nominal luar kota di bawah ini adalah ESTIMASI KASAR agar kalkulator bisa
// dicoba — ganti dengan tarif resmi begitu tersedia.
export const destinations: Destination[] = [
  {
    id: 'surabaya',
    name: 'Dalam Kota Surabaya',
    extraPerDay: 0,
  },
  {
    id: 'sekitar-surabaya',
    name: 'Sekitar Surabaya (Sidoarjo, Gresik, Mojokerto)',
    extraPerDay: 300_000,
    note: 'Estimasi awal, belum tarif resmi',
  },
  {
    id: 'luar-kota-dekat',
    name: 'Luar Kota Dekat (Malang, Batu, Bromo)',
    extraPerDay: 600_000,
    note: 'Estimasi awal, belum tarif resmi',
  },
  {
    id: 'luar-kota-jauh',
    name: 'Luar Kota Jauh (Jawa Tengah, Jawa Barat, Bali)',
    extraPerDay: 1_200_000,
    note: 'Estimasi awal, belum tarif resmi',
  },
]
