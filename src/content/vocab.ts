import type { VocabTheme } from '../lib/types'
import { examVocab } from './vocab-exam'
import { moreVocab } from './vocab-more'

/** Zeilenformat: Französisch | Deutsch | Satz, die gesuchte Form steht in {geschweiften Klammern} */
const sources: { id: string; title: string; lines: string }[] = [
  {
    id: 'travail',
    title: 'Arbeit',
    lines: `
le télétravail|die Arbeit von zu Hause|Depuis la pandémie, le {télétravail} s’est généralisé.
embaucher|einstellen (Synonym: engager, recruter)|L’entreprise va {embaucher} dix personnes.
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
préserver|bewahren (Synonym: protéger)|Il faut {préserver} les forêts.
l’empreinte carbone|der CO2-Fussabdruck|L’avion alourdit notre {empreinte} carbone.
les énergies renouvelables|die erneuerbaren Energien|Le pays investit dans les énergies {renouvelables}.
la sécheresse|die Dürre|La {sécheresse} a détruit les récoltes.
une espèce menacée|eine bedrohte Art|Le lynx est une {espèce} menacée.
les emballages|die Verpackungen|Ce magasin vend sans {emballages}.
sensibiliser|sensibilisieren|La campagne vise à {sensibiliser} le public.
jetable|Einweg-|Les gobelets {jetables} sont interdits.
rejeter|ausstossen (Synonym: émettre); ablehnen|Les usines {rejettent} du CO2.
la biodiversité|die Artenvielfalt|Les pesticides menacent la {biodiversité}.
les transports en commun|der öffentliche Verkehr|Je prends les transports en {commun}.
une catastrophe naturelle|eine Naturkatastrophe|L’inondation est une {catastrophe} naturelle.
réduire|verringern (Synonym: diminuer)|Nous devons {réduire} notre consommation.
écoresponsable|umweltbewusst (Synonym: écologique)|Elle adopte un mode de vie {écoresponsable}.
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
un sondage|eine Umfrage|Selon un {sondage}, 60 % sont favorables.
la une|die Titelseite|L’affaire fait la {une} des journaux.
une dépendance|eine Sucht, Abhängigkeit (Synonym: addiction)|Le téléphone peut créer une {dépendance}.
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
facultatif|freiwillig (Synonym: optionnel)|Ce cours est {facultatif}.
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
le logement|der Wohnraum, die Wohnung (allgemein)|Trouver un {logement} est difficile.
la mixité sociale|die soziale Durchmischung|Le quartier favorise la {mixité} sociale.
le vieillissement|die Alterung|Le {vieillissement} de la population pose un défi.
précaire|unsicher, prekär|Beaucoup de jeunes ont un emploi {précaire}.
un enjeu|etwas, das auf dem Spiel steht; eine wichtige Frage|C’est un {enjeu} majeur pour la ville.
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
se soigner|sich (selbst) behandeln, sich auskurieren|Elle préfère se {soigner} naturellement.
une ordonnance|ein Rezept|Ce médicament exige une {ordonnance}.
néfaste|schädlich (Synonym: nocif)|Le tabac a des effets {néfastes}.
bénéfique|wohltuend, nützlich|La marche est {bénéfique} pour le cœur.
la sédentarité|der Bewegungsmangel|La {sédentarité} augmente les risques.
le rythme de vie|der Lebensrhythmus|Mon {rythme} de vie est trop rapide.
se détendre|sich entspannen (Synonym: se relaxer)|Je lis pour me {détendre}.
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
un embouteillage|ein Stau (Synonym: bouchon)|Je suis coincé dans un {embouteillage}.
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
en revanche|hingegen|Il est lent ; en {revanche}, il est précis.
souligner|betonen|Je tiens à {souligner} ce point.
remettre en question|infrage stellen (Synonym: remettre en cause)|Il faut remettre en {question} ce modèle.
un inconvénient|ein Nachteil (Synonym: désavantage)|Le principal {inconvénient} est le prix.
un atout|ein Trumpf, ein Pluspunkt|Sa patience est un véritable {atout}.
en premier lieu|an erster Stelle|En premier {lieu}, parlons des coûts.
par ailleurs|ausserdem|Par {ailleurs}, le projet crée des emplois.
prendre en compte|berücksichtigen (Synonym: prendre en considération)|Il faut prendre en {compte} l’avis des habitants.
il s’agit de|es handelt sich um|Il s’{agit} d’un problème complexe.
être en faveur de|für etwas sein|Je suis en {faveur} de cette réforme.
s’opposer à|sich widersetzen|Les habitants vont s’{opposer} au projet.
une solution envisageable|eine denkbare Lösung|C’est une solution {envisageable}.
convaincre|überzeugen|Vos arguments ne vont pas me {convaincre}.
en définitive|letzten Endes|En {définitive}, tout dépend du budget.
quant à|was … betrifft|{Quant} à moi, je préfère attendre.
entraîner|zur Folge haben (Synonym: provoquer, causer)|Cette décision peut {entraîner} des conflits.
je vous prie d’agréer|mit freundlichen Grüssen (Briefschluss)|Je vous prie d’{agréer} mes salutations distinguées.
force est de constater que|man muss feststellen, dass|{Force} est de constater que rien n’a changé.
`,
  },
  {
    id: 'logement',
    title: 'Wohnen',
    lines: `
un locataire|ein Mieter|Le {locataire} paie son loyer au début du mois.
un propriétaire|ein Eigentümer, Vermieter|Le {propriétaire} refuse de refaire la salle de bains.
déménager|umziehen, die Wohnung wechseln|Nous allons {déménager} dans un appartement plus grand.
emménager|einziehen|Ils viennent d’{emménager} au troisième étage.
un bail|ein Mietvertrag (Synonym: contrat de location)|Avant de signer le {bail}, lis bien chaque page.
les charges|die Nebenkosten|Les {charges} comprennent l’eau et le chauffage.
une caution|eine Mietkaution|Il faut verser une {caution} de deux mois de loyer.
une colocation|eine Wohngemeinschaft|Elle vit en {colocation} avec trois étudiantes.
un immeuble|ein Mehrfamilienhaus|Notre {immeuble} compte douze appartements.
meublé|möbliert|Je cherche un studio {meublé} pour six mois.
un quartier animé|ein belebtes Quartier|Le soir, c’est un quartier très {animé}.
isoler|dämmen, isolieren|Il faudrait {isoler} le toit pour garder la chaleur.
le chauffage|die Heizung|Le {chauffage} est en panne et il fait douze degrés.
une fuite d’eau|ein Wasserleck|Une {fuite} d’eau a abîmé le plafond.
un bricoleur|ein Heimwerker|Mon voisin est un bon {bricoleur} : il répare tout.
spacieux|geräumig|Le salon est {spacieux} et très clair.
à l’étroit|beengt|Avec trois enfants, ils vivent à l’{étroit}.
un agent immobilier|ein Immobilienmakler|L’agent {immobilier} nous a fait visiter la maison.
une résidence secondaire|eine Zweitwohnung|Leur {résidence} secondaire reste vide dix mois par an.
rénover|renovieren|Ils ont mis un an à {rénover} cette vieille ferme.
`,
  },
  {
    id: 'science',
    title: 'Wissenschaft und Technik',
    lines: `
un chercheur|ein Forscher|Ce {chercheur} étudie le sommeil des baleines.
la recherche|die Forschung|La {recherche} médicale a besoin d’argent public.
une découverte|eine Entdeckung|Cette {découverte} a changé la médecine.
un essai clinique|eine klinische Studie|Le médicament fait l’objet d’un essai {clinique}.
une preuve|ein Beweis|Il n’existe aucune {preuve} scientifique de cet effet.
mettre au point|entwickeln, zur Reife bringen|Les ingénieurs ont mis au {point} une batterie plus légère.
un logiciel|eine Software|Ce {logiciel} corrige les fautes en temps réel.
un outil|ein Werkzeug|Le microscope reste un {outil} indispensable.
une avancée|ein Fortschritt, ein Schritt vorwärts|Cette opération représente une {avancée} majeure.
une expérience|ein Experiment|Les élèves réalisent une {expérience} de chimie.
un échantillon|eine Probe, Stichprobe|On a analysé un {échantillon} d’eau du lac.
une hypothèse|eine Hypothese|Les résultats confirment notre {hypothèse}.
un brevet|ein Patent|Elle a déposé un {brevet} pour son invention.
un appareil|ein Gerät|Débranche l’{appareil} avant de le nettoyer.
une panne|ein Ausfall, eine Panne|Une {panne} d’électricité a plongé le village dans le noir.
numérique|digital|La transition {numérique} touche tous les métiers.
performant|leistungsfähig|Cet ordinateur est cher, mais très {performant}.
un utilisateur|ein Benutzer|L’{utilisateur} peut modifier ses réglages.
une fusée|eine Rakete|La {fusée} a décollé à l’aube.
remplacer|ersetzen|Les robots ne vont pas {remplacer} les infirmières.
`,
  },
  {
    id: 'culture',
    title: 'Kultur und Freizeit',
    lines: `
une exposition|eine Ausstellung|L’{exposition} réunit soixante photographies.
un chef-d’œuvre|ein Meisterwerk|Ce tableau est considéré comme un {chef-d’œuvre}.
une œuvre|ein (Kunst-)Werk|L’artiste a mis trois ans à terminer cette {œuvre}.
le patrimoine|das Kulturerbe|Ce vieux pont fait partie du {patrimoine} de la région.
un spectacle|eine Aufführung, eine Show|Le {spectacle} commence à vingt heures.
un roman policier|ein Krimi|Chaque été, je lis un roman {policier} sur la plage.
un scénario|ein Drehbuch|Deux sœurs ont écrit le {scénario} du film.
un réalisateur|ein Filmregisseur (Synonym: cinéaste)|Le {réalisateur} tourne son prochain film en Belgique.
la mise en scène|die Inszenierung|La mise en {scène} de cette pièce est audacieuse.
les loisirs|die Freizeitbeschäftigungen|Avec son nouveau travail, elle a peu de temps pour ses {loisirs}.
se distraire|sich ablenken, sich vergnügen (Synonym: se divertir)|Le dimanche, il joue aux échecs pour se {distraire}.
la lecture|das Lesen|La {lecture} avant de dormir calme les enfants.
un amateur|ein Liebhaber (einer Sache)|Mon oncle est un grand {amateur} de jazz.
une séance|eine Kinovorstellung; eine Sitzung|On va à la {séance} de dix-huit heures ?
sous-titré|mit Untertiteln|Je préfère les films en version originale {sous-titrée}.
captivant|fesselnd (Synonym: passionnant)|Ce documentaire est si {captivant} que j’ai oublié l’heure.
une récompense|eine Auszeichnung, Belohnung|Ce court métrage a reçu une {récompense} au festival.
une randonnée|eine Wanderung|Nous avons fait une {randonnée} de trois heures dans le Jura.
un divertissement|eine Unterhaltung, ein Zeitvertreib|Pour lui, le cinéma est un simple {divertissement}.
applaudir|applaudieren|Le public s’est levé pour {applaudir} les comédiens.
`,
  },
  {
    id: 'voyage',
    title: 'Reisen',
    lines: `
un séjour|ein Aufenthalt|Nous avons passé un {séjour} inoubliable en Gaspésie.
une correspondance|ein Anschluss (Zug, Flug)|À cause du retard, j’ai raté ma {correspondance} à Lyon.
un vol direct|ein Direktflug|Y a-t-il un {vol} direct pour Dakar ?
le décalage horaire|die Zeitverschiebung|Je dors mal à cause du {décalage} horaire.
le dépaysement|der Tapetenwechsel|Pas besoin d’aller loin pour trouver le {dépaysement}.
hors saison|ausserhalb der Saison|{Hors} saison, les hôtels coûtent deux fois moins cher.
un itinéraire|eine Route|Elle a préparé un {itinéraire} qui évite les autoroutes.
faire escale|einen Zwischenhalt machen|L’avion fait {escale} à Casablanca.
l’hébergement|die Unterkunft|Le prix comprend le transport et l’{hébergement}.
une auberge de jeunesse|eine Jugendherberge|On a dormi dans une {auberge} de jeunesse au bord du lac.
à l’étranger|im Ausland|Il n’a jamais vécu à l’{étranger}.
un billet aller-retour|ein Retourbillett|Je voudrais un billet aller-{retour} pour Bruxelles.
annuler|stornieren, absagen|Vous pouvez {annuler} votre réservation jusqu’à la veille.
s’égarer|sich verirren|Sans carte, on risque de s’{égarer} dans la vieille ville.
une destination|ein Reiseziel|Le Portugal reste une {destination} très appréciée.
les bagages|das Gepäck|Nos {bagages} sont arrivés deux jours après nous.
la douane|der Zoll|On a fouillé notre voiture à la {douane}.
le tourisme de masse|der Massentourismus|Le tourisme de {masse} fait fuir les habitants.
découvrir|entdecken, kennenlernen|J’aimerais {découvrir} la cuisine réunionnaise.
en plein air|im Freien|Le petit déjeuner est servi en plein {air}.
`,
  },
  {
    id: 'argent',
    title: 'Geld und Wirtschaft',
    lines: `
un prêt|ein Darlehen (Synonym: crédit)|La banque lui a accordé un {prêt} sur vingt ans.
s’endetter|sich verschulden|Il a dû s’{endetter} pour acheter sa maison.
une dette|eine Schuld (Geld)|Elle a enfin remboursé sa dernière {dette}.
rembourser|zurückzahlen|Tu peux me {rembourser} la semaine prochaine.
épargner|sparen, Geld zurücklegen (Synonym: économiser)|Chaque mois, elle arrive à {épargner} deux cents francs.
les impôts|die Steuern|Il remplit sa déclaration d’{impôts} au dernier moment.
une hausse|ein Anstieg|La {hausse} des prix de l’énergie inquiète les ménages.
une baisse|ein Rückgang (Synonym: diminution)|La {baisse} des ventes inquiète la direction.
dépenser|ausgeben|J’essaie de ne pas {dépenser} plus que je ne gagne.
le chiffre d’affaires|der Umsatz|Le chiffre d’{affaires} de la librairie a progressé.
un bénéfice|ein Gewinn (Synonym: profit)|L’entreprise a réalisé un {bénéfice} pour la première fois.
la croissance|das Wachstum|La {croissance} économique ralentit.
la concurrence|die Konkurrenz|Les petits magasins souffrent de la {concurrence} en ligne.
un investissement|eine Investition|L’achat de ces machines est un {investissement} à long terme.
une facture|eine Rechnung|N’oublie pas de régler la {facture} d’électricité.
faire faillite|Konkurs gehen|Faute de clients, le restaurant a fait {faillite}.
un budget serré|ein knappes Budget|Avec un budget {serré}, on apprend vite à cuisiner.
gratuit|kostenlos|L’entrée est {gratuite} pour les moins de douze ans.
une subvention|eine Subvention|Sans {subvention} de la ville, le théâtre devra fermer.
coûteux|kostspielig (Synonym: cher)|Les travaux sont plus {coûteux} que prévu.
`,
  },
  {
    id: 'politique',
    title: 'Politik und Recht',
    lines: `
une élection|eine Wahl (politisch)|L’{élection} du maire aura lieu en mars.
voter|abstimmen, wählen|À dix-huit ans, on peut enfin {voter}.
un député|ein Abgeordneter|Le {député} a posé une question au gouvernement.
un parti|eine Partei|Elle a quitté son {parti} après vingt ans.
une manifestation|eine Demonstration|La {manifestation} a réuni des milliers de personnes dans la rue.
la campagne électorale|der Wahlkampf|La {campagne} électorale commence en janvier.
une mesure|eine Massnahme|Le gouvernement a annoncé une {mesure} impopulaire.
mettre en œuvre|umsetzen (Synonym: mettre en application)|La commune doit mettre en {œuvre} la réforme avant l’été.
entrer en vigueur|in Kraft treten|Le nouveau règlement entre en {vigueur} le 1er mai.
un tribunal|ein Gericht (Justiz)|Le {tribunal} a donné raison aux locataires.
un avocat|ein Anwalt|Son {avocat} lui conseille de se taire.
porter plainte|Anzeige erstatten|Elle a décidé de porter {plainte} pour vol.
un témoin|ein Zeuge|Un {témoin} affirme avoir vu la voiture.
les droits de l’homme|die Menschenrechte|Cette organisation défend les {droits} de l’homme.
l’État|der Staat|L’{État} finance une partie des travaux.
interdire|verbieten|La commune veut {interdire} les feux d’artifice.
autoriser|erlauben, bewilligen|Le maire refuse d’{autoriser} le concert.
coupable|schuldig|Le tribunal l’a déclaré {coupable}.
dénoncer|anprangern|L’association veut {dénoncer} ces abus.
un compromis|ein Kompromiss|Après des heures de débat, ils ont trouvé un {compromis}.
`,
  },
  {
    id: 'emotions',
    title: 'Gefühle und Charakter',
    lines: `
la fierté|der Stolz|Elle parle de son fils avec {fierté}.
avoir honte de|sich schämen für|Il ne faut pas avoir {honte} de ses erreurs.
déçu|enttäuscht|Il est {déçu} de ne pas avoir été choisi.
soulagé|erleichtert|Elle est {soulagée} : les examens sont terminés.
se mettre en colère|wütend werden|Mon père s’est mis en {colère} pour un rien.
jaloux|eifersüchtig|Le grand frère est {jaloux} du bébé.
têtu|stur|Il est {têtu} comme une mule.
bavard|gesprächig, schwatzhaft|Mon coiffeur est si {bavard} que je connais toutes les nouvelles du quartier.
maladroit|ungeschickt|Qu’il est {maladroit} ! Il a encore cassé un verre.
généreux|grosszügig|Notre oncle est {généreux} : il nous a prêté sa maison.
méfiant|misstrauisch|Depuis cette arnaque, elle est devenue {méfiante}.
bouleversé|erschüttert, tief bewegt|Il est sorti {bouleversé} de ce film.
s’inquiéter|sich Sorgen machen|Ne t’{inquiète} pas, tout ira bien.
s’ennuyer|sich langweilen|Les enfants commencent à s’{ennuyer} pendant les discours.
avoir le trac|Lampenfieber haben|Avant chaque concert, elle a le {trac}.
la confiance|das Vertrauen|Il faut du temps pour gagner la {confiance} des autres.
éprouver|empfinden (Synonym: ressentir)|On peut {éprouver} de la joie et de la peur en même temps.
supporter|ertragen|Je ne peux plus {supporter} ce bruit.
étonnant|erstaunlich (Synonym: surprenant)|Il est {étonnant} qu’elle n’ait rien dit.
le chagrin|der Kummer|Elle a mis des mois à oublier son {chagrin} d’amour.
`,
  },
  {
    id: 'famille',
    title: 'Familie und Zusammenleben',
    lines: `
un couple|ein Paar|Ce {couple} vient de fêter ses cinquante ans de mariage.
les beaux-parents|die Schwiegereltern|Mon mari et moi passons Noël chez mes {beaux-parents}.
une famille recomposée|eine Patchworkfamilie|Dans une famille {recomposée}, chacun doit trouver sa place.
élever|aufziehen, grossziehen|Elle a dû {élever} seule ses trois enfants.
l’éducation|die Erziehung|Ils ne sont pas d’accord sur l’{éducation} de leur fils.
un proche|ein Angehöriger|Il est difficile de perdre un {proche}.
s’entendre avec|sich verstehen mit|Elle a du mal à s’{entendre} avec sa belle-mère.
se disputer|sich streiten|Ils ont tendance à se {disputer} pour des détails.
se réconcilier|sich versöhnen|Après des années de silence, les deux frères ont fini par se {réconcilier}.
la garde alternée|die alternierende Obhut|Depuis le divorce, les parents pratiquent la {garde} alternée.
les tâches ménagères|die Hausarbeiten|Chez eux, tout le monde participe aux {tâches} ménagères.
un congé parental|ein Elternurlaub|Il a pris un {congé} parental de trois mois.
célibataire|ledig, Single|À quarante ans, elle est {célibataire} et très heureuse.
s’occuper de|sich kümmern um|Qui va s’{occuper} du chien pendant les vacances ?
une crèche|eine Kinderkrippe|Ils cherchent une place en {crèche} pour leur fille.
fixer des limites|Grenzen setzen|Les parents doivent parfois fixer des {limites}.
les retrouvailles|das Wiedersehen|Les {retrouvailles} à la gare ont été émouvantes.
le fossé entre les générations|die Kluft zwischen den Generationen|Internet a creusé le {fossé} entre les générations.
rendre service|einen Gefallen tun|Notre voisine est toujours prête à rendre {service}.
l’aîné|der Älteste (von Geschwistern)|Il est l’{aîné} de quatre enfants.
`,
  },
  {
    id: 'verbes',
    title: 'Starke Verben statt faire, dire, mettre',
    lines: `
effectuer|durchführen (statt faire; Synonym: réaliser)|Les techniciens vont {effectuer} un contrôle.
commettre|begehen (statt faire une erreur)|Tout le monde peut {commettre} une erreur.
exercer|ausüben (statt faire un métier)|Elle a cessé d’{exercer} son métier d’infirmière.
pratiquer|betreiben (statt faire du sport)|Il est conseillé de {pratiquer} une activité physique.
rédiger|verfassen (statt faire une lettre)|Je dois {rédiger} une lettre de motivation.
établir|erstellen (statt faire une liste; Synonym: dresser)|Commençons par {établir} une liste des priorités.
accomplir|vollbringen (statt faire)|Les bénévoles ont {accompli} un travail remarquable.
parcourir|zurücklegen (statt faire des kilomètres)|Ils ont dû {parcourir} vingt kilomètres à pied.
affirmer|behaupten, versichern (statt dire)|On ne peut pas {affirmer} cela sans vérifier.
avouer|gestehen (statt dire)|Il a fini par {avouer} son erreur.
révéler|enthüllen (statt dire; Synonym: dévoiler)|Elle a promis de ne pas {révéler} le secret.
prétendre|fälschlich behaupten (statt dire)|Comment peut-il {prétendre} qu’il n’était pas au courant ?
exprimer|ausdrücken (statt dire)|J’ai du mal à {exprimer} mes sentiments.
signaler|melden (statt dire)|Merci de {signaler} tout problème à l’accueil.
préciser|genauer angeben (statt dire)|Pourriez-vous {préciser} l’heure de votre arrivée ?
enfiler|überziehen (statt mettre un vêtement)|Attends, je dois {enfiler} un pull.
installer|aufstellen, einrichten (statt mettre)|On va {installer} la table dans le jardin.
consacrer|widmen (statt mettre du temps)|Elle veut {consacrer} plus de temps à la musique.
susciter|hervorrufen (statt faire; Synonym: provoquer)|Ce projet risque de {susciter} de vives réactions.
accorder|gewähren (statt donner)|Le directeur a refusé de m’{accorder} un jour de congé.
`,
  },
  {
    id: 'idiomes',
    title: 'Redewendungen',
    lines: `
donner un coup de main|helfen, mit anpacken|Tu peux me donner un coup de {main} pour le déménagement ?
avoir d’autres chats à fouetter|Wichtigeres zu tun haben|Laisse-moi tranquille, j’ai d’autres {chats} à fouetter.
tomber dans les pommes|ohnmächtig werden|Il faisait si chaud qu’elle est tombée dans les {pommes}.
poser un lapin à quelqu’un|jemanden versetzen|Je l’ai attendu une heure : il m’a posé un {lapin}.
coûter les yeux de la tête|ein Vermögen kosten|Ce canapé m’a coûté les {yeux} de la tête.
avoir le cafard|niedergeschlagen sein|En novembre, quand il pleut, j’ai souvent le {cafard}.
couper les cheveux en quatre|Haarspalterei betreiben|Arrête de couper les {cheveux} en quatre et décide-toi.
mettre les pieds dans le plat|ins Fettnäpfchen treten|En parlant de son ex, j’ai mis les {pieds} dans le plat.
ça vaut le coup|es lohnt sich|L’entrée est chère, mais ça vaut le {coup}.
en avoir marre|es satthaben (umgangssprachlich für «en avoir assez»)|J’en ai {marre} d’attendre ce bus.
avoir un faible pour|eine Schwäche haben für|J’ai un {faible} pour le chocolat noir.
tourner autour du pot|um den heissen Brei herumreden|Arrête de tourner autour du {pot} : que veux-tu ?
passer une nuit blanche|eine schlaflose Nacht verbringen|J’ai passé une nuit {blanche} à finir mon rapport.
être dans la lune|mit den Gedanken woanders sein|Excuse-moi, j’étais dans la {lune} : tu disais ?
ne pas être sorti de l’auberge|noch lange nicht über den Berg sein|Avec tous ces papiers à remplir, on n’est pas sortis de l’{auberge}.
le coup de foudre|die Liebe auf den ersten Blick|Entre eux, ça a été le coup de {foudre}.
faire d’une pierre deux coups|zwei Fliegen mit einer Klappe schlagen|À vélo, je fais d’une {pierre} deux coups : du sport et des économies.
tenir au courant|auf dem Laufenden halten|Appelle-moi ce soir et tiens-moi au {courant}.
être sur la même longueur d’onde|auf der gleichen Wellenlänge sein|Avec ma cheffe, on est sur la même longueur d’{onde}.
avoir la pêche|voller Energie sein (im Französischen mit einer Frucht)|Après dix heures de sommeil, j’ai la {pêche} !
`,
  },
]

/**
 * Reihenfolge beim Lernen: zuerst, was in jeder Prüfung hilft, dann die Prüfungsthemen, am Schluss Redewendungen.
 * Vorne stehen die Themen, deren Wörter in den offiziellen Musterprüfungen am häufigsten vorkommen.
 * So fällt weg, was am wenigsten zählt, falls die Zeit nicht für alles reicht.
 */
const order =
  'travail kollok examen1 liaison environnement argumenter examen2 positions education medias examen3 effets lettre sante travail2 jugements societe education2 nuances chiffres ville verbes numerique ecologie egalite science politique argent fauxamis alimentation sante2 mobilite logement emotions culture famille voyage idiomes'.split(
    ' ',
  )

/** Wer nur wenig Zeit hat, kommt mit so vielen Themen durch die Prüfung. */
const coreThemes = 18

const position = (id: string) => order.indexOf(id) + 1 || order.length + 1

export const vocabThemes: VocabTheme[] = [...sources, ...moreVocab, ...examVocab].sort((a, b) => position(a.id) - position(b.id)).map(({ id, title, lines }) => ({
  id,
  title,
  extra: position(id) > coreThemes,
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

/** Wörter mit fast gleicher deutscher Bedeutung. In einer Auswahl stehen sie nie zusammen. */
const lookalikes = [
  ['soutenir', 'approuver', 'estimer', 'préconiser'],
  ['contester', 'nuancer'],
  ['réticent', 'sceptique'],
  ['néanmoins', 'toutefois', 'certes'],
  ['affirmer', 'prétendre'],
  ['avouer', 'révéler'],
  ['effectuer', 'accomplir'],
  ['exercer', 'pratiquer'],
  ['rédiger', 'établir'],
  ['à la fois', 'en même temps'],
  ['largement', 'tout à fait'],
  ['environ', 'près de'],
  ['une enquête', 'une étude'],
  ['atténuer', 'affaiblir', 'freiner'],
  ['découler de', 'être dû à'],
  ['indispensable', 'incontournable', 'primordial'],
  ['un remboursement', 'un dédommagement'],
  ['durable', 'écoresponsable'],
  ['un outil', 'un appareil'],
  ['les loisirs', 'un divertissement'],
]
export const confusable = (a: string, b: string) => lookalikes.some((group) => group.includes(a) && group.includes(b))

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
