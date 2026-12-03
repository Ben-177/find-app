import { Icon } from '@iconify/react'
import { Search, SlidersHorizontal, Star, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { categories } from '../Categories'
import { lieux } from '../data'
import type { Lieu } from '../data'

// "Hôtel" et "hôtel" doivent donner le même résultat : on retire accent et majuscules

const normaliser = (s:string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function LigneLieu({ l }: { l: Lieu}) {
    return (
        <Link to={`/place/${l.id}`} className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm">
            <div className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${l.degrade}`}>
                {l.photo && (
                    <img src={l.photo} alt="" className="absolute inset-0 h-full object-cover" onError={(e) =>(e.currentTarget.style.display = 'none')} />
                )}
            </div>
            <div className="min-w-0 flex-1">
                <div className="truncate font-bold text-navy">{l.nom}</div>
                <div className="text-xs font-medium text-slate-500">{l.categorie} • {l.adresse}</div>
                <div className="mt-1 flex items-center gap-1 text-xs font-bold text-navy">
                    <Star size={13} className="fill-brand text-brand" />
                    {l.note.toFixed(1)} <span className="font-medium text-slate-400">(l.avis)</span>
                </div>
            </div>
            <div className="text-right text-sm font-bold text-brand">
                ${l.prix} <span className="text-xs font-medium text-slate-400">/{l.unite}</span>
            </div>

        </Link>
    )
}

export default function SearchPage() {
    const [q, setQ] = useState('')
    const [params, setParams] = useSearchParams()
    const cat = params.get('cat')
    const choisir = (nom: string | null) => setParams(nom ? {cat: nom} : {})

    const terme = normaliser(q.trim())
    const actif = terme !== '' || cat !== null
    const resultats = lieux.filter(
        (l) =>(cat === null || l.categorie === cat) && normaliser(`${l.nom} ${l.categorie} ${l.adresse}`).includes(terme),
    )
    return (
        <div className="min-h-screen bg-canvas px-5 pt--8">
            <div className="flex gap-3">
                <div className="relative flex-1">
                    <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /> 
                    <input 
                        autoFocus={!cat}
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Rechercher un lieu, un service, un article..."
                        aria-label="Rechercher"
                        className="w-full rounded-full bg-white py-4 pl-12 pr-12 text-base font-semibold shadow-sm placeholder:text-slate-400"
                    />
                    {q && (
                        <button onClick={() => setQ('')} aria-label="Effacer" className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <X size={20} />
                        </button>
                    )}
                </div>
                <button aria-label="Filtres" className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white">
                    <SlidersHorizontal size={20} />
                </button>
            </div>

            {cat && (
                <button onClick={() => choisir(null)} className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-bold text-white">
                    {cat} <X size={16} />
                </button>
            )}

            {actif ? (
                <section className="mt-5 space-y-3 pb-6">
                    <p className="text-sm font-semibold text-slate-500">
                        {resultats.length} résultat{resultats.length > 1 ? 's' : ''}
                    </p>
                    {resultats.map((l) => <LigneLieu key={lieux.id} l={l} />)}
                    {resultats.length === 0 && <p className="py-12 text-center font-semibold text-slate-400">Aucun résultat. Essayez un autre mot.</p>}
                </section>
            ) : (
                <>
                    <section className="mt-6">
                        <h2 className="mb-3 text-lg font-bold text-navy">Récents</h2>
                        <div className="space-y-3">{lieux.slice(0, 3).map((l) => <LigneLieu key={l.id} l={l} />)}</div>
                    </section>
                    <section className="mt-8 pb-6">
                        <h2 className="mb-4 text-lg font-bold text-navy">Catégories</h2>
                        <div className="grid grid-cols-4 gap-x-2 gap-y-5">
                            {categories.map(({nom, icone}) => (
                                <button key={nom} onClick={() => choisir(nom)} className="flex felx-col items-center gap-2 text-xs font-bold text-navy">
                                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-200/70">
                                        <Icon icon={icone} width={40} height={40} />
                                    </span>
                                    {nom}
                                </button>
                            ))}
                        </div>
                    </section>
                </>
            )}
        </div>
    )
}