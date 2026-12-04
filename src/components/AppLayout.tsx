import { Heart, Home, MessageCircle, Search, User } from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { entree } from "../animations";

const onglets = [
    { to: '/home', label: 'Accueil', Icone: Home },
    { to: '/search', label: 'Recherche', Icone: Search },
    { to: '/favorites', label: 'Favoris', Icone: Heart },
    { to: '/messages', label: 'Messages', Icone: MessageCircle },
    { to: '/profile', label: 'Profil', Icone: User },
]

export default function AppLayout() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-white pb-20">
      <motion.div key={pathname} {...entree}>
        <Outlet />
      </motion.div>
      <nav className="fixed bottom-0 letf-0 right-0 flex justify-around border-t border-slate-100 bg-white py-2">
        {onglets.map(({ to, label, Icone }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex flex-col items-center gap-0.5 text-[11px] ${isActive ? 'font-bold text-brand' : 'text-slate-400'}`}>
                <Icone size={22} />
                {label}
            </NavLink>
        ))}
      </nav>
    </div>
  )
}
