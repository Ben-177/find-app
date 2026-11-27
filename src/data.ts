
export type Lieu = {
    id: string
    nom: string
    categorie: string
    adresse: string
    prix: number
    unite: string
    note: number
    avis: number
    degrade: string
    photo?: string
}

export const lieux: Lieu[] =[
    { id: '1', nom: 'Royal Palm Hôtel', categorie: 'Hôtels', adresse: 'Cocody, Lubumbashi', prix: 120, unite: 'nuit', note: 4.6, avis: 130, degrade: 'from-orange-400 to-rose-500' },
    { id: '2', nom: 'Le Boucher', categorie: 'Restaurants', adresse: 'Marcody, Kinshasa', prix: 35, unite: 'pers', note: 4.7, avis: 98, degrade: 'from-sky-400 to-indigo-500' },
    { id: '3', nom: 'Mulykap', categorie: 'Transport', adresse: 'Plateau, Lubumbashi', prix: 10, unite: 'course', note: 4.7, avis: 76, degrade: 'from-amber-400 to-orange-600'},
    { id: '4', nom: 'Bella Car', categorie: 'Transport', adresse: 'Cocody, Kolwezi', prix: 50, unite: 'article', note: 4.5, avis: 54, degrade: 'from-emerald-400 to-teal-600' },
    { id: '5', nom: 'Bella Boutique', categorie: 'Boutiques', adresse: 'Cocody, Kolwezi', prix: 10, unite: 'course', note: 4.4, avis: 86, degrade: 'from-violet-400 to-fuchsia-700' },
]