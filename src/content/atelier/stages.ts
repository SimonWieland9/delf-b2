/** Satzanfänge und Richtzeit je Teil des Vortrags, nach dem ersten Wort der Planzeile */
export const talkStages: Record<string, { starters: string[]; seconds: number }> = {
  Accroche: { starters: ['Le document que j’ai choisi parle de …', 'Imaginez un instant : …', 'Tout commence par une histoire toute simple : …'], seconds: 45 },
  Problématique: { starters: ['Cet exemple pose une question plus générale : …', 'On peut donc se demander si …', 'Je montrerai d’abord que …, puis que …'], seconds: 40 },
  'Partie 1': { starters: ['Commençons par …', 'Tout d’abord, il faut reconnaître que …', 'Prenons un exemple : …', 'Cela montre bien que …'], seconds: 100 },
  'Partie 2': { starters: ['Passons maintenant à …', 'Cela dit, …', 'J’en ai moi-même fait l’expérience : …', 'Autrement dit, …'], seconds: 100 },
  'Partie 3': { starters: ['Reste une dernière question : …', 'Que peut-on proposer ?', 'Une solution serait de …'], seconds: 90 },
  Conclusion: { starters: ['Pour conclure, …', 'En somme, je suis convaincue que …', 'Voilà pourquoi, à mon avis, …'], seconds: 45 },
  Ouverture: { starters: ['Reste à savoir si …', 'Et peut-être faudrait-il se demander …', 'Je vous remercie de votre attention.'], seconds: 25 },
}
