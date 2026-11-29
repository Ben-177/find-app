
export const categories = [
    { nom: 'Hôtels', icone: 'fxemoji:hotel'},
    { nom: 'Supermarché', icone: 'fluent-emoji-flat:shopping-cart'},
    { nom: 'Boutiques', icone: 'emojione:department-store'},
    { nom: 'Restaurants', icone: 'fluent-emoji-flat:fork-and-knife-with-plate'},
    { nom: 'Transport', icone: 'ic:twotone-commute'},
    { nom: 'Tech', icone: 'flat-color-icons:two-smartphones'},
    { nom: 'Santé', icone: 'fluent-emoji-flat:stethoscope'},
    { nom: 'Immobilier', icone: 'fluent-emoji-flat:office-building'},
    { nom: 'Sport', icone: 'fluent-color:sport-16'},
    { nom: 'Voyage', icone: 'noto:airplane'},
    { nom: 'Tourisme', icone: 'arcticons:kerala-tourism'},
    { nom: 'Véhicule', icone: 'famicons:car-sport-sharp'},
] as const 

export type NomCategorie = (typeof categories)[number]['nom']