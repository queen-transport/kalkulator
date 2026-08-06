import alphardHv from '../../assets/cars/alphard-hv.jpeg'
import alphardFl from '../../assets/cars/alphard-fl.jpg'
import hiacePremioLuxury from '../../assets/cars/hiace-premio-luxury.jpg'
import fortunerNewLegend from '../../assets/cars/fortuner-new-legend.jpg'
import fortunerGr from '../../assets/cars/fortuner-gr.jpeg'
import hiacePremioStandard from '../../assets/cars/hiace-premio-standard.jpeg'
import zenixQ from '../../assets/cars/zenix-q.jpeg'
import zenixG from '../../assets/cars/zenix-g.jpg'
import hiaceCommuter from '../../assets/cars/hiace-commuter.jpeg'
import innovaReborn from '../../assets/cars/innova-reborn.jpeg'

export interface Car {
  id: string
  name: string
  seats: number
  pricePerDay: number
  image: string
}

// Tarif dalam kota Surabaya, sudah termasuk BBM, tol, dan driver.
// Sumber: daftar harga resmi Queen Transport (Agu 2026).
export const cars: Car[] = [
  { id: 'alphard-hv', name: 'Alphard Type HV', seats: 6, pricePerDay: 3_950_000, image: alphardHv },
  { id: 'alphard-fl', name: 'Alphard Type FL (Facelift)', seats: 6, pricePerDay: 2_950_000, image: alphardFl },
  { id: 'hiace-premio-luxury', name: 'Hiace Premio Luxury', seats: 9, pricePerDay: 2_850_000, image: hiacePremioLuxury },
  { id: 'fortuner-new-legend', name: 'Fortuner New Legend', seats: 7, pricePerDay: 2_550_000, image: fortunerNewLegend },
  { id: 'fortuner-gr', name: 'Fortuner Type GR', seats: 7, pricePerDay: 2_300_000, image: fortunerGr },
  { id: 'hiace-premio-standard', name: 'Hiace Premio Standard', seats: 14, pricePerDay: 1_850_000, image: hiacePremioStandard },
  { id: 'zenix-q', name: 'Zenix Type Q Hybrid', seats: 7, pricePerDay: 1_850_000, image: zenixQ },
  { id: 'zenix-g', name: 'Zenix Type G Hybrid', seats: 7, pricePerDay: 1_750_000, image: zenixG },
  { id: 'hiace-commuter', name: 'Hiace Commuter', seats: 14, pricePerDay: 1_700_000, image: hiaceCommuter },
  { id: 'innova-reborn', name: 'Innova Reborn', seats: 7, pricePerDay: 1_450_000, image: innovaReborn },
]
