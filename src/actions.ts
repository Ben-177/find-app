import type { NomCategorie } from './categories'

export type Action = 'reserver' | 'rdv' | 'commander' | 'contacter' 

export const libelles : Record<Action, string> = {
    reserver: 'Réserver',
    rdv: 'Prendre rendez-vous',
    commander: 'Commander',
    contacter: 'Contacter'
}

export const actionsParCategorie : Record<NomCategorie, Action[]> = {
    'Hôtels': ['reserver'],
    'Supermarché': ['commander'],
    'Restaurants': ['commander', 'reserver'],
    'Transport': ['contacter'],
    'Tech': ['commander'],
    'Santé': ['rdv'],
    'Immobilier': ['contacter'],
    'Sport': ['commander', 'reserver'],
    'Voyage': ['reserver'],
    'Tourisme': ['reserver'],
    'Véhicule': ['contacter'],
    'Boutiques': ['commander']
}