import type { NomCategorie } from './categories'
import type { Action } from './actions'

export type Produit = {
    id: string
    nom: string
    prix: number
    description?: string
    photo?:string
}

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
    photos?: string[]
    catalogue?: Produit[]
    actions?: Action[] //pour changer les actions disponibles pour ce lieu, sinon on prend celles par défaut de la catégorie
    site?: string
}

export const lieux: Lieu[] =[
    { id: '1', nom: 'Royal Palm Hôtel', categorie: 'Hôtels', adresse: 'Cocody, Lubumbashi', prix: 120, unite: 'nuit', note: 4.6, avis: 130, degrade: 'from-orange-400 to-rose-500', photo: '/lieux/royal-palm.jpg', description: 'Hôtel de luxe avec piscine et spa, offrant des chambres élégantes et un service exceptionnel.', telephone: '+243 123 456 789', site: 'https://www.royalpalmhotel.com', photos: ['/lieux/royal-palm.jpg','/lieux/royal-palm.jpg','/lieux/royal-palm.jpg'], catalogue: [{ id:'c1', nom: 'Chambre de luxe', prix: 150, description: 'Chambre spacieuse avec vue sur la piscine.' }, { id:'c2', nom: 'Suite présidentielle', prix: 300, description: 'Suite spacieuse avec vue panoramique.' }] },
    { id: '2', nom: 'Le Boucher', categorie: 'Restaurants', adresse: 'Marcody, Kinshasa', prix: 35, unite: 'pers', note: 4.7, avis: 98, degrade: 'from-sky-400 to-indigo-500', photo: '/lieux/boucher.jpg', description: 'Restaurant spécialisé dans les viandes grillées, offrant une expérience culinaire unique.', telephone: '+243 987 654 321', site: 'https://www.leboucher.com', photos: ['/lieux/boucher.jpg','/lieux/boucher.jpg','/lieux/boucher.jpg'], catalogue: [{ id:'c3', nom: 'Steak de bœuf', prix: 25, description: 'Steak de bœuf juteux cuit à la perfection.' }, { id:'c4', nom: 'Côtelette d’agneau', prix: 30, description: 'Côtelette d’agneau tendre et savoureuse.' }] },
    { id: '3', nom: 'Mulykap', categorie: 'Transport', adresse: 'Plateau, Lubumbashi', prix: 10, unite: 'course', note: 4.7, avis: 76, degrade: 'from-amber-400 to-orange-600', photo: '/lieux/mlkp.jpg', description: 'Service de transport fiable et confortable, offrant des trajets rapides et sécurisés.', telephone: '+243 456 789 012', site: 'https://www.mulykap.com', photos: ['/lieux/mlkp.jpg','/lieux/mlkp.jpg','/lieux/mlkp.jpg'], catalogue: [{ id:'c5', nom: 'Course standard', prix: 10, description: 'Course rapide et économique.' }, { id:'c6', nom: 'Course premium', prix: 20, description: 'Course avec véhicule haut de gamme.' }] },
    { id: '4', nom: 'Bella Car', categorie: 'Véhicule', adresse: 'Cocody, Kolwezi', prix: 10.005, unite: 'article', note: 4.5, avis: 54, degrade: 'from-emerald-400 to-teal-600', photo: '/lieux/car.jpg', description: 'Véhicule de luxe avec options premium.', telephone: '+243 321 654 987', site: 'https://www.bellacar.com', photos: ['/lieux/car.jpg','/lieux/car.jpg','/lieux/car.jpg'], catalogue: [{ id:'c7', nom: 'Voiture de ville', prix: 10.005, description: 'Voiture compacte et économique.' }, { id:'c8', nom: 'SUV de luxe', prix: 25, description: 'SUV spacieux et confortable.' }] },
    { id: '5', nom: 'Bella Boutique', categorie: 'Boutiques', adresse: 'Cocody, Kolwezi', prix: 10, unite: 'course', note: 4.4, avis: 86, degrade: 'from-violet-400 to-fuchsia-700', photo: '/lieux/shop.jpg', description: 'Boutique de mode avec une sélection unique de vêtements et accessoires.', telephone: '+243 654 321 987', site: 'https://www.bellaboutique.com', photos: ['/lieux/shop.jpg','/lieux/shop.jpg','/lieux/shop.jpg'], catalogue: [{ id:'c9', nom: 'Robe d’été', prix: 20, description: 'Robe légère et élégante pour l’été.' }, { id:'c10', nom: 'Manteau d’hiver', prix: 50, description: 'Manteau chaud et stylé pour l’hiver.' }] },
]