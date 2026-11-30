import { ChevronLeft, Globe, Heart,MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom";
import { lieux } from "../data";


export default function PlaceDetail() {
    const {id} = useParams()
    const l = lieux.find((x) => x.id === id)
    const navigate = useNavigate()
    const [favori, setFavori] = useState(false)

    if(!l) {
        return (
            <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center bg-white">
                <p className="text-lg font-bold text-navy">Ce lieu n'existe pas</p>
                <Link to="/home" className="rounded-xl bg-navy-btn px-6 py-3 font-bold text-white transition hover:bg-navy-btn-hover">Retour à l'accueil</Link>
            </div>
        )
    }

    const actions = [
        {label: 'Appeler', Icone: Phone, couleur: 'bg-emerald-100 text-emerald-600', href: l.telephone ? `tel:${l.telephone}` : undefined},
        {label: 'Itinéraire', Icone: Navigation, couleur: 'bg-orange-100 text-orange-600', href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.nom} ${l.adresse}`)}`},
        {label: 'Site web', Icone: Globe, couleur: 'bg-sky-100 text-sky-600', href: l.site},
        {label: 'WhatsApp', Icone: MessageCircle, couleur: 'bg-green-100 text-green-600', href: l.telephone ? `https://wa.me/${l.telephone.replace(/\D/g, '')}` : undefined},
    ]

  return (
    <div className="mx-auto min-h-screen max-w-md bg-white pb-28">
      <div className={`relative h-72 bg-gradient-to-br ${l.degrade}`}>
        {l.photo && (
            <img src={l.photo} alt={l.nom} className="absolute inset-0 h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
        )}
        <button onClick={() => navigate(-1)} aria-label="Retour" className="absolute left-4 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy">
            <ChevronLeft size={20} />
        </button>
        <button
         onClick={() => setFavori(!favori)}
         aria-label={favori ? "Retirer des favoris" : "Ajouter aux favoris"}
         aria-pressed={favori}
         className={`absolute right-4 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy transition ${favori ? 'text-red-500' : ''}`}
        >
            <Heart className={favori ? 'fill-red-500 text-red-500' : ''} size={20} />
        </button>
      </div>

        <div className="mt-6 rounded-t-3xl bg-white px-5 pt-6">
            <h1 className="text-2xl font-extrabold text-navy">{l.nom}</h1>
            <div className="mt-2 flex items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="flex items-center gap-1 text-navy">
                    <Star size={16} className="fill-brand text-brand" />
                    {l.note.toFixed(1)} <span className="font-medium text-slate-400">({l.avis} avis)</span>
                </span>
                <span className="flex items-center gap-1"><MapPin size={16} className="text-navy" />{l.adresse}</span>
            </div>
            <span className="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-navy">
                {l.categorie}
            </span>
            <h2 className="mb-2 mt-6 text-lg font-bold text-navy">À propos</h2>
            <p className="text-sm font-medium leading-relaxed text-slate-600">{l.description ?? 'Aucune description pour le moment.'}</p>

            <div className="mt-6 grid grid-cols-4 gap-3">
                {actions.map(({label, Icone, couleur, href }) => {
                    const contenu = (
                        <>
                         <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${couleur}`}>
                            <Icone size={24} />
                         </span>
                         <span className="text-xs font-bold text-navy">{label}</span>
                        </>
                    )
                    return href ? (
                        <a key={label} href={href} target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center rounded-2xl bg-slate-100 p-3 text-center transition hover:bg-slate-200">
                            {contenu}
                        </a> ) : (
                            <span key={label} aria-disabled="true" className="flex flex-col items-center gap-2 opacity-40">{contenu}</span>
                        )
                })}
            </div>
        </div>

        <div className="fixed bottom-0 left-1/2 flex w-full max-w-md -translate-x-1/2 items-center justify-between border-t border-slate-100 bg-white px-5 py-4 shadow-lg">
            <div>
                <div className="text-2xl font-extrabold text-navy">${l.prix}</div>
                <div className="text-xs font-semibold text-slate-400">{l.unite}</div>
            </div>
            <Link to={`/book/${l.id}`} className="rounded-xl bg-brand px-10 py-4 font-bold text-white transition hover:bg-brand/90">Réserver</Link>
        </div>
    </div>
  )
}
