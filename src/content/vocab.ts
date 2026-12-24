import type { VocabTheme } from '../lib/types'

/** Zeilenformat: Französisch | Deutsch | Satz, die gesuchte Form steht in {geschweiften Klammern} */
const sources: { id: string; title: string; lines: string }[] = [
  {
    id: 'travail',
    title: 'Arbeit',
    lines: `
le télétravail|die Arbeit von zu Hause|Depuis la pandémie, le {télétravail} s’est généralisé.
embaucher|einstellen|L’entreprise va {embaucher} dix personnes.
licencier|entlassen|Elle a été {licenciée} pour raisons économiques.
la démission|die Kündigung (durch Angestellte)|Il a donné sa {démission} hier.
le chômage|die Arbeitslosigkeit|Le {chômage} touche surtout les jeunes.
un stage|ein Praktikum|Elle fait un {stage} de six mois.
les heures supplémentaires|die Überstunden|Il fait souvent des heures {supplémentaires}.
la rémunération|die Bezahlung|La {rémunération} dépend de l’expérience.
épanouissant|erfüllend|Je cherche un travail {épanouissant}.
l’épuisement professionnel|das Burnout|Le stress peut mener à l’{épuisement} professionnel.
concilier|vereinbaren|Il est difficile de {concilier} travail et famille.
un entretien d’embauche|ein Vorstellungsgespräch|J’ai un {entretien} d’embauche demain.
exigeant|anspruchsvoll|C’est un métier {exigeant}, mais passionnant.
la formation continue|die Weiterbildung|La {formation} continue est financée par l’employeur.
un syndicat|eine Gewerkschaft|Le {syndicat} défend les salariés.
postuler à|sich bewerben auf|Elle veut {postuler} à ce poste.
un préavis|eine Kündigungsfrist|Le {préavis} est de trois mois.
la charge de travail|die Arbeitsbelastung|La {charge} de travail a augmenté.
rentable|rentabel|Cette activité n’est plus {rentable}.
s’investir|sich einsetzen|Elle veut s’{investir} dans ce projet.
`,
  },
  {
    id: 'environnement',
    title: 'Umwelt',
    lines: `
le réchauffement climatique|die Klimaerwärmung|Le {réchauffement} climatique s’accélère.
les déchets|der Abfall|Il faut trier ses {déchets}.
le gaspillage|die Verschwendung|Le {gaspillage} alimentaire coûte cher.
durable|nachhaltig|Nous défendons un tourisme {durable}.
une pénurie|ein Mangel|La région craint une {pénurie} d’eau.
nuire à|schaden|La pollution {nuit} à la santé.
préserver|bewahren|Il faut {préserver} les forêts.
l’empreinte carbone|der CO2-Fussabdruck|L’avion alourdit notre {empreinte} carbone.
les énergies renouvelables|die erneuerbaren Energien|Le pays investit dans les énergies {renouvelables}.
la sécheresse|die Dürre|La {sécheresse} a détruit les récoltes.
une espèce menacée|eine bedrohte Art|Le lynx est une {espèce} menacée.
les emballages|die Verpackungen|Ce magasin vend sans {emballages}.
sensibiliser|sensibilisieren|La campagne vise à {sensibiliser} le public.
jetable|Einweg-|Les gobelets {jetables} sont interdits.
rejeter|ausstossen; ablehnen|Les usines {rejettent} du CO2.
la biodiversité|die Artenvielfalt|Les pesticides menacent la {biodiversité}.
les transports en commun|der öffentliche Verkehr|Je prends les transports en {commun}.
une catastrophe naturelle|eine Naturkatastrophe|L’inondation est une {catastrophe} naturelle.
réduire|verringern|Nous devons {réduire} notre consommation.
écoresponsable|umweltbewusst|Elle adopte un mode de vie {écoresponsable}.
`,
  },
  {
    id: 'medias',
    title: 'Medien und Digitales',
    lines: `
les réseaux sociaux|die sozialen Netzwerke|Les {réseaux} sociaux occupent une grande place.
une fausse nouvelle|eine Falschmeldung|Cette fausse {nouvelle} a circulé partout.
la vie privée|die Privatsphäre|Il faut protéger sa vie {privée}.
les données personnelles|die persönlichen Daten|Ce site collecte nos {données} personnelles.
fiable|zuverlässig|Cette source n’est pas {fiable}.
un abonnement|ein Abonnement|J’ai résilié mon {abonnement}.
l’écran|der Bildschirm|Les enfants passent trop de temps devant l’{écran}.
le harcèlement en ligne|das Cybermobbing|Le {harcèlement} en ligne est puni par la loi.
diffuser|verbreiten; ausstrahlen|La chaîne va {diffuser} le débat.
un sondage|eine Umfrage|Selon un {sondage}, 60 % sont favorables.
la une|die Titelseite|L’affaire fait la {une} des journaux.
une dépendance|eine Sucht, Abhängigkeit|Le téléphone peut créer une {dépendance}.
télécharger|herunterladen|Vous pouvez {télécharger} le document.
l’intelligence artificielle|die künstliche Intelligenz|L’{intelligence} artificielle transforme les métiers.
la publicité|die Werbung|La {publicité} influence nos achats.
influencer|beeinflussen|Les médias peuvent {influencer} l’opinion.
un internaute|ein Internetnutzer|Un {internaute} a signalé l’erreur.
la liberté d’expression|die Meinungsfreiheit|La {liberté} d’expression a des limites.
se déconnecter|offline gehen, abschalten|Le soir, j’essaie de me {déconnecter}.
le grand public|die breite Öffentlichkeit|L’exposition s’adresse au grand {public}.
`,
  },
  {
    id: 'education',
    title: 'Bildung',
    lines: `
l’enseignement supérieur|die Hochschulbildung|L’enseignement {supérieur} attire des étudiants étrangers.
réussir un examen|eine Prüfung bestehen|Elle va {réussir} son examen.
échouer|scheitern, durchfallen|Il a peur d’{échouer} à l’examen.
les frais de scolarité|die Studiengebühren|Les {frais} de scolarité ont doublé.
une bourse|ein Stipendium|Elle a obtenu une {bourse}.
l’égalité des chances|die Chancengleichheit|L’école doit garantir l’{égalité} des chances.
acquérir|erwerben|On peut {acquérir} des compétences à tout âge.
les connaissances|die Kenntnisse|Ce test évalue vos {connaissances}.
le décrochage scolaire|der Schulabbruch|Le {décrochage} scolaire inquiète les parents.
un cursus|ein Studiengang|Son {cursus} dure trois ans.
s’inscrire|sich anmelden|Il faut s’{inscrire} avant vendredi.
obligatoire|obligatorisch|La présence est {obligatoire}.
facultatif|freiwillig|Ce cours est {facultatif}.
approfondir|vertiefen|Je veux {approfondir} le sujet.
une lacune|eine Wissenslücke|J’ai des {lacunes} en grammaire.
encourager|ermutigen|Il faut {encourager} les élèves timides.
un établissement|eine Schule, Einrichtung|Cet {établissement} accueille 500 élèves.
la réussite|der Erfolg|La {réussite} demande du travail.
par cœur|auswendig|Il a appris le poème par {cœur}.
une épreuve|ein Prüfungsteil|L’{épreuve} orale dure vingt minutes.
`,
  },
  {
    id: 'societe',
    title: 'Gesellschaft',
    lines: `
les inégalités|die Ungleichheiten|Les {inégalités} se creusent.
le bénévolat|die Freiwilligenarbeit|Le {bénévolat} crée du lien social.
la solidarité|die Solidarität|Les voisins ont montré leur {solidarité}.
une association|ein Verein|Cette {association} aide les sans-abri.
un citoyen|ein Bürger|Chaque {citoyen} a le droit de vote.
les pouvoirs publics|die Behörden|Les pouvoirs {publics} doivent réagir.
le logement|die Wohnung, das Wohnen|Trouver un {logement} est difficile.
la mixité sociale|die soziale Durchmischung|Le quartier favorise la {mixité} sociale.
le vieillissement|die Alterung|Le {vieillissement} de la population pose un défi.
précaire|unsicher, prekär|Beaucoup de jeunes ont un emploi {précaire}.
un enjeu|eine Herausforderung, worum es geht|C’est un {enjeu} majeur pour la ville.
lutter contre|bekämpfen|Il faut {lutter} contre la pauvreté.
s’intégrer|sich integrieren|Elle a réussi à s’{intégrer} rapidement.
une loi|ein Gesetz|La {loi} entre en vigueur en mai.
le bien-être|das Wohlbefinden|Le sport contribue au {bien-être}.
vivre ensemble|zusammenleben|Le respect permet de vivre {ensemble}.
une amende|eine Geldbusse|Il a reçu une {amende} de cent euros.
un mode de vie|eine Lebensweise|Notre {mode} de vie a changé.
la moyenne d’âge|das Durchschnittsalter|La {moyenne} d’âge est de quarante ans.
défavorisé|benachteiligt|L’aide va aux quartiers {défavorisés}.
`,
  },
  {
    id: 'sante',
    title: 'Gesundheit und Alltag',
    lines: `
une alimentation équilibrée|eine ausgewogene Ernährung|Une {alimentation} équilibrée est essentielle.
le sommeil|der Schlaf|Le manque de {sommeil} nuit à la concentration.
guérir|heilen, gesund werden|Il va {guérir} en quelques jours.
un traitement|eine Behandlung|Le {traitement} dure un mois.
prévenir|vorbeugen; benachrichtigen|Mieux vaut {prévenir} que guérir.
une maladie chronique|eine chronische Krankheit|Il souffre d’une {maladie} chronique.
se soigner|sich behandeln lassen|Elle préfère se {soigner} naturellement.
une ordonnance|ein Rezept|Ce médicament exige une {ordonnance}.
néfaste|schädlich|Le tabac a des effets {néfastes}.
bénéfique|wohltuend, nützlich|La marche est {bénéfique} pour le cœur.
la sédentarité|der Bewegungsmangel|La {sédentarité} augmente les risques.
le rythme de vie|der Lebensrhythmus|Mon {rythme} de vie est trop rapide.
se détendre|sich entspannen|Je lis pour me {détendre}.
un trouble|eine Störung|Il a des {troubles} du sommeil.
éviter|vermeiden|Il faut {éviter} le sucre.
un aliment|ein Lebensmittel|Cet {aliment} est riche en fibres.
la santé mentale|die psychische Gesundheit|La santé {mentale} reste un tabou.
l’assurance maladie|die Krankenversicherung|L’{assurance} maladie rembourse les frais.
quotidien|täglich|L’exercice {quotidien} est conseillé.
renoncer à|verzichten auf|Il a dû {renoncer} à la viande.
`,
  },
  {
    id: 'ville',
    title: 'Stadt, Verkehr und Konsum',
    lines: `
la circulation|der Verkehr|La {circulation} est dense le matin.
un embouteillage|ein Stau|Je suis coincé dans un {embouteillage}.
une zone piétonne|eine Fussgängerzone|Le centre est devenu une zone {piétonne}.
une piste cyclable|ein Radweg|La mairie crée une piste {cyclable}.
le loyer|die Miete|Le {loyer} a encore augmenté.
un riverain|ein Anwohner|Les {riverains} se plaignent du bruit.
la mairie|das Rathaus, die Stadtverwaltung|La {mairie} a approuvé le projet.
aménager|gestalten, ausbauen|La ville veut {aménager} un parc.
les espaces verts|die Grünflächen|Les habitants demandent des espaces {verts}.
les nuisances sonores|die Lärmbelästigung|Les nuisances {sonores} gâchent nos nuits.
un commerçant|ein Ladenbesitzer|Les {commerçants} craignent une baisse des ventes.
d’occasion|gebraucht|J’achète des vêtements d’{occasion}.
le pouvoir d’achat|die Kaufkraft|Le pouvoir d’{achat} diminue.
faire des économies|sparen|Nous devons faire des {économies}.
la consommation|der Konsum|La {consommation} de viande recule.
la grande distribution|die grossen Supermarktketten|La grande {distribution} fixe les prix.
stationner|parken|Il est interdit de {stationner} ici.
se rendre à|sich begeben nach|Je me {rends} au bureau à vélo.
la banlieue|die Vorstadt|Elle habite en {banlieue}.
bon marché|billig|Ce restaurant est bon {marché}.
`,
  },
  {
    id: 'argumenter',
    title: 'Argumentieren',
    lines: `
à mon avis|meiner Meinung nach|À mon {avis}, cette mesure est injuste.
d’une part … d’autre part|einerseits … andererseits|D’une part c’est cher, d’autre {part} c’est inutile.
en revanche|hingegen|Il est lent ; en {revanche}, il est précis.
souligner|betonen|Je tiens à {souligner} ce point.
remettre en question|infrage stellen|Il faut remettre en {question} ce modèle.
un inconvénient|ein Nachteil|Le principal {inconvénient} est le prix.
un atout|ein Vorteil, Trumpf|Sa patience est un véritable {atout}.
en premier lieu|an erster Stelle|En premier {lieu}, parlons des coûts.
par ailleurs|ausserdem|Par {ailleurs}, le projet crée des emplois.
prendre en compte|berücksichtigen|Il faut prendre en {compte} l’avis des habitants.
il s’agit de|es handelt sich um|Il s’{agit} d’un problème complexe.
être en faveur de|für etwas sein|Je suis en {faveur} de cette réforme.
s’opposer à|sich widersetzen|Les habitants vont s’{opposer} au projet.
une solution envisageable|eine denkbare Lösung|C’est une solution {envisageable}.
convaincre|überzeugen|Vos arguments ne vont pas me {convaincre}.
en définitive|letzten Endes|En {définitive}, tout dépend du budget.
quant à|was … betrifft|{Quant} à moi, je préfère attendre.
entraîner|zur Folge haben|Cette décision peut {entraîner} des conflits.
je vous prie d’agréer|mit freundlichen Grüssen (Briefschluss)|Je vous prie d’{agréer} mes salutations distinguées.
force est de constater que|man muss feststellen, dass|{Force} est de constater que rien n’a changé.
`,
  },
]

export const vocabThemes: VocabTheme[] = sources.map(({ id, title, lines }) => ({
  id,
  title,
  items: lines
    .trim()
    .split('\n')
    .map((line, index) => {
      const [fr, de, marked] = line.split('|')
      const gap = marked.match(/\{(.+?)\}/)?.[1] ?? ''
      return { id: `${id}-${index}`, theme: id, fr, de, gap, sentence: marked.replace(/\{.+?\}/, '___') }
    }),
}))

export const allVocab = vocabThemes.flatMap((theme) => theme.items)

/**
 * Wörter für den Einstufungstest nach Niveau. Die erfundenen Wörter zeigen,
 * ob jemand zu oft «kenne ich» sagt.
 */
export const wordCheck = {
  A2: ['fenêtre', 'acheter', 'souvent', 'malade', 'voisin', 'quartier', 'gagner', 'ensemble'],
  B1: ['améliorer', 'empêcher', 'la plupart', 'inquiet', 'emprunter', 'soudain', 'le bruit', 'convenir'],
  B2: ['néanmoins', 'atteindre', 'un enjeu', 'rentable', 'soulager', 'davantage', 'entraver', 'une pénurie'],
  C1: ['désormais', 'pallier', 'une gageure', 'étayer', 'fustiger', 'un écueil', 'prôner', 'éphémère'],
  fake: ['brocheler', 'un fendoir-clé', 'glivement', 'la péristance', 'empluver', 'un acturage'],
}
