export const categories = ['Hôtels', 'Restaurants', 'Transport', 'Boutiques', 'Artisants', 'Santé', 'Immobilier', 'Plus']

export type Lieu = {
    id: string
    nom: string
    categoriie: string
    quartier: string
    prix: number
    unite: string
    note: number
    avis: number
}

export const lieux: Lieu[] =[
    { id: '1', nom: 'Royal Palm Hôtel', categoriie: 'Hôtels', adresse: 'Cocody, Lubumbashi', prix: 120, unite: 'nuit', note: 4.6, avis: 130 },
    { id: '2', nom: 'Le Boucher', categoriie: 'Restaurants', adresse: 'Marcody, Kinshasa', prix: 35, unite: 'pers', note: 4.7, avis: 98 },
    { id: '3', nom: 'Mulykap', categoriie: 'Transport', adresse: 'Plateau, Lubumbashi', prix: 10, unite: 'course', note: 4.7, avis: 76 },
    { id: '4', nom: 'Bella Boutique', categoriie: 'Boutiques', adresse: 'Cocody, Kolwezi', prix: 50, unite: 'article', note: 4.5, avis: 54 },
]