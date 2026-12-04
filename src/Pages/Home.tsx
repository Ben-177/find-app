import { Heart, Search, Star } from "lucide-react"
import { Link } from 'react-router-dom'
import { categories } from "../Categories"
import { lieux } from '../data'
import { Icon } from '@iconify/react'
import { motion } from "framer-motion"
import { carte, element, liste } from "../animations"

const prenom = 'Ben'

export default function Home() {
  return (
        <div className="bg-canvas">
                <header>
                    <svg viewBox="0 0 400 60" preserveAspectRatio="none" className="mt-8 block h-14 w-full text-navy" aria-hidden="true">
                        <path d="M0 60V28C70 4 150 8 230 26S350 40 400 18V60Z" fill="currentColor" />
                    </svg>
                    <div className="-mt-px bg-navy px-5 pb-7">
                        <div className="flex items-center justify-between">
                            <motion.h1 initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} className="text-2xl font-bold text-white">Bonjour {prenom}{''} <motion.span className="inline-block origin-[70%_70%]" animate={{ rotate: [0, 18, -8, 18, 0] }} transition={{ duration: 2.2, delay: 1.6 }}>👋</motion.span> </motion.h1>
                            <div className="flex items-center gap-4">
                                <Link to="/favorites" aria-label="Favoris">
                                    <motion.span className="flex" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.6 }}>
                                        <Heart size={34} className="fill-red-500 text-red-500" />
                                    </motion.span>
                                </Link>
                                <Link to="/profile" aria-label="Profil" className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/80 bg-brand text-xl font-bold text-white">
                                    {prenom[0]}
                                </Link>
                            </div>
                        </div>
                        <motion.div className="mt-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0}} transition={{ delay: 0.15}} whileTap={{ scale: 0.98 }}>
                            <Link to="/search" className="mt-5 flex items-center justify-between rounded-full bg-white px-6 py-4 text-base font-semibold text-navy cursor-text">
                                Que recherchez-vous ?
                                <Search size={24} />
                            </Link>
                        </motion.div>                        
                    </div>
                </header>

                <section className="px-5 pt-6">
                    <h2 className="mb-5 text-xl font-bold text-navy">Catégories</h2>
                    <motion.div variants={liste} initial="cache" animate="visible" className="grid grid-cols-4 gap-x-2 gap-y-5">
                        {categories.map(({nom, icone}) =>(
                            <motion.div key={nom} variants={element} whileHover={{ y: -4}} whileTap={{ scale: 0.9 }}>
                                <Link key={nom} to={`/search?cat=${encodeURIComponent(nom)}`} className="flex flex-col items-center gap-2 text-xs font-bold text-navy">
                                    <span className={`flex h-16 w-16 items-center judtify-center rounded-2xl bg-slate-200/70`}>
                                        <Icon icon={icone} width={50} height={50} />
                                    </span>
                                    {nom}
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                <section className="mt-8 pb-6">
                <h2 className="px-5 text-2xl font-bold text-navy">Services populaires</h2>
                <motion.div variants={liste} initial="cache" animate="visible" className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4">
                    {lieux.map((l) => (
                        <motion.div key={l.id} variants={carte} whileTap={{ scale: 0.95 }} className="w-[82%] max-w-[340px] shrink-0 snap-start">
                            <Link to={`/place/${l.id}`} className="block overflow-hidden rounded-3xl bg-white shadow-md">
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
                        </motion.div>
                    ))}
                </motion.div>
            </section>

        </div>
  )
}
