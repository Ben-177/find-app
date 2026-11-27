import { Building2, Bus, Car, Dumbbell, HeartPulse, Hotel, Landmark, Plane, ShoppingCart, Smartphone, Store, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Categorie = { nom: string; Icone: LucideIcon; fond: string; couleur: string }

export const categories: Categorie[] = [
    { nom: 'Hôtel', Icone: Hotel, fond: 'bg-orange-100', couleur: 'text-orange-600'},
    { nom: 'Supermarché', Icone: ShoppingCart, fond: 'bg-emerald-100', couleur: 'text-emerald-600'},
    { nom: 'Boutique', Icone: Store, fond: 'bg-violet-100', couleur: 'text-violet-600'},
    { nom: 'Restaurant', Icone: Utensils, fond: 'bg-amber-100', couleur: 'text-amber-600'},
    { nom: 'Transport', Icone: Bus, fond: 'bg-sky-100', couleur: 'text-sky-600'},
    { nom: 'Tech', Icone: Smartphone, fond: 'bg-indigo-100', couleur: 'text-indigo-600'},
    { nom: 'Santé', Icone: HeartPulse, fond: 'bg-rose-100', couleur: 'text-rose-600'},
    { nom: 'Immobilier', Icone: Building2, fond: 'bg-cyan-100', couleur: 'text-cyan-600'},
    { nom: 'Sport', Icone: Dumbbell, fond: 'bg-lime-100', couleur: 'text-lime-600'},
    { nom: 'Voyage', Icone: Plane, fond: 'bg-blue-100', couleur: 'text-blue-600'},
    { nom: 'Tourisme', Icone: Landmark, fond: 'bg-teal-100', couleur: 'text-teal-600'},
    { nom: 'Véhicule', Icone: Car, fond: 'bg-red-100', couleur: 'text-red-600'},
]