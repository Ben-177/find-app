import { motion } from 'framer-motion';
import { ChevronLeft, Globe, Heart,MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom";
import { actionsParCategorie, libelles } from '../actions'
import type { Action } from '../actions'
import { lieux } from "../data";
import type { Lieu } from '../data'


const wa = (tel: string, msg:string) => `https://wa.me/${tel.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`

function BoutonAction({action, l, principal }: {action: Action; l: Lieu; principal: boolean }) {
    const classe = `flex-1 rounded-xl px-3 py-3.5 text-center text-sm font-bold ${principal ? 'bg-brand text-white' : 'bg-slate-100 text-navy'} transition hover:${principal ? 'bg-brand text-white' : 'border-2 border-navy text-navy'}`
    const label = libelles[action]

    if(action === 'reserver' || action === 'rdv') {
        return <Link to={`/book/${l.id}`} className={classe}>{label}</Link>
    }
    if(!l.telephone) {
        return <span aria-disabled="true" className={`${classe} opacity-40`}>{label}</span>
    }
    const message = 
     action === 'commander'
     ? `Bonjour, je souhaite passer une commande chez ${l.nom} situé à ${l.adresse} (via FIND).`
     : `Bonjour, je vous contacte via FIND au sujet de ${l.nom} situé à ${l.adresse}.`
    return <a href={wa(l.telephone, message)} target="_blank" rel="noreferrer" className={classe}>{label}</a>
}

export default function PlaceDetail() {
    const {id} = useParams()
    const [numero, setNumero] = useState(0)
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

    const images = l.photos?.length ? l.photos : l.photo ? [l.photo] : []
    const actions = l.actions ?? actionsParCategorie[l.categorie]

    const rapides = [
        {label: 'Appeler', Icone: Phone, couleur: 'bg-emerald-100 text-emerald-600', href: l.telephone ? `tel:${l.telephone}` : undefined},
        {label: 'Itinéraire', Icone: Navigation, couleur: 'bg-orange-100 text-orange-600', href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.nom} ${l.adresse}`)}`},
        {label: 'Site web', Icone: Globe, couleur: 'bg-sky-100 text-sky-600', href: l.site},
        {label: 'WhatsApp', Icone: MessageCircle, couleur: 'bg-green-100 text-green-600', href: l.telephone ? wa(l.telephone, `Bonjour, je vous écris via FIND au sujet de ${l.nom} situé à ${l.adresse}.`) : undefined},
    ]

  return (
        <div className="mx-auto min-h-screen max-w-md bg-white pb-28">
            {/* Galerie : on fait glisser les photos de droite à gauche */}
            <div className="relative h-72">
                <div className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto" onScroll={(e) => setNumero(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
                    {(images.length ? images : [null]).map((src, k) => (
                       <div key={k} className={`relative h-full w-full flex-shrink-0 snap-center bg-gradient-to-br ${l.degrade}`}>
                            {src && <img src={src} alt={`${l.nom}, photo ${k + 1}`} className="absolute inset-0 h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />}
                       </div>
                    ))}
                </div>
                <button onClick={() => navigate(-1)} aria-label="Retour" className="absolute left-4 top-6 h-10 w-10 items-center justify-center rounded-full bg-white/90 p-2 text-navy transition hover:bg-white/90">
                    <ChevronLeft />
                </button>
                <button onClick={() => setFavori(!favori)} aria-label={favori ? "Retirer des favoris" : "Ajouter aux favoris"} aria-pressed={favori} className="absolute right-4 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy transition hover:bg-white/90">
                    <motion.span key={String(favori)} className="flex" initial={{ scale: 0.4}} animate={{ scale: 1}} transition={{ type: 'spring', stiffness: 500, damping: 12}}>
                        <Heart className={favori ? 'fill-red-500 text-red-500' : ''} />
                    </motion.span>
                    
                </button>
                {images.length > 1 && (
                    <span className="absolute bottom-10 right-4 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">
                        {numero + 1}/{images.length}
                    </span>
                )}
            </div>

            <div className="relative -m-6 rounded-t-3xl bg-white px-5 pt-6">
                <h1 className="text-2xl font-extrabold text-navy">{l.nom}</h1>
                <div className="mt-2 flex items-center gap-3 text-sm font-semibold text-slate-500">
                    <span className="flex items-center gap-1 text-navy">
                        <Star size={16} className="fill-brand text-brand" />
                        {l.note.toFixed(1)} <span className="font-medium text-slate-400">({l.avis} avis)</span>
                    </span>
                    <span className="flex items-center gap-1"><MapPin size={15} />{l.adresse}</span>
                </div>
                <span className="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-navy">{l.categorie}</span>

                <h2 className="mb-2 mt-6 text-lg font-bold text-navy">À propos</h2>
                <p className="text-sm font-medium leading-relaxed text-slate-600">{l.description ?? 'Aucune description pour le moment.'}</p>

                <div className="mt-6 grid grid-cols-4 gap-3">
                    {rapides.map(({ label, Icone, couleur, href }) => {
                        const contenu = (
                            <>
                                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${couleur}`}><Icone size={24} /></span>
                                <span className="text-xs font-bold text-navy">{label}</span>
                            </>
                        )
                        return href ? (
                            <a key={label} href={href} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2">{contenu}</a>
                        ) : (
                            <span key={label} aria-label="true" className="flex flex-col items-center gap-2 opacity-40">{contenu}</span>
                        )
                    })}
                </div>

                {l.catalogue && l.catalogue.length > 0 && (
                    <section className="mt-8">
                        <h2 className="mb-3 text-lg font-bold text-navy">Catalogue</h2>
                        <div className="space-y-3">
                            {l.catalogue.map((p) => (
                                <div key={p.id} className="flex gap-3 rounded-2xl border border-slate -100 p-3">
                                    <div className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${l.degrade}`}>
                                        {p.photo && <img src={p.photo} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="font-bold text-navy">{p.nom}</div>
                                        {p.description && <div className="line-clamp-2 text-xs font-medium text-slate-500">{p.description}</div>}
                                        <div className="mt-1 font-bold text-brand">${p.prix}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* Barre du bas : le prix et les boutons d'action du lieu*/}
            <div className="fixed bottom-0 left-1/2 flex w-full max-w-md -translate-x-1/2 items-center gap-4 border-t border-slate-100 bg-white px-5 py-4">
                <div className="shrink-0">
                    <div className="text-2xl font-extrabold text-navy">{l.prix}</div>
                    <div className="text-xs font-semibold text-slate-400">{l.unite}</div>
                </div>
                <div className="flex flex-1 gap-2">
                    {actions.map((a, k) => <BoutonAction key={a} action={a} l={l} principal={k === 0} />)}
                </div>
            </div>
        </div>
  )
}
