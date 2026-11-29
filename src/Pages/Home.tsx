import { Heart, Search, Star } from "lucide-react"
import { Link } from 'react-router-dom'
import { categories } from "../Categories"
import { lieux } from '../data'
import { Icon } from '@iconify/react'

const prenom = 'Ben'

export default function Home() {
  return (
        <div>
            <div className="bg-canvas">
                <header>
                    <svg viewBox="0 0 400 60" preserveAspectRatio="none" className="mt-8 block h-14 w-full text-navy" aria-hidden="true">
                        <path d="M0 60V28C70 4 150 8 230 26S350 40 400 18V60Z" fill="currentColor" />
                    </svg>
                    <div className="-mt-px bg-navy px-5 pb-7">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-bold text-white">Bonjour {prenom} 👋</h1>
                            <div className="flex items-center gap-4">
                                <Link to="/favorites" aria-label="Favoris">
                                    <Heart size={34} className="fill-red-500 text-red-500" />
                                </Link>
                                <Link to="/profile" aria-label="Profil" className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/80 bg-brand text-xl font-bold text-white">
                                    {prenom[0]}
                                </Link>
                            </div>
                        </div>
                        <Link to="/search" className="mt-5 flex items-center justify-between rounded-full bg-white px-6 py-4 text-base font-semibold text-navy">
                            Que recherchez-vous ?
                            <Search size={24} />
                        </Link>
                    </div>
                </header>
            </div>

            <section className="px-5 pt-6">
                <h2 className="mb-5 text-xl font-bold text-navy">Catégories</h2>
                <div className="grid grid-cols-4 gap-x-2 gap-y-5">
                    {categories.map(({nom, icone}) =>(
                        <Link key={nom} to={`/search?cat=${encodeURIComponent(nom)}`} className="flex flex-col items-center gap-2 text-xs font-bold text-navy">
                            <span className={`flex h-16 w-16 items-center judtify-center rounded-2xl bg-slate-200/70`}>
                                <Icon icon={icone} width={50} height={50} />
                            </span>
                            {nom}
                        </Link>
                    ))}
                </div>
            </section>

            <section className="mt-8 pb-6">
                <h2 className="px-5 text-2xl font-bold text-navy">Services populaires</h2>
                <div className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4">
                    {lieux.map((l) => (
                    <Link key={l.id} to={`/place/${l.id}`} className="w-[82%] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-md">
                        <div className={`relative h-44 bg-gradient-to-br ${l.degrade}`}>
                            {l.photo && (
                                <img src={l.photo} alt={l.nom} className="absolute inset-0 h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                            )}
                            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy">{l.categorie}</span>
                        </div>
                        <div className="p-4">
                            <div className="truncate text-lg font-bold text-navy">{l.nom}</div>
                            <div className="text-xs font-medium text-slate-500">{l.adresse}</div>
                            <div className="mt-3 flex items-center judtify-between rounded-full bg-slate-100 px-4 py-2">
                                <span className="flex items-center gap-1.5 text-sm font-bold text-navy">
                                    <Star size={16} className="fill-brand text-brand" />
                                    {l.note.toFixed(1)} 
                                    <span className="font-medium text-slate-400"> ({l.avis} avis) </span>
                                </span>
                                <span className="font-bold text-navy" >
                                    ${l.prix}/{l.unite}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
                </div>
            </section>
        </div>
  )
}
