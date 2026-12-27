import { protectAll } from './build'

/**
 * Wer spricht: Alter und Verhältnis entscheiden oft, ob man duzt oder siezt. Das steht im Bild und über dem Gespräch.
 * Hier stehen nur Tatsachen, nie die Regel selbst, sonst wäre die Antwort verraten.
 */

/** Begegnungen auf dem Spaziergang nach Kennung. Neue Begegnungen brauchen hier und in scenes/walkers.tsx einen Eintrag. */
export const walkerFacts: Record<string, string> = protectAll({
  'r-1': 'adulte, tu ne la connais pas',
  'r-2': 'adulte, tu ne le connais pas',
  'r-3': 'une enfant d’environ six ans',
  'r-4': 'adulte, tu ne le connais pas',
  'r-5': 'adulte, tu la croises parfois dans l’escalier',
  'r-6': 'environ quatre-vingts ans, il regarde Cerise, ta chienne',
  'r-7': 'adulte, tu ne la connais pas',
  'r-8': 'adulte, tu ne le connais pas',
  'r-9': 'jeune adulte, tu ne la connais pas',
  'r-10': 'il travaille au parc, tu ne le connais pas',
  'r-11': 'vous vous connaissez depuis des années',
  'r-12': 'adulte, tu ne le connais pas',
  'r-13': 'elle te vend du pain',
  'r-14': 'adulte, il habite ton immeuble',
  'r-15': 'adulte, elle regarde Cerise, ta chienne',
  'r-16': 'adulte, il joue pour les passants',
  'r-17': 'adulte, en service',
  'r-18': 'il a environ sept ans et regarde Cerise, ta chienne',
  'r-19': 'vous travaillez ensemble',
  'r-20': 'il apporte le courrier',
  'r-21': 'vous étiez dans la même classe',
  'r-22': 'adulte, tu ne la connais pas',
  'r-23': 'adulte, tu ne le connais pas',
  'r-24': 'adulte, tu ne la connais pas',
  'r-25': 'adulte, il compare son chien avec Cerise, ta chienne',
  'r-26': 'adulte, tu ne la connais pas',
  'r-27': 'adulte, tu ne le connais pas',
  'r-28': 'environ soixante-dix ans, tu ne la connais pas',
  'r-29': 'adulte, tu ne le connais pas',
  'r-30': 'adulte, tu la croises parfois dans l’escalier',
})

/** Rolle der Person in einer Situation, wo der Name allein sie nicht nennt */
export const roles: Record<string, string> = protectAll({
  'h-1': 'le maître du grand chien, tu ne le connais pas',
  'h-2': 'vétérinaire',
  'h-3': 'assistant au cabinet vétérinaire',
  'h-4': 'vétérinaire',
  'h-5': 'elle t’aide à chercher Cerise',
  'h-6': 'ton voisin',
  'h-8': 'responsable de la pension pour chiens',
  'h-9': 'éducateur canin',
  'h-10': 'contrôleur dans le train',
  'h-11': 'employé de l’assurance',
  'h-12': 'ta collègue',
  'a-1': 'vendeur du magasin',
  'a-2': 'maraîchère',
  'a-3': 'employé à l’accueil du supermarché',
  'a-4': 'Marc, conseiller au téléphone',
  'a-7': 'pharmacienne',
  'a-8': 'conseiller au téléphone',
  'a-9': 'vendeur au vide-grenier',
  'a-10': 'un habitant de ton immeuble',
  'en-1': 'le père de Théo, ton élève',
  'en-2': 'le directeur de ton école',
  'en-3': 'ta collègue',
  'en-4': 'ton élève, treize ans',
  've-1': 'une cliente',
  've-2': 'un jeune client',
  've-3': 'ta cheffe',
  've-4': 'ta collègue',
  'in-1': 'ton patient, quatre-vingts ans',
  'in-2': 'ton collègue de nuit',
  'in-3': 'le fils d’une patiente',
  'in-4': 'ta responsable',
  'jo-1': 'le maire',
  'jo-2': 'ta rédactrice en chef',
  'jo-3': 'ton collègue',
  'jo-4': 'médecin',
  'ho-1': 'une cliente de l’hôtel',
  'ho-3': 'un client de l’hôtel',
  'ma-1': 'graphiste dans ton entreprise',
  'ma-3': 'le propriétaire de l’entreprise',
  'ma-4': 'ta collègue, vous vous tutoyez',
  'ju-1': 'elle vient te demander conseil',
  'ju-2': 'l’un des deux voisins en conflit',
  'ju-3': 'défend le menuisier, la partie adverse',
  'ju-4': 'témoin',
})

/** Spricht in einem Schritt jemand anders als die Hauptperson, wechseln Bild und Name mit. Schlüssel: Situation und Nummer des Schritts. */
export const guests: Record<string, { who: string; role: string }> = protectAll({
  'in-2-3': { who: 'Milo', role: 'ton patient de la chambre neuf, six ans' },
  'in-2-4': { who: 'Milo', role: 'ton patient de la chambre neuf, six ans' },
})

/** «Monsieur Brun, chef de réception»: Name und Rolle */
export function nameAndRole(who: string, role?: string): { name: string; role?: string } {
  const comma = who.indexOf(', ')
  return comma < 0 ? { name: who, role } : { name: who.slice(0, comma), role: role ?? who.slice(comma + 2) }
}
