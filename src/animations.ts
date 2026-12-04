import type { MotionProps, Variants } from 'framer-motion';

// Entrée d'une page : fondu + légère montée
export const entree : MotionProps = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, ease: 'easeOut' },
}

// Parent : déclenche ses enfants l'un après l'autre
export const liste: Variants = {
    cache: {},
    visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
}

// Enfant : apparait en rebondissant (catégories)

export const element : Variants = {
    cache: { opacity: 0, y:20, scale:0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 20 } },
}

// Enfant : glisse depuis la droite (cartes de carrousel)

export const carte: Variants = {
    cache: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 200, damping: 22 } },
}