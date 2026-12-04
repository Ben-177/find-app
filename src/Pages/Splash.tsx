import { motion } from 'framer-motion'
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

const mots = ['TROUVEZ', 'COMPAREZ', 'ÉCONOMISEZ']

export default function Splash() {

    const navigate = useNavigate()

    useEffect(() => {
        const timer = setTimeout(() => navigate('/onboarding', { replace: true}), 2700)
        return () => clearTimeout(timer)
    }, [navigate])

  return (
    <div className="flex min-h-screen flex-col items-center bg-navy">
        <div className="flex flex-1 flex-col items-center justify-center">
            <motion.img src="/logo-splash.png" alt="FIND" className="w-52" initial={{opacity:0, scale:0.5, rotate:-12 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 14}} />
            <p className="mt-6 flex items-center whitespace-nowrap text-[11px] font-medium tracking-[0.3em] text-white">
                {mots.map((mot, k) => (
                    <motion.span key={mot} className="flex items-center" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + k * 0.25 }}>
                        {mot}
                        <motion.span className="mx-1.5 h-2 w-2 rounded-full bg-brand" initial={{scale: 0}} animate={{ scale: 1 }} transition={{ delay: 0.8 + k * 0.25, type: 'spring', stiffness: 400 }} />
                    </motion.span>
                ))}
            </p>
        </div>
        <div className="mb-24 h-1.5 w-3/4 overflow-hidden rounded-full bg-white/20">
            <motion.div className="h-full rounded-full bg-slate-200 animate-[load_2.2s_ease-out_forwards]" initial={{ width: 0}} animate={{ width: '100%' }} transition={{ duration: 2.4, ease: 'easeInOut' }} />
        </div>
    </div>
  )
}
