import type { NomCategorie } from './categories'

export type Lieu = {
    id: string
    nom: string
    categorie: NomCategorie
    adresse: string
    prix: number
    unite: string
    note: number
    avis: number
    degrade: string
    photo?: string
    description?: string
    telephone?: string
    site?: string
}

export const lieux: Lieu[] =[
    { id: '1', nom: 'Royal Palm Hôtel', categorie: 'Hôtels', adresse: 'Cocody, Lubumbashi', prix: 120, unite: 'nuit', note: 4.6, avis: 130, degrade: 'from-orange-400 to-rose-500', photo: '/lieux/royal-palm.jpg', description: 'Hôtel de luxe avec piscine et spa, offrant des chambres élégantes et un service exceptionnel.', telephone: '+243 123 456 789', site: 'https://www.royalpalmhotel.com' },
    { id: '2', nom: 'Le Boucher', categorie: 'Restaurants', adresse: 'Marcody, Kinshasa', prix: 35, unite: 'pers', note: 4.7, avis: 98, degrade: 'from-sky-400 to-indigo-500', photo: '/lieux/boucher.jpg' },
    { id: '3', nom: 'Mulykap', categorie: 'Transport', adresse: 'Plateau, Lubumbashi', prix: 10, unite: 'course', note: 4.7, avis: 76, degrade: 'from-amber-400 to-orange-600', photo: '/lieux/mlkp.jpg'},
    { id: '4', nom: 'Bella Car', categorie: 'Véhicule', adresse: 'Cocody, Kolwezi', prix: 10.005, unite: 'article', note: 4.5, avis: 54, degrade: 'from-emerald-400 to-teal-600', photo: '/lieux/car.jpg' },
    { id: '5', nom: 'Bella Boutique', categorie: 'Boutiques', adresse: 'Cocody, Kolwezi', prix: 10, unite: 'course', note: 4.4, avis: 86, degrade: 'from-violet-400 to-fuchsia-700', photo: '/lieux/shop.jpg' },
]