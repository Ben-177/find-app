import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from 'lucide-react'

const champ = 'w-full rounded-xl bg-white px-5 py-4 text-base font-semibold placeholder:text-slate-500 shadow-sm'


function MotDePasse({ placeholder, valeur, onChange } : { placeholder: string; valeur: string; onChange: (v:string) => void }) {
    const [visible, setVisible] = useState(false)

    return(
        <div className="relative mb-4">
            <input type={visible ? 'text' : 'password'} className={`${champ} pr-14`} placeholder={placeholder} aria-label={placeholder} value={valeur} onChange={(e) => onChange(e.target.value)} />
            <button type="button" aria-label="Afficher ou masquer le mot de passe " onClick={() => setVisible(!visible)} className="absolute right-4 top-1/2 -translate-y-1/2 text-navy" >
                {visible ? <Eye size={24} /> : <EyeOff size={24} />}
            </button>
        </div>
    )
}

export default function Register() {
    const [form, setForm] = useState({nom: '', prenom : '', tel: '', email: '', mdp: '', mdp2: '' })
    const [cgu, setCgu] = useState(false)
    const [erreur, setErreur] = useState('')
    const navigate = useNavigate()

    const maj = (cle: keyof typeof form) => (valeur: string) => setForm({...form, [cle]: valeur })

    const envoyer = (e: FormEvent) => {
        e.preventDefault()
        if (!form.nom || !form.prenom || !form.email.includes('@')) {
            setErreur("Renseignez votre nom, votre prénom et un e-mail valide. ")
            return
        } 
        if (form.mdp.length < 6 || form.mdp !== form.mdp2) {
            setErreur("Les mots de passe doivent-être identique (6 caractères minimum).")
            return
        }
        if (!cgu) {
            setErreur("Acceptez les conditions d'utilisation pour continuer. ")
            return
        }
        setErreur('')
        navigate('/home')
    }

    return(
     <div className="min-h-screen bg-canvas px-6 pb-10 pt-16">
        <h1 className="mb-10 text-center text-3xl font-bold text-navy">Créer un compte</h1>
        <form onSubmit={envoyer} noValidate>
            <input className={`${champ} mb-4`} placeholder="Nom" aria-label="Nom" value={form.nom} onChange={(e) => maj('nom')(e.target.value)} />
            <input className={`${champ} mb-4`} placeholder="Prénom" aria-label="Prénom" value={form.prenom} onChange={(e) => maj('prenom')(e.target.value)} />
            <input className={`${champ} mb-4`} type="tel" placeholder="Téléphone" aria-label="Téléphone" value={form.tel} onChange={(e) => maj('tel')(e.target.value)} />
            <input className={`${champ} mb-4`} type="email" placeholder="Email" aria-label="Email" value={form.email} onChange={(e) => maj('email')(e.target.value)} />
            <MotDePasse placeholder="Mot de passe" valeur={form.mdp} onChange={maj('mdp')} />
            <MotDePasse placeholder="Confirmer le mot de passe" valeur={form.mdp2} onChange={maj('mdp2')} />
            <label className="mb-6 mt-2 flex items-center gap-3 text-sm font-semibold text-slate-500">
                <input type="checkbox" className="h-5 w-5 accent-[#061D49]" checked={cgu} onChange={(e) => setCgu(e.target.checked)} />
                J'accepte les CGU et la politique de confidentialité
            </label>
            {erreur && <p role="alerte" className="mb-4 text-sm font-semibold text-red-600">{erreur}</p>}
            <button type="submit" className="w-full rounded-xl bg-navy-btn py-4 text-lg font-bold text-white">Créer mon compte</button>
        </form>
        <p className="mt-8 text-center font-semibold text-navy">
            Déjà un compte ? <Link to="/login" className="font-bold text-link">Se connecter</Link>
        </p>
     </div>   
    )
}