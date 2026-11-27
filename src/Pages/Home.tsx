import { Bell, Building2, Car, HeartPulse, Hotel, LayoutGrid, Search, ShoppingBag, Star, Utensils, Wrench } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Link } from 'react-router-dom'
import { categories, lieux } from '../data'

const icones: Record<string, LucideIcon> = {
    Hôtels: Hotel,
    Restaurants: Utensils,
    Transport: Car,
    Boutiques: ShoppingBag,
    Artisants: Wrench,
    Santé: HeartPulse,
    Immobilier: Building2,
    Plus: LayoutGrid,
}

const prenom = 'Ben'

export default function Home() {
  return (
        <div>
            <div className="rounded-b-3xl bg-navy px-5 pb-6 pt-6 text-white">
                <div className="flex items-center justify-between">
                    <h1 className="text-lg font-bold">
                        Bonjour {prenom} 👋
                    </h1>
                    <Bell size={22} aria-label="Notifications" />
                </div>
                <button className="mt-4 flex w-full items-center justify-between rounded-xl bg-white px-4 py-3 text-left text-sm font-medium text-slate-400">
                    Que recherchez-vous ?
                    <Search size={18} />
                </button>
            </div>

            <section className="p-5">
                <h2 className="mb-3 font-bold text-navy">Catégories</h2>
                <div className="grid grid-cols-4 gap-4">
                    {categories.map((c) =>{
                        const Icone = icones[c] ?? LayoutGrid 
                        return (
                            <button key={c} className="flex flex-col items-center gap-1 text-xs font-medium text-navy">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
                                    <Icone size={22} />
                                </span>
                                {c}
                            </button>
                        )
                    })}
                </div>
            </section>

            <section className="space-y-3 px-5">
                <h2 className="font-bold text-navy">Services populaires</h2>
                {lieux.map((l) => (
                    <Link key={l.id} to={`/place/${l.id}`} className="flex gap-3 rounded-2xl border-slate-100 p-3 shadow-sm">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-navy text-xl font-extrabold text-white">
                            {l.nom[0]}
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="truncate font-bold text-navy">{l.nom}</div>
                            <div className="text-xs text-slate-500">{l.adresse}</div>
                            <div className="flex items-center gap-1 text-xs">
                                <Star size={13} className="fill-brand text-brand" />
                                {l.note} <span className="text-slate-400"> ({l.avis} avis) </span>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-brand"> ${l.prix}</div>
                            <div className="text-xs text-slate-400">${l.unite}</div>
                        </div>
                    </Link>
                ))}
            </section>

        </div>
  )
}
