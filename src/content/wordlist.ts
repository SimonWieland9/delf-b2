import type { Gloss } from '../lib/types'

/** Wörter zum Nachschlagen und Mitnehmen, ergänzend zu den Lernwörtern in `vocab.ts`. Eine Zeile je Wort: Französisch | Deutsch. */
export interface WordTheme {
  id: string
  title: string
  /** Themen aus `vocab.ts`, die dazugehören */
  themes: string[]
  lines: string
}

export const wordThemes: WordTheme[] = [
  {
    id: 'travail',
    title: 'Arbeit und Beruf',
    themes: ['travail', 'examen1', 'travail2'],
    lines: `
une entreprise|ein Unternehmen
une usine|eine Fabrik
un bureau|ein Büro
un poste|eine Stelle
un emploi|eine Arbeitsstelle
un patron|ein Chef
un collègue|ein Kollege
un ouvrier|ein Arbeiter
un fonctionnaire|ein Beamter
un artisan|ein Handwerker
un entrepreneur|ein Unternehmer
un demandeur d’emploi|ein Stellensuchender
un candidat|ein Bewerber
une candidature|eine Bewerbung
une lettre de motivation|ein Bewerbungsschreiben
un curriculum vitae|ein Lebenslauf
le recrutement|die Personalsuche
un recruteur|ein Personalverantwortlicher
un contrat à durée indéterminée|ein unbefristeter Arbeitsvertrag
un contrat à durée déterminée|ein befristeter Arbeitsvertrag
un intérimaire|ein Temporärarbeiter
une période d’essai|eine Probezeit
un salaire|ein Lohn
le salaire minimum|der Mindestlohn
une prime|eine Prämie
une augmentation de salaire|eine Lohnerhöhung
les congés payés|der bezahlte Urlaub
à plein temps|Vollzeit
à mi-temps|halbtags
les heures de travail|die Arbeitszeit
une pause|eine Pause
une réunion|eine Sitzung
une équipe|ein Team
travailler en équipe|im Team arbeiten
un projet|ein Projekt
une mission|ein Auftrag
une responsabilité|eine Verantwortung
l’ambiance de travail|das Arbeitsklima
la hiérarchie|die Rangordnung
un supérieur|ein Vorgesetzter
diriger|leiten
encadrer|betreuen, anleiten
déléguer|delegieren
collaborer|zusammenarbeiten
démissionner|kündigen (als Angestellter)
un licenciement|eine Entlassung
prendre un congé|freinehmen
un accident du travail|ein Arbeitsunfall
la pénibilité|die körperliche Belastung einer Arbeit
une carrière|eine Laufbahn
un parcours professionnel|ein Werdegang
l’ancienneté|das Dienstalter
polyvalent|vielseitig einsetzbar
qualifié|qualifiziert
motivé|motiviert
surmené|überarbeitet
la productivité|die Produktivität
la robotisation|die Automatisierung durch Roboter
une start-up|ein Start-up
un espace de travail partagé|ein gemeinsamer Arbeitsraum (Coworking)
faire grève|streiken
négocier|verhandeln
une convention collective|ein Gesamtarbeitsvertrag
gagner sa vie|seinen Lebensunterhalt verdienen
le travail au noir|die Schwarzarbeit
un métier d’avenir|ein Beruf mit Zukunft
une vocation|eine Berufung
un remplaçant|ein Stellvertreter
un employé|ein Angestellter
un effectif|ein Personalbestand
l’absentéisme|die häufigen Absenzen
recruter|anwerben, einstellen
un appel à candidatures|eine Ausschreibung
un bureau partagé|ein geteilter Arbeitsplatz
un intervenant|ein Referent, ein Beteiligter
une indemnité|eine Entschädigung
productif|produktiv
optimiser|optimieren
un partenariat|eine Partnerschaft
la collaboration|die Zusammenarbeit
`,
  },
  {
    id: 'education',
    title: 'Schule, Studium und Lernen',
    themes: ['education', 'education2'],
    lines: `
une école maternelle|ein Kindergarten
une école primaire|eine Primarschule
un collège|eine Sekundarstufe I (in Frankreich)
une université|eine Universität
une faculté|eine Fakultät
une salle de classe|ein Klassenzimmer
un élève|ein Schüler
un étudiant|ein Student
un professeur|ein Lehrer (Oberstufe), ein Professor
un directeur|ein Direktor
un camarade de classe|ein Mitschüler
un cours|ein Kurs, eine Unterrichtsstunde
une leçon|eine Lektion
un exercice|eine Übung
un devoir surveillé|eine Klausur
un contrôle|eine Schulprüfung, eine Kontrolle
un concours|ein Wettbewerb, eine Auswahlprüfung
passer un examen|eine Prüfung ablegen
rater un examen|durch eine Prüfung fallen
réviser|den Stoff wiederholen
apprendre par soi-même|selbstständig lernen
étudier|studieren, lernen
enseigner|unterrichten
transmettre|weitergeben, vermitteln
former|ausbilden
se former|sich weiterbilden
une formation|eine Ausbildung
un formateur|ein Kursleiter
l’orientation|die Berufs- und Studienwahl
une licence|ein Bachelor
un master|ein Master
un doctorat|ein Doktorat
un mémoire|eine schriftliche Abschlussarbeit
une thèse|eine Doktorarbeit
le programme scolaire|der Lehrplan
l’emploi du temps|der Stundenplan
une moyenne|ein Durchschnitt
un bulletin scolaire|ein Schulzeugnis
l’échec scolaire|das Schulversagen
un cours particulier|eine Privatstunde
le soutien scolaire|die Nachhilfe
l’illettrisme|der funktionale Analphabetismus
l’alphabétisation|die Alphabetisierung
savoir lire et écrire|lesen und schreiben können
une aptitude|eine Eignung
un savoir-faire|ein praktisches Können
doué|begabt
assidu|fleissig und regelmässig
distrait|zerstreut
se concentrer|sich konzentrieren
l’attention|die Aufmerksamkeit
la discipline|die Disziplin
l’autorité|die Autorität
une punition|eine Strafe
récompenser|belohnen
évaluer|beurteilen
l’évaluation|die Beurteilung
corriger|korrigieren
une erreur|ein Fehler
progresser|Fortschritte machen
un progrès|ein Fortschritt
prendre des notes|Notizen machen
un tableau blanc|eine Weisstafel
un manuel|ein Lehrbuch
la bibliothèque universitaire|die Universitätsbibliothek
une année sabbatique|ein Sabbatjahr
la laïcité|die Trennung von Kirche und Staat
un surveillant|eine Aufsichtsperson
un apprenant|ein Lernender
un manuel scolaire|ein Schulbuch
la culture générale|die Allgemeinbildung
pédagogique|pädagogisch
un diplômé|ein Absolvent
assimiler|verinnerlichen (Lernstoff)
confisquer|beschlagnahmen
le raisonnement|die Überlegung, der Gedankengang
un atelier|ein Workshop, eine Werkstatt
motiver|motivieren
la créativité|die Kreativität
`,
  },
  {
    id: 'environnement',
    title: 'Umwelt und Klima',
    themes: ['environnement', 'ecologie'],
    lines: `
la nature|die Natur
la planète|der Planet
l’écologie|die Ökologie
un écologiste|ein Umweltschützer
la pollution|die Verschmutzung
polluer|verschmutzen
la qualité de l’air|die Luftqualität
le changement climatique|der Klimawandel
le climat|das Klima
une vague de chaleur|eine Hitzewelle
un incendie de forêt|ein Waldbrand
une tempête|ein Sturm
un glissement de terrain|ein Erdrutsch
la fonte des glaces|das Schmelzen des Eises
un glacier|ein Gletscher
la montée des eaux|der Anstieg des Meeresspiegels
l’effet de serre|der Treibhauseffet
une émission de gaz|ein Gasausstoss
la couche d’ozone|die Ozonschicht
le pétrole|das Erdöl
le charbon|die Kohle
le gaz naturel|das Erdgas
l’énergie nucléaire|die Kernenergie
une centrale nucléaire|ein Kernkraftwerk
l’énergie solaire|die Sonnenenergie
l’énergie éolienne|die Windenergie
un barrage|ein Staudamm
une source d’énergie|eine Energiequelle
la transition énergétique|die Energiewende
une économie d’énergie|eine Energieeinsparung
l’isolation|die Wärmedämmung
le plastique|der Kunststoff
le plastique à usage unique|das Einwegplastik
une décharge|eine Deponie
une poubelle|ein Abfalleimer
une déchetterie|ein Entsorgungshof
le recyclage|das Recycling
le compost|der Kompost
réutiliser|wiederverwenden
réparer|reparieren
trier|trennen, sortieren
la surconsommation|der übermässige Konsum
le développement durable|die nachhaltige Entwicklung
protéger|schützen
la protection de la nature|der Naturschutz
une réserve naturelle|ein Naturschutzgebiet
disparaître|verschwinden, aussterben
l’extinction d’une espèce|das Aussterben einer Art
le braconnage|die Wilderei
la surpêche|die Überfischung
un pesticide|ein Pestizid
l’eau potable|das Trinkwasser
une nappe phréatique|eine Grundwasserschicht
irriguer|bewässern
le sol|der Boden
reboiser|aufforsten
le reboisement|die Aufforstung
un écosystème|ein Ökosystem
irréversible|unumkehrbar
alarmant|alarmierend
respectueux de l’environnement|umweltfreundlich
neutre en carbone|klimaneutral
une taxe carbone|eine CO2-Abgabe
compenser|ausgleichen
un comportement responsable|ein verantwortungsvolles Verhalten
prendre conscience|sich bewusst werden
agir|handeln
une initiative locale|eine lokale Initiative
la réutilisation|die Wiederverwendung
collecter|einsammeln
extraire|gewinnen, abbauen
une substance|eine Substanz
la préservation|die Erhaltung
en voie de disparition|vom Aussterben bedroht
le milieu naturel|der natürliche Lebensraum
un matériau|ein Material, ein Werkstoff
la dégradation|die Verschlechterung
réintroduire|wieder ansiedeln
`,
  },
  {
    id: 'medias',
    title: 'Medien und Digitales',
    themes: ['medias', 'numerique'],
    lines: `
la presse|die Presse
un quotidien|eine Tageszeitung
un hebdomadaire|eine Wochenzeitung, Wochenzeitschrift
un mensuel|eine Monatszeitschrift
un magazine|eine Zeitschrift
un journaliste|ein Journalist
un reportage|eine Reportage
un article|ein Artikel
un gros titre|eine Schlagzeile
une rubrique|eine Rubrik
un éditorial|ein Leitartikel
un fait divers|eine Kurzmeldung (Unfall, Verbrechen)
les actualités|die Nachrichten
une source|eine Quelle
une enquête journalistique|eine journalistische Recherche
un lecteur|ein Leser
un auditeur|ein Zuhörer
un téléspectateur|ein Fernsehzuschauer
un animateur|ein Moderator
un invité|ein Gast
une station de radio|ein Radiosender
l’audience|die Einschaltquote, das Publikum
un documentaire|ein Dokumentarfilm
un feuilleton|eine Fernsehserie, ein Fortsetzungsroman
une série|eine Serie
en direct|live
un podcast|ein Podcast
la censure|die Zensur
la liberté de la presse|die Pressefreiheit
manipuler|manipulieren
une rumeur|ein Gerücht
un complot|eine Verschwörung
une théorie du complot|eine Verschwörungstheorie
l’objectivité|die Objektivität
impartial|unparteiisch
crédible|glaubwürdig
un site internet|eine Website
un moteur de recherche|eine Suchmaschine
un navigateur|ein Browser
un ordinateur portable|ein Laptop
un téléphone portable|ein Handy
une clé USB|ein USB-Stick
un fichier|eine Datei
une pièce jointe|ein Anhang
un courriel|eine E-Mail
un identifiant|ein Benutzername
un réseau|ein Netz, Netzwerk
la connexion internet|die Internetverbindung
se connecter|sich einloggen
enregistrer|speichern, aufnehmen
supprimer|löschen
partager|teilen
publier|veröffentlichen
un commentaire|ein Kommentar
un influenceur|ein Influencer
un compte|ein Konto
une cyberattaque|ein Cyberangriff
la cybercriminalité|die Internetkriminalität
l’usurpation d’identité|der Identitätsdiebstahl
l’anonymat|die Anonymität
la protection des données|der Datenschutz
le paiement sans contact|das kontaktlose Bezahlen
le télétravailleur|der Heimarbeiter
un robot conversationnel|ein Chatbot
la réalité virtuelle|die virtuelle Realität
une mise à jour|eine Aktualisierung
un bug|ein Programmfehler
tomber en panne|kaputtgehen, ausfallen
le temps d’écran|die Bildschirmzeit
un outil numérique|ein digitales Hilfsmittel
un clavier|eine Tastatur
une diffusion|eine Ausstrahlung, eine Verbreitung
une injure|eine Beleidigung
la diffamation|die Verleumdung
la réputation|der Ruf
la popularité|die Beliebtheit
personnaliser|persönlich gestalten
`,
  },
  {
    id: 'sante',
    title: 'Gesundheit und Körper',
    themes: ['sante', 'sante2'],
    lines: `
la santé|die Gesundheit
une maladie|eine Krankheit
un malade|ein Kranker
un patient|ein Patient
un infirmier|ein Pflegefachmann
un chirurgien|ein Chirurg
un pharmacien|ein Apotheker
un dentiste|ein Zahnarzt
un kinésithérapeute|ein Physiotherapeut
un psychologue|ein Psychologe
un aide-soignant|ein Pflegehelfer
un cabinet médical|eine Arztpraxis
un hôpital|ein Spital
une clinique|eine Klinik
une pharmacie|eine Apotheke
prendre rendez-vous|einen Termin vereinbaren
un médicament|ein Medikament
un antibiotique|ein Antibiotikum
un antidouleur|ein Schmerzmittel
une piqûre|ein Stich, eine Spritze
vacciner|impfen
une opération|eine Operation
se faire opérer|sich operieren lassen
un examen médical|eine ärztliche Untersuchung
une prise de sang|eine Blutentnahme
un diagnostic|eine Diagnose
dépister|früh erkennen
contagieux|ansteckend
une épidémie|eine Epidemie
un virus|ein Virus
une infection|eine Infektion
la fièvre|das Fieber
la toux|der Husten
un rhume|eine Erkältung
la grippe|die Grippe
un mal de tête|Kopfschmerzen
avoir mal au dos|Rückenschmerzen haben
une allergie|eine Allergie
l’asthme|das Asthma
le diabète|der Diabetes
le cancer|der Krebs
une crise cardiaque|ein Herzinfarkt
l’obésité|die Fettleibigkeit
l’insomnie|die Schlaflosigkeit
l’anxiété|die Angst, Ängstlichkeit
la dépression|die Depression
le stress|der Stress
la fatigue|die Müdigkeit
se reposer|sich ausruhen
blessé|verletzt
une blessure|eine Verletzung
se casser la jambe|sich das Bein brechen
une cicatrice|eine Narbe
le sang|das Blut
le cœur|das Herz
le cerveau|das Gehirn
les poumons|die Lungen
le foie|die Leber
un os|ein Knochen
la peau|die Haut
l’estomac|der Magen
le genou|das Knie
l’épaule|die Schulter
la poitrine|die Brust
tousser|husten
transpirer|schwitzen
respirer|atmen
s’évanouir|ohnmächtig werden
le tabagisme|das Rauchen (als Problem)
arrêter de fumer|mit Rauchen aufhören
l’alcoolisme|die Alkoholsucht
une drogue|eine Droge
un régime|eine Diät
prendre du poids|zunehmen
la télémédecine|die Telemedizin
un désert médical|eine Gegend mit zu wenig Ärzten
le don d’organes|die Organspende
l’hygiène|die Hygiene
le vieillissement de la population|die Alterung der Bevölkerung
un soignant|eine Pflegeperson
un pédiatre|ein Kinderarzt
une bactérie|eine Bakterie
un microbe|eine Mikrobe
désinfecter|desinfizieren
contaminer|anstecken, verseuchen
la propagation|die Ausbreitung
un donneur|ein Spender
la médecine|die Medizin
une sieste|ein Mittagsschlaf
s’endormir|einschlafen
la récupération|die Erholung
être en pleine forme|topfit sein
la relaxation|die Entspannung
`,
  },
  {
    id: 'societe',
    title: 'Gesellschaft und Zusammenleben',
    themes: ['societe', 'examen3', 'egalite'],
    lines: `
la société|die Gesellschaft
la population|die Bevölkerung
un habitant|ein Einwohner
un être humain|ein Mensch
l’humanité|die Menschheit
la citoyenneté|die Staatsbürgerschaft
l’égalité|die Gleichheit, Gleichstellung
la justice sociale|die soziale Gerechtigkeit
la liberté|die Freiheit
la fraternité|die Brüderlichkeit
le respect|der Respekt
respecter|respektieren, einhalten
l’entraide|die gegenseitige Hilfe
l’individualisme|der Individualismus
l’égoïsme|der Egoismus
la pauvreté|die Armut
la misère|das Elend
la richesse|der Reichtum
un mendiant|ein Bettler
l’aide sociale|die Sozialhilfe
une allocation|eine staatliche Zulage
la sécurité sociale|die Sozialversicherung
une classe sociale|eine soziale Schicht
un milieu modeste|einfache Verhältnisse
un don|eine Spende
faire un don|spenden
une organisation non gouvernementale|eine Nichtregierungsorganisation
l’aide humanitaire|die humanitäre Hilfe
s’engager|sich engagieren
l’engagement|das Engagement
le service civil|der Zivildienst
l’immigration|die Einwanderung
l’émigration|die Auswanderung
un immigré|ein Einwanderer
un demandeur d’asile|ein Asylsuchender
une frontière|eine Grenze
un titre de séjour|eine Aufenthaltsbewilligung
la nationalité|die Staatsangehörigkeit
l’intégration|die Integration
le racisme|der Rassismus
le sexisme|der Sexismus
un stéréotype|ein Klischeebild
l’homophobie|die Homophobie
discriminer|diskriminieren
une minorité|eine Minderheit
la diversité|die Vielfalt
le mélange des cultures|die Mischung der Kulturen
une communauté|eine Gemeinschaft
une génération|eine Generation
la jeunesse|die Jugend
la vieillesse|das Alter
la natalité|die Geburtenrate
le droit des femmes|die Rechte der Frauen
l’émancipation|die Befreiung, Selbstständigkeit
le mariage pour tous|die Ehe für alle
une croyance|ein Glaube, eine Überzeugung
la religion|die Religion
une coutume|ein Brauch
une tradition|eine Tradition
une valeur|ein Wert
une norme|eine Norm
un tabou|ein Tabu
un comportement|ein Verhalten
la politesse|die Höflichkeit
l’incivilité|das rücksichtslose Verhalten
la cohabitation|das Zusammenwohnen, Nebeneinander
le lien social|der soziale Zusammenhalt
l’isolement|die Vereinsamung
un malaise social|eine gesellschaftliche Missstimmung
une revendication|eine Forderung
un représentant|ein Vertreter
la mentalité|die Denkweise
solidaire|solidarisch
caritatif|wohltätig
l’appartenance|die Zugehörigkeit
marginaliser|an den Rand drängen
privilégié|privilegiert
se généraliser|sich durchsetzen, allgemein üblich werden
un style de vie|ein Lebensstil
la mobilisation|die Mobilisierung, der grosse Einsatz
`,
  },
  {
    id: 'ville',
    title: 'Stadt, Land und Verkehr',
    themes: ['ville', 'mobilite'],
    lines: `
le centre-ville|das Stadtzentrum
un quartier|ein Quartier
une commune|eine Gemeinde
une agglomération|eine Agglomeration
un village|ein Dorf
un villageois|ein Dorfbewohner
l’urbanisme|die Stadtplanung
l’urbanisation|die Verstädterung
un gratte-ciel|ein Wolkenkratzer
un bâtiment|ein Gebäude
une place|ein Platz
un pont|eine Brücke
un carrefour|eine Kreuzung
un rond-point|ein Kreisel
un feu de circulation|eine Ampel
un passage piéton|ein Fussgängerstreifen
une autoroute|eine Autobahn
une route|eine Strasse (ausserorts)
un parking|ein Parkplatz, Parkhaus
se garer|parkieren
un conducteur|ein Fahrer
conduire|fahren (am Steuer)
un passager|ein Fahrgast, Passagier
un cycliste|ein Velofahrer
un automobiliste|ein Autofahrer
un poids lourd|ein Lastwagen
une voiture électrique|ein Elektroauto
une borne de recharge|eine Ladestation
l’essence|das Benzin
le chemin de fer|die Eisenbahn
une gare|ein Bahnhof
un quai|ein Bahnsteig, ein Ufer
une voie|ein Gleis, eine Spur
un arrêt de bus|eine Bushaltestelle
le métro|die Metro
le réseau de transports|das Verkehrsnetz
un abonnement de transport|ein ÖV-Abo
un contrôleur|ein Billettkontrolleur
une amende forfaitaire|eine Pauschalbusse
un retard|eine Verspätung
être en retard|zu spät sein
la sécurité routière|die Verkehrssicherheit
un accident de la route|ein Verkehrsunfall
ralentir|langsamer fahren
accélérer|beschleunigen
dépasser la limite|die Grenze überschreiten
un ralentissement|eine Verkehrsverlangsamung
un détour|ein Umweg
un raccourci|eine Abkürzung
le péage|die Strassengebühr
un péage urbain|eine Strassengebühr für die Innenstadt
circuler|verkehren, fahren
faire la navette|pendeln
un pendulaire|ein Pendler (in der Schweiz)
à pied|zu Fuss
à vélo|mit dem Velo
l’exode rural|die Landflucht
la désertification rurale|die Entvölkerung ländlicher Gebiete
un paysage|eine Landschaft
le calme|die Ruhe
l’insécurité|die Unsicherheit (Kriminalität)
l’éclairage public|die Strassenbeleuchtung
un banc public|eine öffentliche Bank
une aire de jeux|ein Spielplatz
une bibliothèque municipale|eine Stadtbibliothek
un maire|ein Gemeinde-, Stadtpräsident
un conseil municipal|ein Gemeinderat
embellir|verschönern
démolir|abreissen
bâtir|bauen
un passant|ein Passant
un véhicule|ein Fahrzeug
le stationnement|das Parkieren
un mode de transport|ein Verkehrsmittel
une infrastructure|eine Infrastruktur
la mobilité|die Mobilität
une vitrine|ein Schaufenster
la rénovation|die Renovation
`,
  },
  {
    id: 'logement',
    title: 'Wohnen und Haushalt',
    themes: ['logement'],
    lines: `
une maison individuelle|ein Einfamilienhaus
un appartement|eine Wohnung
un studio|eine Einzimmerwohnung
une pièce|ein Zimmer, ein Geldstück
une cuisine|eine Küche
une salle de bains|ein Badezimmer
une chambre|ein Schlafzimmer
un salon|ein Wohnzimmer
un grenier|ein Estrich
une cave|ein Keller
un ascenseur|ein Lift
un escalier|eine Treppe
un étage|ein Stockwerk
le rez-de-chaussée|das Erdgeschoss
un couloir|ein Korridor
un balcon|ein Balkon
une terrasse|eine Terrasse
le toit|das Dach
le plafond|die Zimmerdecke
le plancher|der Fussboden
un mur|eine Mauer, Wand
un meuble|ein Möbelstück
une armoire|ein Schrank
un canapé|ein Sofa
un tapis|ein Teppich
un rideau|ein Vorhang
une couverture|eine Decke
un oreiller|ein Kopfkissen
un réfrigérateur|ein Kühlschrank
un four|ein Backofen
une machine à laver|eine Waschmaschine
un lave-vaisselle|ein Geschirrspüler
un aspirateur|ein Staubsauger
passer l’aspirateur|staubsaugen
faire le ménage|putzen
faire la lessive|Wäsche waschen
faire la vaisselle|abwaschen
ranger|aufräumen
un robinet|ein Wasserhahn
une ampoule|eine Glühbirne
une prise électrique|eine Steckdose
un plombier|ein Sanitärinstallateur
un électricien|ein Elektriker
un maçon|ein Maurer
des travaux|Bauarbeiten
un voisin|ein Nachbar
le voisinage|die Nachbarschaft
un concierge|ein Hauswart
le règlement intérieur|die Hausordnung
une agence immobilière|ein Immobilienbüro
l’immobilier|der Immobilienmarkt
un logement social|eine Sozialwohnung
la crise du logement|die Wohnungsnot
une hypothèque|eine Hypothek
l’état des lieux|das Wohnungsprotokoll
résilier un bail|einen Mietvertrag kündigen
expulser|ausweisen, wegweisen
lumineux|hell
confortable|bequem
vétuste|baufällig, veraltet
insalubre|gesundheitsschädlich (Wohnung)
bien situé|gut gelegen
un colocataire|ein Mitbewohner
un habitat participatif|ein gemeinschaftliches Wohnprojekt
`,
  },
  {
    id: 'famille',
    title: 'Familie und Beziehungen',
    themes: ['famille'],
    lines: `
les parents|die Eltern
les grands-parents|die Grosseltern
un fils|ein Sohn
une fille|eine Tochter
des jumeaux|Zwillinge
un oncle|ein Onkel
une tante|eine Tante
un neveu|ein Neffe
une nièce|eine Nichte
un cousin|ein Cousin
un demi-frère|ein Halbbruder
une belle-mère|eine Schwiegermutter, Stiefmutter
le cadet|der Jüngere, Jüngste (von Geschwistern)
un enfant unique|ein Einzelkind
un parent isolé|ein alleinerziehender Elternteil
une famille monoparentale|eine Einelternfamilie
une famille nombreuse|eine kinderreiche Familie
un ancêtre|ein Vorfahre
un héritage|ein Erbe
hériter|erben
le mariage|die Heirat, Ehe
un époux|ein Ehemann
une épouse|eine Ehefrau
se marier|heiraten
divorcer|sich scheiden lassen
le divorce|die Scheidung
se séparer|sich trennen
une séparation|eine Trennung
un compagnon|ein Lebenspartner
la vie de couple|das Leben zu zweit
tomber amoureux|sich verlieben
l’amitié|die Freundschaft
une relation|eine Beziehung
fidèle|treu
la fidélité|die Treue
mentir|lügen
un mensonge|eine Lüge
pardonner|verzeihen
faire des reproches|Vorwürfe machen
un conflit|ein Konflikt
une dispute|ein Streit
la naissance|die Geburt
enceinte|schwanger
une grossesse|eine Schwangerschaft
accoucher|gebären
un nouveau-né|ein Neugeborenes
adopter|adoptieren, annehmen
l’adoption|die Adoption
l’enfance|die Kindheit
l’adolescence|die Pubertät, Jugendzeit
un adolescent|ein Jugendlicher
un adulte|ein Erwachsener
la maturité|die Reife
obéir|gehorchen
désobéir|nicht gehorchen
gâter|verwöhnen
gronder|schimpfen
surveiller|beaufsichtigen
une nourrice|eine Tagesmutter
garder un enfant|ein Kind hüten
l’argent de poche|das Taschengeld
autonome|selbstständig
l’autonomie|die Selbstständigkeit
un deuil|eine Trauer (um Verstorbene)
un enterrement|eine Beerdigung
un veuf|ein Witwer
fêter|feiern
un faire-part|eine Anzeige (Geburt, Hochzeit, Tod)
se réunir|sich treffen, versammeln
la paternité|die Vaterschaft
un retraité|ein Rentner
éduquer|erziehen
un héritier|ein Erbe
`,
  },
  {
    id: 'emotions',
    title: 'Gefühle und Charakter',
    themes: ['emotions'],
    lines: `
un sentiment|ein Gefühl
une émotion|eine Gefühlsregung
la joie|die Freude
le bonheur|das Glück
le malheur|das Unglück
la tristesse|die Traurigkeit
la colère|die Wut
la peur|die Angst
l’inquiétude|die Besorgnis
l’angoisse|die Beklemmung, Angst
la surprise|die Überraschung
étonné|erstaunt
la déception|die Enttäuschung
le regret|das Bedauern
regretter|bedauern
la honte|die Scham
la jalousie|die Eifersucht
l’espoir|die Hoffnung
le désespoir|die Verzweiflung
l’enthousiasme|die Begeisterung
enthousiaste|begeistert
l’ennui|die Langeweile
la nostalgie|die Wehmut
la reconnaissance envers quelqu’un|die Dankbarkeit gegenüber jemandem
l’admiration|die Bewunderung
admirer|bewundern
le mépris|die Verachtung
mépriser|verachten
la haine|der Hass
détester|nicht ausstehen können
la pitié|das Mitleid
la compassion|das Mitgefühl
ravi|hocherfreut
heureux|glücklich
malheureux|unglücklich
furieux|wütend
fâché|verärgert
énervé|genervt
agacer|nerven
effrayé|erschrocken
gêné|verlegen
ému|gerührt
émouvant|rührend
touchant|berührend
choqué|schockiert
le caractère|der Charakter
une qualité|eine gute Eigenschaft
un défaut|ein Fehler (Charakter), Mangel
timide|schüchtern
ouvert|offen
réservé|zurückhaltend
patient|geduldig
impatient|ungeduldig
honnête|ehrlich
hypocrite|scheinheilig
franc|aufrichtig, offen
égoïste|egoistisch
orgueilleux|stolz, hochmütig
modeste|bescheiden
courageux|mutig
lâche|feige
paresseux|faul
travailleur|fleissig
ambitieux|ehrgeizig
sensible|empfindsam, sensibel
raisonnable|vernünftig
compréhensif|verständnisvoll
chaleureux|herzlich
froid|kalt
autoritaire|autoritär
tolérant|tolerant
optimiste|optimistisch
pessimiste|pessimistisch
curieux|neugierig
prudent|vorsichtig
imprudent|unvorsichtig
poli|höflich
impoli|unhöflich
se sentir à l’aise|sich wohlfühlen
être de bonne humeur|gut gelaunt sein
pleurer|weinen
sourire|lächeln
éclater de rire|in Lachen ausbrechen
garder son calme|ruhig bleiben
consoler|trösten
vexé|gekränkt
surprendre|überraschen
décevoir|enttäuschen
l’étonnement|das Erstaunen
inquiet|besorgt
détendu|entspannt
passionné|leidenschaftlich
charmant|charmant
séduisant|verlockend, attraktiv
moqueur|spöttisch
irritant|ärgerlich
un soupçon|ein Verdacht
une réticence|ein Vorbehalt, ein Zögern
le courage|der Mut
un compliment|ein Kompliment
`,
  },
  {
    id: 'argent',
    title: 'Geld, Konsum und Wirtschaft',
    themes: ['argent'],
    lines: `
l’économie|die Wirtschaft
le commerce|der Handel
le commerce équitable|der faire Handel
le commerce en ligne|der Onlinehandel
un marché|ein Markt
une boutique|ein Laden
un grand magasin|ein Warenhaus
un centre commercial|ein Einkaufszentrum
un client|ein Kunde
la clientèle|die Kundschaft
un vendeur|ein Verkäufer
un acheteur|ein Käufer
une caisse|eine Kasse
faire la queue|anstehen
un achat|ein Einkauf, Kauf
une vente|ein Verkauf
vendre|verkaufen
une livraison|eine Lieferung
livrer|liefern
une commande|eine Bestellung
commander|bestellen
échanger|umtauschen, austauschen
une garantie|eine Garantie
une remise|ein Rabatt
les soldes|der Ausverkauf
une bonne affaire|ein Schnäppchen
le prix|der Preis
le coût|die Kosten
cher|teuer
le luxe|der Luxus
la qualité|die Qualität
une marque|eine Marke
un produit|ein Produkt
un service|eine Dienstleistung
un achat impulsif|ein Spontankauf
une envie|eine Lust, ein Wunsch
inutile|unnütz
un slogan|ein Werbespruch
une campagne publicitaire|eine Werbekampagne
cibler|als Zielgruppe ansprechen
une banque|eine Bank
un compte bancaire|ein Bankkonto
une carte bancaire|eine Bankkarte
un billet|ein Geldschein, ein Billett
en espèces|in bar
un virement|eine Überweisung
retirer de l’argent|Geld abheben
prêter|leihen (jemandem)
emprunter|leihen (von jemandem)
un intérêt|ein Zins, ein Interesse
le revenu|das Einkommen
le revenu universel|das bedingungslose Grundeinkommen
la fortune|das Vermögen
économiser|sparen
l’épargne|das Ersparte
rembourser une dette|eine Schuld zurückzahlen
un investisseur|ein Investor
investir|investieren
la Bourse|die Börse
une action|eine Aktie, eine Handlung
l’inflation|die Inflation
une crise économique|eine Wirtschaftskrise
la reprise|der Aufschwung, die Wiederaufnahme
le chômage partiel|die Kurzarbeit
la mondialisation|die Globalisierung
une multinationale|ein multinationaler Konzern
une délocalisation|eine Verlagerung ins Ausland
importer|importieren
exporter|exportieren
fabriquer|herstellen
un fournisseur|ein Lieferant
les dépenses|die Ausgaben
les recettes|die Einnahmen
le montant|der Betrag
rentabiliser|rentabel machen
faire du troc|tauschen (ohne Geld)
une monnaie locale|eine Lokalwährung
le financement|die Finanzierung
financier|finanziell
verser|einzahlen, überweisen
revendre|weiterverkaufen
dédommager|entschädigen
une compensation|ein Ausgleich
un stock|ein Vorrat
un secteur en difficulté|eine Branche in Schwierigkeiten
`,
  },
  {
    id: 'alimentation',
    title: 'Essen und Landwirtschaft',
    themes: ['alimentation'],
    lines: `
un repas|eine Mahlzeit
le petit déjeuner|das Frühstück
le déjeuner|das Mittagessen (in der Westschweiz: le dîner)
le dîner|das Abendessen (in der Westschweiz: le souper)
un goûter|ein Zvieri, Nachmittagssnack
une entrée|eine Vorspeise
un plat principal|ein Hauptgericht
un dessert|ein Dessert
une boisson|ein Getränk
un légume|ein Gemüse
un fruit|eine Frucht
la viande|das Fleisch
le poisson|der Fisch
les produits laitiers|die Milchprodukte
le blé|der Weizen
la farine|das Mehl
le riz|der Reis
les pâtes|die Teigwaren
une céréale|ein Getreide
les légumineuses|die Hülsenfrüchte
une protéine|ein Protein
un nutriment|ein Nährstoff
le sucre|der Zucker
le sel|das Salz
l’huile|das Öl
le beurre|die Butter
une épice|ein Gewürz
une recette|ein Rezept (Küche)
un ingrédient|eine Zutat
cuisiner|kochen
faire cuire|garen, kochen
mélanger|mischen
éplucher|schälen
une portion|eine Portion
goûter|probieren (Essen)
un cuisinier|ein Koch
la gastronomie|die Gastronomie
une spécialité|eine Spezialität
appétissant|appetitlich
dégoûtant|ekelhaft
sucré|süss
salé|salzig
amer|bitter
acide|sauer
épicé|scharf, würzig
cru|roh
surgelé|tiefgekühlt
périmé|abgelaufen
frais|frisch
le gaspillage alimentaire|die Lebensmittelverschwendung
la faim|der Hunger
la soif|der Durst
la famine|die Hungersnot
la malnutrition|die Mangelernährung
l’agriculture intensive|die intensive Landwirtschaft
une exploitation agricole|ein Landwirtschaftsbetrieb
un champ|ein Feld
cultiver|anbauen
semer|säen
récolter|ernten
un potager|ein Gemüsegarten
un éleveur|ein Viehzüchter
le bétail|das Vieh
un abattoir|ein Schlachthof
un verger|ein Obstgarten
le vignoble|das Weinbaugebiet
les organismes génétiquement modifiés|die gentechnisch veränderten Organismen
un label|ein Gütesiegel
un additif|ein Zusatzstoff
végétalien|vegan
le véganisme|der Veganismus
une intolérance alimentaire|eine Lebensmittelunverträglichkeit
la restauration rapide|das Fastfood
un marché de producteurs|ein Bauernmarkt
se régaler|es sich schmecken lassen
sauter un repas|eine Mahlzeit auslassen
`,
  },
  {
    id: 'culture',
    title: 'Kultur, Kunst und Freizeit',
    themes: ['culture'],
    lines: `
l’art|die Kunst
un artiste|ein Künstler
la peinture|die Malerei
un peintre|ein Maler
un dessin|eine Zeichnung
une sculpture|eine Skulptur
un sculpteur|ein Bildhauer
une galerie|eine Galerie
un musée|ein Museum
un conservateur de musée|ein Kurator
l’architecture|die Architektur
la photographie|die Fotografie
la musique|die Musik
un musicien|ein Musiker
un orchestre|ein Orchester
un concert|ein Konzert
une chanson|ein Lied
un chanteur|ein Sänger
les paroles|der Liedtext
un instrument|ein Instrument
jouer du piano|Klavier spielen
la danse|der Tanz
un ballet|ein Ballett
le théâtre|das Theater
une pièce de théâtre|ein Theaterstück
un comédien|ein Schauspieler
un metteur en scène|ein Regisseur (Theater)
une répétition|eine Probe, eine Wiederholung
la scène|die Bühne
le public|das Publikum
un spectateur|ein Zuschauer
une représentation|eine Aufführung
le cinéma|das Kino
un film|ein Film
un court métrage|ein Kurzfilm
un tournage|Dreharbeiten
un rôle|eine Rolle
une intrigue|eine Handlung (Geschichte)
un personnage|eine Figur
le dénouement|die Auflösung (Geschichte)
une bande dessinée|ein Comic
la littérature|die Literatur
un roman|ein Roman
une nouvelle|eine Kurzgeschichte, eine Neuigkeit
un conte|ein Märchen
la poésie|die Poesie
un poème|ein Gedicht
un écrivain|ein Schriftsteller
un auteur|ein Autor
un éditeur|ein Verleger
un libraire|ein Buchhändler
une librairie|eine Buchhandlung
une bibliothèque|eine Bibliothek
un livre numérique|ein E-Book
un livre audio|ein Hörbuch
une critique|eine Rezension, eine Kritik
un critique|ein Kritiker
un festival|ein Festival
le vernissage|die Vernissage
une subvention culturelle|eine Kulturförderung
le droit d’auteur|das Urheberrecht
un plagiat|ein Plagiat
la création|das Schaffen, die Schöpfung
créatif|kreativ
l’imagination|die Fantasie
l’inspiration|die Inspiration
le talent|das Talent
célèbre|berühmt
méconnu|verkannt, wenig bekannt
démodé|altmodisch
contemporain|zeitgenössisch
un passe-temps|ein Zeitvertreib
le bricolage|das Heimwerken
le jardinage|das Gärtnern
un jeu de société|ein Gesellschaftsspiel
un jeu vidéo|ein Videospiel
collectionner|sammeln
se divertir|sich vergnügen
faire la fête|feiern, Party machen
une sortie culturelle|ein Kulturausflug
s’adresser à un large public|sich an ein breites Publikum richten
`,
  },
  {
    id: 'voyage',
    title: 'Reisen und Tourismus',
    themes: ['voyage'],
    lines: `
un voyage|eine Reise
un voyageur|ein Reisender
un touriste|ein Tourist
les vacances|die Ferien
un jour férié|ein Feiertag
partir en vacances|in die Ferien fahren
un pays|ein Land
un continent|ein Kontinent
le tourisme durable|der nachhaltige Tourismus
l’écotourisme|der Ökotourismus
le surtourisme|der übermässige Tourismus
une croisière|eine Kreuzfahrt
un avion|ein Flugzeug
un aéroport|ein Flughafen
un vol|ein Flug, ein Diebstahl
décoller|abheben (Flugzeug)
atterrir|landen
embarquer|einsteigen (Flugzeug, Schiff)
une compagnie aérienne|eine Fluggesellschaft
un bateau|ein Schiff
un port|ein Hafen
un passeport|ein Reisepass
une pièce d’identité|ein Ausweis
un visa|ein Visum
une valise|ein Koffer
un sac à dos|ein Rucksack
faire sa valise|den Koffer packen
une réservation|eine Reservation
réserver|reservieren
un hôtel|ein Hotel
une chambre d’hôte|ein Gästezimmer (B&B)
un gîte|ein Ferienhaus auf dem Land
le camping|das Camping
une tente|ein Zelt
un camping-car|ein Wohnmobil
un guide|ein Führer, Reiseführer
une visite guidée|eine Führung
une excursion|ein Ausflug
un circuit|eine Rundreise
un souvenir|ein Andenken, eine Erinnerung
une carte|eine Karte
un plan de la ville|ein Stadtplan
se perdre|sich verlaufen
un dépliant|ein Prospekt
une agence de voyages|ein Reisebüro
une assurance voyage|eine Reiseversicherung
un prix forfaitaire|ein Pauschalpreis
la haute saison|die Hochsaison
une plage|ein Strand
la mer|das Meer
une île|eine Insel
une montagne|ein Berg
une station de ski|ein Skigebiet
un sentier|ein Wanderweg
un refuge|eine Berghütte
un site touristique|eine Sehenswürdigkeit
un monument|ein Denkmal, Bauwerk
pittoresque|malerisch
dépaysant|fremd und erholsam zugleich
inoubliable|unvergesslich
inconnu|unbekannt
s’évader|ausbrechen, dem Alltag entfliehen
explorer|erkunden
faire le tour du monde|eine Weltreise machen
faire du tourisme|als Tourist unterwegs sein
profiter de son séjour|seinen Aufenthalt geniessen
un choc culturel|ein Kulturschock
l’hospitalité|die Gastfreundschaft
accueillir|empfangen
l’accueil|der Empfang
`,
  },
  {
    id: 'science',
    title: 'Wissenschaft und Technik',
    themes: ['science'],
    lines: `
la science|die Wissenschaft
un scientifique|ein Wissenschaftler
un savant|ein Gelehrter
un laboratoire|ein Labor
une théorie|eine Theorie
une méthode|eine Methode
un résultat|ein Ergebnis
une analyse|eine Analyse
analyser|analysieren
observer|beobachten
une observation|eine Beobachtung
mesurer|messen
prouver|beweisen
vérifier une hypothèse|eine Hypothese überprüfen
tester|testen
un inventeur|ein Erfinder
une invention|eine Erfindung
inventer|erfinden
innover|Neues einführen
une innovation|eine Neuerung
le progrès technique|der technische Fortschritt
la physique|die Physik
la chimie|die Chemie
la biologie|die Biologie
les mathématiques|die Mathematik
la génétique|die Genetik
un gène|ein Gen
le clonage|das Klonen
une cellule|eine Zelle
l’espace|der Weltraum
un astronaute|ein Astronaut
un satellite|ein Satellit
une étoile|ein Stern
la Terre|die Erde
l’univers|das Universum
la gravité|die Schwerkraft, der Ernst
un robot|ein Roboter
une machine|eine Maschine
un moteur|ein Motor
un fil|ein Draht, Faden
une pièce de rechange|ein Ersatzteil
une imprimante|ein Drucker
un écran tactile|ein Touchscreen
une puce électronique|ein Chip
un capteur|ein Sensor
une base de données|eine Datenbank
automatiser|automatisieren
l’automatisation|die Automatisierung
programmer|programmieren
un informaticien|ein Informatiker
l’informatique|die Informatik
un ingénieur|ein Ingenieur
un technicien|ein Techniker
un expert|ein Experte
un spécialiste|ein Fachmann
l’éthique|die Ethik
un dilemme moral|ein moralisches Dilemma
une expérimentation animale|ein Tierversuch
financer la recherche|die Forschung finanzieren
la fiabilité|die Zuverlässigkeit
un risque|ein Risiko
une limite|eine Grenze
repousser les limites|die Grenzen verschieben
révolutionner|revolutionieren
obsolète|veraltet
l’obsolescence programmée|der geplante Verschleiss
de pointe|Spitzen-, hochmodern
sophistiqué|ausgeklügelt
une percée|ein Durchbruch
l’état actuel des connaissances|der heutige Wissensstand
un sociologue|ein Soziologe
innovant|innovativ
le fonctionnement|die Funktionsweise
fonctionner|funktionieren
expérimenter|erproben
une performance|eine Leistung
moderniser|modernisieren
un phénomène|eine Erscheinung, ein Phänomen
`,
  },
  {
    id: 'politique',
    title: 'Politik und Staat',
    themes: ['politique'],
    lines: `
un gouvernement|eine Regierung
un président|ein Präsident
un ministre|ein Minister
un Premier ministre|ein Premierminister
un ministère|ein Ministerium
le Parlement|das Parlament
un sénateur|ein Senator
un élu|ein gewählter Politiker
un homme politique|ein Politiker
une femme politique|eine Politikerin
la démocratie|die Demokratie
une république|eine Republik
une monarchie|eine Monarchie
une dictature|eine Diktatur
le pouvoir|die Macht
un électeur|ein Wähler
une voix|eine Stimme
un bulletin de vote|ein Stimmzettel
le droit de vote|das Stimmrecht
l’abstention|die Stimmenthaltung
s’abstenir|sich enthalten
un référendum|eine Volksabstimmung
la majorité absolue|das absolute Mehr
l’opposition|die Opposition
la droite|die Rechte
la gauche|die Linke
l’extrême droite|die extreme Rechte
un adversaire|ein Gegner
un discours|eine Rede
un programme électoral|ein Wahlprogramm
une promesse électorale|ein Wahlversprechen
une réforme|eine Reform
réformer|reformieren
un projet de loi|ein Gesetzesentwurf
adopter une loi|ein Gesetz verabschieden
la Constitution|die Verfassung
une politique publique|eine staatliche Massnahme
l’administration|die Verwaltung
une autorité|eine Behörde
une collectivité|eine Körperschaft, Gemeinschaft
un canton|ein Kanton
une région|eine Region
un impôt|eine Steuer
le contribuable|der Steuerzahler
le service public|der öffentliche Dienst
un manifestant|ein Demonstrant
manifester|demonstrieren
un mouvement social|eine soziale Bewegung
un slogan politique|eine politische Parole
la corruption|die Korruption
un scandale|ein Skandal
la transparence|die Transparenz
une ambassade|eine Botschaft
la diplomatie|die Diplomatie
un accord|ein Abkommen
signer un traité|einen Vertrag unterzeichnen
l’Union européenne|die Europäische Union
un État membre|ein Mitgliedstaat
gouverner|regieren
élire|wählen (in ein Amt)
nommer|ernennen
un mandat|ein Mandat, eine Amtszeit
démocratique|demokratisch
laïque|weltlich, konfessionslos
citoyen|bürgerschaftlich, Bürger-
consulter la population|die Bevölkerung befragen
prendre des sanctions|Sanktionen ergreifen
la législation|die Gesetzgebung
une contestation|ein Protest, eine Anfechtung
un consensus|eine Einigung
une recommandation|eine Empfehlung
relancer|wieder ankurbeln
`,
  },
  {
    id: 'justice',
    title: 'Recht und Sicherheit',
    themes: [],
    lines: `
la justice|die Justiz, Gerechtigkeit
le droit|das Recht
un droit|ein Recht, Anspruch
un devoir|eine Pflicht
un juge|ein Richter
un procès|ein Prozess
un jugement|ein Urteil
condamner|verurteilen
une condamnation|eine Verurteilung
une peine|eine Strafe (Gericht)
la peine de mort|die Todesstrafe
une prison|ein Gefängnis
un prisonnier|ein Gefangener
innocent|unschuldig
la culpabilité|die Schuld
un crime|ein Verbrechen
un criminel|ein Verbrecher
un délit|ein Vergehen
un voleur|ein Dieb
voler|stehlen, fliegen
un cambriolage|ein Einbruch
une agression|ein Überfall
agresser|angreifen
un meurtre|ein Mord
une victime|ein Opfer
un suspect|ein Verdächtiger
soupçonner|verdächtigen
arrêter quelqu’un|jemanden verhaften
la police|die Polizei
un policier|ein Polizist
un commissariat|ein Polizeiposten
les pompiers|die Feuerwehr
un indice|ein Hinweis
une preuve accablante|ein erdrückender Beweis
un aveu|ein Geständnis
accuser|beschuldigen
défendre|verteidigen, verbieten
une plainte|eine Anzeige, Klage
la loi en vigueur|das geltende Gesetz
légal|legal
illégal|illegal
une infraction|ein Gesetzesverstoss
enfreindre|verstossen gegen
une règle|eine Regel
un règlement|ein Reglement
une interdiction|ein Verbot
une autorisation|eine Bewilligung
une obligation|eine Pflicht, Verpflichtung
permettre|erlauben
tricher|betrügen (Spiel, Prüfung)
la tricherie|der Betrug (Spiel, Prüfung)
une fraude|ein Betrug (Gesetz)
la délinquance|die Kriminalität
la violence|die Gewalt
la violence conjugale|die Gewalt in der Partnerschaft
menacer|bedrohen
une menace|eine Drohung, Bedrohung
la vidéosurveillance|die Videoüberwachung
la sécurité|die Sicherheit
le danger|die Gefahr
dangereux|gefährlich
se protéger contre|sich schützen vor
un mineur|ein Minderjähriger
majeur|volljährig
la réinsertion|die Wiedereingliederung
des travaux d’intérêt général|gemeinnützige Arbeit
une récidive|ein Rückfall (Straftat)
porter secours à|Hilfe leisten
`,
  },
  {
    id: 'sport',
    title: 'Sport und Bewegung',
    themes: [],
    lines: `
un sportif|ein Sportler
un athlète|ein Athlet
un joueur|ein Spieler
un entraîneur|ein Trainer
s’entraîner|trainieren
un entraînement|ein Training
un match|ein Spiel, Match
une compétition|ein Wettkampf
un tournoi|ein Turnier
un championnat|eine Meisterschaft
un champion|ein Meister
les Jeux olympiques|die Olympischen Spiele
une médaille|eine Medaille
une victoire|ein Sieg
une défaite|eine Niederlage
gagner|gewinnen
battre un record|einen Rekord brechen
un but|ein Tor, ein Ziel
marquer un but|ein Tor schiessen
un arbitre|ein Schiedsrichter
un terrain|ein Spielfeld
un stade|ein Stadion
un vestiaire|eine Garderobe (Umkleide)
une salle de sport|ein Fitnessstudio
un club|ein Klub
un supporteur|ein Fan
le sport de haut niveau|der Spitzensport
le sport amateur|der Breitensport
un sport d’équipe|ein Mannschaftssport
un sport individuel|ein Einzelsport
un sport extrême|eine Extremsportart
la natation|das Schwimmen
nager|schwimmen
la course à pied|das Laufen
l’escalade|das Klettern
l’alpinisme|das Bergsteigen
l’équitation|das Reiten
le cyclisme|der Radsport
le ski|das Skifahren
la voile|das Segeln
un effort|eine Anstrengung
l’endurance|die Ausdauer
la force|die Kraft
la souplesse|die Beweglichkeit
un muscle|ein Muskel
s’échauffer|sich aufwärmen
se blesser|sich verletzen
le dopage|das Doping
l’esprit d’équipe|der Teamgeist
le dépassement de soi|das Hinauswachsen über sich selbst
rester en forme|fit bleiben
l’adversité|die Widrigkeiten
le fair-play|die Fairness
un abandon|eine Aufgabe (Abbruch)
abandonner|aufgeben
participer|teilnehmen
un défi|eine Herausforderung
un parrainage|ein Sponsoring, eine Patenschaft
un sponsor|ein Sponsor
la pression|der Druck
`,
  },
  {
    id: 'mode',
    title: 'Aussehen, Kleider und Mode',
    themes: [],
    lines: `
la mode|die Mode
un vêtement|ein Kleidungsstück
les fringues|die Klamotten (umgangssprachlich)
une chemise|ein Hemd
un pantalon|eine Hose
une jupe|ein Rock
une robe|ein Kleid
un pull|ein Pullover
un manteau|ein Mantel
des chaussures|Schuhe
des bottes|Stiefel
une écharpe|ein Schal
des gants|Handschuhe
un chapeau|ein Hut
un bijou|ein Schmuckstück
un sac à main|eine Handtasche
des lunettes|eine Brille
un uniforme|eine Uniform
une tenue|ein Outfit
une taille|eine Grösse
une pointure|eine Schuhgrösse
essayer un vêtement|ein Kleidungsstück anprobieren
s’habiller|sich anziehen
porter|tragen
à la mode|modisch, in Mode
une tendance|ein Trend
la mode éphémère|die Wegwerfmode
l’industrie textile|die Textilindustrie
un tissu|ein Stoff
le coton|die Baumwolle
la laine|die Wolle
le cuir|das Leder
la soie|die Seide
la haute couture|die Haute Couture
un défilé|eine Modenschau, ein Umzug
un mannequin|ein Model
un créateur|ein Designer, Schöpfer
une friperie|ein Secondhandladen
coudre|nähen
une couturière|eine Schneiderin
l’apparence|das Aussehen
la beauté|die Schönheit
laid|hässlich
élégant|elegant
mince|schlank
un tatouage|eine Tätowierung
le maquillage|die Schminke
se maquiller|sich schminken
une coiffure|eine Frisur
un coiffeur|ein Coiffeur
une barbe|ein Bart
les cheveux bouclés|die lockigen Haare
la chirurgie esthétique|die Schönheitschirurgie
l’image de soi|das Selbstbild
le regard des autres|der Blick der anderen
un complexe|ein Komplex (Minderwertigkeit)
l’estime de soi|das Selbstwertgefühl
un critère de beauté|ein Schönheitskriterium
l’élégance|die Eleganz
superficiel|oberflächlich
`,
  },
  {
    id: 'animaux',
    title: 'Tiere, Natur und Wetter',
    themes: [],
    lines: `
un animal de compagnie|ein Haustier
un animal sauvage|ein Wildtier
un chien|ein Hund
un chiot|ein Welpe
un chat|eine Katze
un cheval|ein Pferd
une vache|eine Kuh
un mouton|ein Schaf
une chèvre|eine Ziege
un cochon|ein Schwein
une poule|ein Huhn
un coq|ein Hahn
un oiseau|ein Vogel
un pigeon|eine Taube
un loup|ein Wolf
un ours|ein Bär
un renard|ein Fuchs
un cerf|ein Hirsch
un insecte|ein Insekt
une abeille|eine Biene
un papillon|ein Schmetterling
une araignée|eine Spinne
un moustique|eine Mücke
une laisse|eine Leine
un vétérinaire|ein Tierarzt
un refuge pour animaux|ein Tierheim
la maltraitance animale|die Tierquälerei
le bien-être animal|das Tierwohl
la chasse|die Jagd
un chasseur|ein Jäger
un zoo|ein Zoo
un cirque|ein Zirkus
apprivoiser|zähmen
dresser un chien|einen Hund abrichten
aboyer|bellen
mordre|beissen
nourrir|füttern, ernähren
abandonner un animal|ein Tier aussetzen
une forêt|ein Wald
un arbre|ein Baum
une feuille|ein Blatt
une racine|eine Wurzel
une fleur|eine Blume
une graine|ein Samenkorn
l’herbe|das Gras
un lac|ein See
une rivière|ein Fluss
un fleuve|ein Strom (mündet ins Meer)
une colline|ein Hügel
une vallée|ein Tal
un sommet|ein Gipfel
un désert|eine Wüste
la météo|der Wetterbericht
le soleil|die Sonne
la pluie|der Regen
la neige|der Schnee
le vent|der Wind
un orage|ein Gewitter
un nuage|eine Wolke
le brouillard|der Nebel
le gel|der Frost
une averse|ein Regenschauer
ensoleillé|sonnig
nuageux|bewölkt
humide|feucht
doux|mild, sanft
la chaleur|die Hitze
la saison des pluies|die Regenzeit
prévoir|vorhersagen, vorsehen
`,
  },
  {
    id: 'langues',
    title: 'Sprachen, Kommunikation und Frankophonie',
    themes: ['fauxamis'],
    lines: `
une langue étrangère|eine Fremdsprache
le bilinguisme|die Zweisprachigkeit
bilingue|zweisprachig
le plurilinguisme|die Mehrsprachigkeit
une langue officielle|eine Amtssprache
une langue minoritaire|eine Minderheitensprache
un dialecte|ein Dialekt
un accent|ein Akzent
la prononciation|die Aussprache
l’orthographe|die Rechtschreibung
la grammaire|die Grammatik
le vocabulaire|der Wortschatz
une expression|ein Ausdruck
un mot|ein Wort
une phrase|ein Satz
un paragraphe|ein Absatz
une traduction|eine Übersetzung
traduire|übersetzen
un traducteur|ein Übersetzer
un interprète|ein Dolmetscher
un dictionnaire|ein Wörterbuch
maîtriser une langue|eine Sprache beherrschen
se débrouiller|zurechtkommen
parler couramment|fliessend sprechen
un séjour linguistique|ein Sprachaufenthalt
la francophonie|die Frankophonie
francophone|französischsprachig
la Suisse romande|die Westschweiz
l’outre-mer|die französischen Überseegebiete
un territoire|ein Gebiet
l’Afrique de l’Ouest|Westafrika
le Maghreb|der Maghreb
une ancienne colonie|eine ehemalige Kolonie
la communication|die Kommunikation
communiquer|kommunizieren
une conversation|ein Gespräch
un débat|eine Debatte
débattre|debattieren
bavarder|plaudern
discuter|diskutieren
se taire|schweigen
le silence|die Stille
un geste|eine Geste
un sourd|ein Gehörloser
la langue des signes|die Gebärdensprache
exprimer une idée|eine Idee ausdrücken
s’exprimer|sich ausdrücken
expliquer|erklären
une explication|eine Erklärung
raconter|erzählen
un récit|eine Erzählung
résumer|zusammenfassen
un résumé|eine Zusammenfassung
couper la parole à|ins Wort fallen
prendre la parole|das Wort ergreifen
chuchoter|flüstern
crier|schreien
parler à haute voix|laut sprechen
un échange|ein Austausch
un interlocuteur|ein Gesprächspartner
comprendre de travers|falsch verstehen
sous-entendre|andeuten
un sous-entendu|eine Anspielung
l’ironie|die Ironie
l’humour|der Humor
une blague|ein Witz
plaisanter|scherzen
l’écriture inclusive|die geschlechtergerechte Schreibweise
`,
  },
  {
    id: 'monde',
    title: 'Geschichte und Weltgeschehen',
    themes: [],
    lines: `
l’histoire|die Geschichte
un siècle|ein Jahrhundert
une époque|eine Epoche
le Moyen Âge|das Mittelalter
l’Antiquité|die Antike
un roi|ein König
une reine|eine Königin
un empereur|ein Kaiser
la Révolution française|die Französische Revolution
un événement|ein Ereignis
avoir lieu|stattfinden
une date|ein Datum
la mémoire|das Gedächtnis, das Andenken
commémorer|gedenken
un esclave|ein Sklave
l’esclavage|die Sklaverei
la colonisation|die Kolonisierung
l’indépendance|die Unabhängigkeit
la guerre|der Krieg
la paix|der Frieden
une armée|eine Armee
un soldat|ein Soldat
une arme|eine Waffe
une bombe|eine Bombe
un attentat|ein Attentat
le terrorisme|der Terrorismus
un otage|eine Geisel
un ennemi|ein Feind
un allié|ein Verbündeter
une bataille|eine Schlacht
combattre|bekämpfen, kämpfen
vaincre|besiegen
fuir|fliehen
un exil|ein Exil
une crise|eine Krise
un séisme|ein Erdbeben
un tremblement de terre|ein Erdbeben (Alltagswort)
une éruption volcanique|ein Vulkanausbruch
les secours|die Rettungskräfte
un survivant|ein Überlebender
sauver|retten
un pays en développement|ein Entwicklungsland
un pays industrialisé|ein Industrieland
la coopération|die Zusammenarbeit
un droit fondamental|ein Grundrecht
la fin de la guerre|das Kriegsende
une découverte archéologique|ein archäologischer Fund
un vestige|ein Überrest
ancien|alt, ehemalig
un pionnier|ein Pionier
une étape importante|ein wichtiger Schritt
au cours du siècle|im Laufe des Jahrhunderts
de nos jours|heutzutage
jadis|einst
à l’époque|damals
une évolution|eine Entwicklung
un tournant|ein Wendepunkt
`,
  },
  {
    id: 'argumenter',
    title: 'Argumentieren und Stellung nehmen',
    themes: ['argumenter', 'examen2', 'positions', 'jugements'],
    lines: `
un argument|ein Argument
un contre-argument|ein Gegenargument
argumenter|argumentieren
une opinion|eine Meinung
un point de vue|ein Standpunkt
une prise de position|eine Stellungnahme
un avis partagé|eine geteilte Meinung
être d’accord avec|einverstanden sein mit
être en désaccord avec|nicht einverstanden sein mit
être favorable à|befürworten
être opposé à|dagegen sein
être persuadé de|überzeugt sein von
persuader|überreden, überzeugen
une conviction|eine Überzeugung
un avantage|ein Vorteil
un point fort|eine Stärke
un point faible|eine Schwachstelle
un méfait|eine schädliche Wirkung
une difficulté|eine Schwierigkeit
une solution|eine Lösung
une proposition|ein Vorschlag
proposer|vorschlagen
recommander|empfehlen
conseiller|raten
déconseiller|abraten
réclamer|fordern
envisager|in Betracht ziehen
une priorité|eine Priorität
un critère|ein Kriterium
un exemple frappant|ein treffendes Beispiel
illustrer|veranschaulichen
justifier|begründen
une justification|eine Begründung
défendre une idée|eine Idee verteidigen
réfuter|widerlegen
nier|bestreiten, leugnen
douter de|zweifeln an
un doute|ein Zweifel
reconnaître|zugeben, anerkennen
concéder|einräumen
insister sur|nachdrücklich betonen
mettre en évidence|deutlich machen
attirer l’attention sur|die Aufmerksamkeit lenken auf
faire remarquer|darauf hinweisen
rappeler|in Erinnerung rufen
soulever une question|eine Frage aufwerfen
aborder un sujet|ein Thema ansprechen
une problématique|eine Leitfrage
un sujet de société|ein gesellschaftliches Thema
controversé|umstritten
contesté|angefochten, umstritten
légitime|berechtigt
injuste|ungerecht
juste|gerecht, richtig
choquant|schockierend
scandaleux|skandalös
absurde|absurd
paradoxal|widersprüchlich, paradox
cohérent|stimmig
contradictoire|widersprüchlich
logique|logisch
évident|offensichtlich
exagéré|übertrieben
réaliste|realistisch
utopique|utopisch
réalisable|machbar
inefficace|unwirksam
avantageux|vorteilhaft
nuisible|schädlich
essentiel|wesentlich
négligeable|unbedeutend
urgent|dringend
complexe|vielschichtig
délicat|heikel
tirer une conclusion|einen Schluss ziehen
aboutir à|führen zu, münden in
faire le point sur|Bilanz ziehen über
à mon sens|meines Erachtens
selon moi|meiner Meinung nach
en ce qui me concerne|was mich betrifft
personnellement|persönlich
à première vue|auf den ersten Blick
tout bien considéré|alles in allem betrachtet
une argumentation|eine Argumentation
un aspect|ein Aspekt
une distinction|eine Unterscheidung
remettre en cause|infrage stellen (Synonym: remettre en question)
aller à l’encontre de|im Widerspruch stehen zu
être bien vu|gern gesehen sein
prioritaire|vorrangig
déterminant|entscheidend
concluant|überzeugend, schlüssig
inacceptable|unannehmbar
`,
  },
  {
    id: 'liaison',
    title: 'Verbindungswörter',
    themes: ['liaison'],
    lines: `
d’abord|zuerst
premièrement|erstens
deuxièmement|zweitens
ensuite|danach
puis|dann
enfin|schliesslich
finalement|schliesslich, letztlich
pour commencer|zu Beginn
en second lieu|an zweiter Stelle
pour finir|zum Schluss
en conclusion|abschliessend
en somme|alles in allem
en résumé|zusammengefasst
bref|kurz gesagt
ainsi|so, auf diese Weise
donc|also
alors|dann, also
par conséquent|folglich
en conséquence|demzufolge
c’est pourquoi|deshalb
c’est la raison pour laquelle|aus diesem Grund
d’où|daher (vor einem Nomen)
si bien que|so dass
de sorte que|so dass
de manière à|um zu, so dass
à tel point que|so sehr, dass
car|denn
parce que|weil
puisque|da ja
comme|da, weil (am Satzanfang)
étant donné que|da, angesichts der Tatsache, dass
vu que|da, weil
en raison de|aufgrund von
à cause de|wegen (negativ)
grâce à|dank
à force de|durch ständiges
sous l’effet de|unter der Wirkung von
compte tenu de|unter Berücksichtigung von
d’autant plus que|umso mehr, als
mais|aber
pourtant|dennoch
cependant|jedoch
or|nun aber
tandis que|während (Gegensatz)
alors que|während, obwohl
au contraire|im Gegenteil
par contre|dagegen (eher mündlich)
d’un autre côté|andererseits
à l’opposé de|im Gegensatz zu
au lieu de|anstatt
malgré|trotz
en dépit de|trotz (gehoben)
bien que|obwohl (mit Subjonctif)
quoique|obwohl (mit Subjonctif, gehoben)
même si|auch wenn
quand même|trotzdem
tout de même|immerhin, trotzdem
il n’empêche que|trotzdem
avoir beau|noch so sehr (mit Infinitiv)
pour que|damit (mit Subjonctif)
afin de|um zu
afin que|damit (mit Subjonctif, gehoben)
dans le but de|mit dem Ziel zu
en vue de|im Hinblick auf
de peur de|aus Angst zu
de crainte que|aus Furcht, dass (mit Subjonctif)
si|wenn, falls, ob
à condition que|unter der Bedingung, dass (mit Subjonctif)
pourvu que|vorausgesetzt, dass (am Satzanfang: hoffentlich)
à moins que|es sei denn (mit Subjonctif)
au cas où|falls (mit Conditionnel)
en cas de|im Fall von
sinon|sonst
sauf si|ausser wenn
de plus|zudem
également|ebenfalls
aussi|auch
non seulement … mais aussi|nicht nur …, sondern auch
ni … ni|weder … noch
soit … soit|entweder … oder
c’est-à-dire|das heisst
autrement dit|anders gesagt
en d’autres termes|mit anderen Worten
par exemple|zum Beispiel
entre autres|unter anderem
tel que|wie zum Beispiel
en effet|nämlich, tatsächlich
en fait|eigentlich, in Wirklichkeit
au fond|im Grunde
d’après|laut, gemäss
à ce propos|in diesem Zusammenhang
à cet égard|in dieser Hinsicht
au sujet de|über, betreffend
pour ma part|ich für meinen Teil
dès lors que|sobald, sofern
au fil de|im Laufe von
`,
  },
  {
    id: 'temps',
    title: 'Zeit und Häufigkeit',
    themes: [],
    lines: `
hier|gestern
avant-hier|vorgestern
demain|morgen
après-demain|übermorgen
la veille|am Vortag
l’avant-veille|zwei Tage davor
le lendemain|am Tag danach
le surlendemain|zwei Tage danach
aujourd’hui|heute
ce jour-là|an jenem Tag
en ce moment|im Moment
à présent|jetzt
maintenant|jetzt (Alltagswort)
récemment|kürzlich
dernièrement|in letzter Zeit
bientôt|bald
tout de suite|sofort
aussitôt|sofort, sogleich
immédiatement|unverzüglich
tout à l’heure|gleich, vorhin
tôt ou tard|früher oder später
plus tard|später
auparavant|zuvor
jusqu’à présent|bis jetzt
à partir de|ab
dès|schon ab, gleich ab
dès que|sobald
tant que|solange
une fois que|wenn einmal, sobald
avant de|bevor (mit Infinitiv)
avant que|bevor (mit Subjonctif)
après que|nachdem (mit Indikativ)
jusqu’à ce que|bis (mit Subjonctif)
pendant que|während (gleichzeitig)
au moment où|in dem Moment, als
depuis|seit
il y a|vor (Zeit), es gibt
pendant|während (mit Nomen)
d’ici demain|bis morgen
au bout de|nach (Ablauf von)
au cours de|im Verlauf von
en l’espace de|innerhalb von
à long terme|langfristig
à court terme|kurzfristig
à l’avenir|in Zukunft
dorénavant|von nun an
du jour au lendemain|von heute auf morgen
toujours|immer, immer noch
souvent|oft
parfois|manchmal
rarement|selten
jamais|nie, je
de temps à autre|ab und zu
régulièrement|regelmässig
constamment|ständig
sans cesse|unaufhörlich
chaque jour|jeden Tag
tous les deux jours|jeden zweiten Tag
un lundi sur deux|jeden zweiten Montag
une fois par semaine|einmal pro Woche
quotidiennement|täglich
hebdomadaire|wöchentlich
annuel|jährlich
permanent|dauernd
provisoire|vorläufig
durer|dauern
la durée|die Dauer
commencer par|beginnen mit
à l’improviste|unerwartet
en avance|zu früh, verfrüht
à l’heure|pünktlich
soudain|plötzlich
petit à petit|nach und nach
d’un moment à l’autre|jeden Augenblick
`,
  },
  {
    id: 'effets',
    title: 'Entwicklung, Mengen und Zahlen',
    themes: ['effets', 'chiffres'],
    lines: `
augmenter|steigen, erhöhen
diminuer|abnehmen, verringern
baisser|sinken, senken
croître|wachsen
s’accroître|zunehmen
une diminution|eine Abnahme
une réduction|eine Verringerung
une progression|ein Zuwachs, Fortschreiten
un recul|ein Rückgang
reculer|zurückgehen
stagner|stagnieren
se développer|sich entwickeln
s’étendre|sich ausdehnen
se répandre|sich verbreiten
se multiplier|sich vervielfachen
tripler|verdreifachen, sich verdreifachen
atteindre|erreichen
varier|schwanken, variieren
passer de … à|von … auf … steigen oder sinken
se dégrader|sich verschlechtern
empirer|schlimmer werden
se détériorer|sich verschlechtern (Zustand)
améliorer|verbessern
une amélioration|eine Verbesserung
transformer|umwandeln
une transformation|eine Umwandlung
modifier|ändern
un changement|eine Änderung
provoquer|auslösen
causer|verursachen
une cause|eine Ursache
être à l’origine de|die Ursache sein für
un effet|eine Wirkung
un impact|eine Auswirkung
avoir une influence sur|Einfluss haben auf
avoir des répercussions sur|Auswirkungen haben auf
engendrer|hervorbringen
produire|erzeugen, produzieren
permettre de|ermöglichen
aider à|helfen zu
gêner|stören
perturber|durcheinanderbringen, stören
détruire|zerstören
la destruction|die Zerstörung
menacer de|drohen zu
limiter|begrenzen
une hausse importante|ein deutlicher Anstieg
une légère baisse|ein leichter Rückgang
un pourcentage|ein Prozentsatz
pour cent|Prozent
un chiffre|eine Zahl, Ziffer
un nombre|eine Zahl, Anzahl
une quantité|eine Menge
une statistique|eine Statistik
les données|die Daten
un graphique|ein Diagramm
une dizaine|etwa zehn
une centaine|etwa hundert
un millier|etwa tausend
des milliers de|Tausende von
un million|eine Million
un milliard|eine Milliarde
les trois quarts|drei Viertel
le double|das Doppelte
la plupart du temps|meistens
la minorité|die Minderheit (Anteil)
une partie de|ein Teil von
l’ensemble de|die Gesamtheit von
au total|insgesamt
au moins|mindestens
au maximum|höchstens
à peu près|ungefähr
plus ou moins|mehr oder weniger
de plus en plus|immer mehr
de moins en moins|immer weniger
autant de|ebenso viel, viele
par rapport à|im Vergleich zu
comparer|vergleichen
supérieur à|höher als
inférieur à|tiefer als
équivalent à|gleichwertig mit
selon une étude|laut einer Studie
interroger|befragen
une personne interrogée|ein Befragter
un tableau comparatif|eine Vergleichstabelle
nettement|deutlich
significativement|signifikant
la stabilité|die Stabilität
la durée de vie|die Lebensdauer
un suivi|eine Betreuung, eine Weiterverfolgung
`,
  },
  {
    id: 'verbes',
    title: 'Genaue Verben und passende Nomen',
    themes: ['verbes', 'kollok'],
    lines: `
obtenir|erhalten, erreichen
l’obtention|der Erhalt
recevoir|bekommen
la réception|der Empfang
acheter|kaufen
choisir|auswählen
le choix|die Wahl
créer|schaffen
construire|bauen
la construction|der Bau
produire un effet|eine Wirkung erzielen
organiser|organisieren
l’organisation|die Organisation
préparer|vorbereiten
la préparation|die Vorbereitung
réaliser|verwirklichen, bemerken
la réalisation|die Verwirklichung
développer|entwickeln, ausbauen
le développement|die Entwicklung
utiliser|benutzen
l’utilisation|die Benutzung
employer|verwenden, beschäftigen
se servir de|verwenden
fournir|liefern, bereitstellen
distribuer|verteilen
la distribution|die Verteilung
occuper|besetzen, beschäftigen
remplir|füllen, ausfüllen
ajouter|hinzufügen
enlever|wegnehmen
ôter|wegnehmen (gehoben)
supprimer un poste|eine Stelle streichen
la suppression|die Abschaffung
interrompre|unterbrechen
une interruption|eine Unterbrechung
cesser|aufhören
poursuivre|fortsetzen, verfolgen
la poursuite|die Fortsetzung, Verfolgung
reprendre|wieder aufnehmen
lancer un projet|ein Projekt starten
le lancement|die Einführung, der Start
mener une enquête|eine Untersuchung durchführen
mener à bien|erfolgreich zu Ende führen
échanger des idées|Ideen austauschen
réagir|reagieren
la réaction|die Reaktion
répondre à un besoin|ein Bedürfnis erfüllen
refuser|ablehnen
le refus|die Ablehnung
accepter|annehmen
l’acceptation|die Annahme
promettre|versprechen
une promesse|ein Versprechen
tenir une promesse|ein Versprechen halten
décider|entscheiden
une décision|eine Entscheidung
hésiter|zögern
l’hésitation|das Zögern
oser|wagen
essayer|versuchen
une tentative|ein Versuch
tenter de|versuchen zu
réussir à|es schaffen zu
parvenir à|gelingen zu, erreichen
un échec|ein Misserfolg
se rendre compte de|sich bewusst werden, bemerken
s’apercevoir de|bemerken
remarquer|bemerken
deviner|erraten
imaginer|sich vorstellen
supposer|vermuten
ignorer|nicht wissen, ignorieren
oublier|vergessen
se souvenir de|sich erinnern an
se rappeler|sich erinnern an (ohne Präposition)
rappeler à quelqu’un|jemanden erinnern
s’habituer à|sich gewöhnen an
une habitude|eine Gewohnheit
se méfier de|misstrauen
se moquer de|sich lustig machen über
faire confiance à|vertrauen
prendre soin de|sorgen für
prendre plaisir à|Freude haben an
prendre le temps de|sich die Zeit nehmen zu
avoir l’occasion de|die Gelegenheit haben zu
avoir du mal à|Mühe haben zu
avoir intérêt à|gut daran tun zu
avoir l’intention de|die Absicht haben zu
avoir envie de|Lust haben auf
avoir besoin de|brauchen
avoir hâte de|es kaum erwarten können zu
faire l’objet de|Gegenstand sein von
faire appel à|beiziehen, sich wenden an
faire semblant de|so tun, als ob
mettre en cause|beschuldigen, infrage stellen
mettre en valeur|hervorheben, zur Geltung bringen
mettre au courant|informieren
passer inaperçu|unbemerkt bleiben
rendre visite à|besuchen (Person)
rendre compte de|berichten über
tenir à|Wert legen auf
tomber d’accord|sich einig werden
valoir la peine|sich lohnen
manquer à quelqu’un|jemandem fehlen
disposer de|verfügen über
subir|erleiden
souffrir de|leiden unter
surmonter|überwinden
appliquer|anwenden
équiper|ausstatten
éliminer|beseitigen
bloquer|blockieren
détourner|umleiten, zweckentfremden
masquer|verdecken
cacher|verstecken
enfermer|einsperren
enterrer|vergraben, beerdigen
libérer|befreien
mêler|vermischen
mobiliser|mobilisieren
sélectionner|auswählen
symboliser|symbolisieren
tolérer|dulden
valider|bestätigen, für gültig erklären
véhiculer|vermitteln, verbreiten
rivaliser avec|mithalten mit
durcir|verschärfen
se tourner vers|sich zuwenden
s’attacher à|sich bemühen, Wert legen auf
s’adresser à|sich wenden an
se contenter de|sich begnügen mit
`,
  },
  {
    id: 'nuances',
    title: 'Adverbien, Grade und Eigenschaften',
    themes: ['nuances'],
    lines: `
très|sehr
trop|zu viel, zu sehr
assez|genug, ziemlich
presque|fast
à moitié|halb
entièrement|ganz, vollständig
complètement|vollständig
totalement|völlig
partiellement|teilweise
particulièrement|besonders
surtout|vor allem
principalement|hauptsächlich
essentiellement|im Wesentlichen
uniquement|einzig
seulement|nur
simplement|einfach
même|sogar
vraiment|wirklich
réellement|tatsächlich
certainement|sicherlich
sûrement|bestimmt
probablement|wahrscheinlich
peut-être|vielleicht
apparemment|anscheinend
évidemment|selbstverständlich
malheureusement|leider
heureusement|glücklicherweise
facilement|leicht
difficilement|schwer, kaum
rapidement|schnell
lentement|langsam
brusquement|jäh, plötzlich
discrètement|unauffällig
volontairement|absichtlich
involontairement|unabsichtlich
exprès|absichtlich (Alltagswort)
par hasard|zufällig
à tort|zu Unrecht
à juste titre|zu Recht
en général|im Allgemeinen
généralement|normalerweise
habituellement|üblicherweise
exceptionnellement|ausnahmsweise
relativement|verhältnismässig
extrêmement|äusserst
énormément|enorm
peu|wenig
un peu|ein wenig
beaucoup|viel
tellement|so sehr
tant|so sehr (gehoben)
ailleurs|anderswo
partout|überall
quelque part|irgendwo
nulle part|nirgends
ensemble|zusammen
séparément|getrennt
directement|direkt
mieux|besser (Adverb)
pire|schlimmer
meilleur|besser (Adjektiv)
important|wichtig, beträchtlich
considérable|beträchtlich
énorme|riesig
minuscule|winzig
large|breit
étroit|eng, schmal
profond|tief
léger|leicht
lourd|schwer (Gewicht)
solide|stabil
fragile|zerbrechlich
dur|hart
mou|weich, schlaff
vif|lebhaft
fort|stark
faible|schwach
plein|voll
vide|leer
propre|sauber, eigen
sale|schmutzig
rare|selten (Adjektiv)
courant|geläufig, üblich
habituel|gewohnt
étrange|seltsam
bizarre|merkwürdig
unique|einzigartig
semblable|ähnlich
pareil|gleich
différent|verschieden
divers|verschiedenartig
varié|abwechslungsreich
commun|gemeinsam
privé|privat
public|öffentlich
actuel|heutig, aktuell
récent|neueren Datums
moderne|modern
agréable|angenehm
désagréable|unangenehm
pénible|mühsam
amusant|lustig
ennuyeux|langweilig
intéressant|interessant
passionnant|spannend
utile|nützlich
pratique|praktisch
nécessaire|nötig
suffisant|ausreichend
insuffisant|ungenügend
possible|möglich
impossible|unmöglich
prêt à|bereit zu
capable de|fähig zu
incapable de|unfähig zu
responsable de|verantwortlich für
fier de|stolz auf
conscient de|sich bewusst
satisfait de|zufrieden mit
véritable|echt
spécifique|spezifisch
systématique|systematisch
persistant|anhaltend
incessant|unaufhörlich
désastreux|verheerend
aléatoire|zufällig
abstrait|abstrakt
banal|alltäglich, banal
inadapté|ungeeignet
incomplet|unvollständig
incompréhensible|unverständlich
détaillé|ausführlich
dépassé|überholt, veraltet
osé|gewagt
ludique|spielerisch
flexible|flexibel
informel|informell, zwanglos
réfractaire à|abgeneigt gegen
fermement|entschieden
`,
  },
  {
    id: 'lettre',
    title: 'Briefe, Reklamationen und Formalitäten',
    themes: ['lettre'],
    lines: `
une lettre|ein Brief
un courrier|ein Schreiben, die Post
une enveloppe|ein Briefumschlag
un timbre|eine Briefmarke
l’expéditeur|der Absender
une signature|eine Unterschrift
signer|unterschreiben
joindre un document|ein Dokument beilegen
adresser une demande|einen Antrag richten
une demande|ein Antrag, eine Bitte
faire une demande|einen Antrag stellen
un renseignement|eine Auskunft
se renseigner|sich erkundigen
informer|informieren
prier quelqu’un de|jemanden bitten zu
se permettre de|sich erlauben zu
souhaiter|wünschen
remercier|danken
s’excuser|sich entschuldigen
des excuses|eine Entschuldigung
présenter ses excuses|sich entschuldigen (förmlich)
le mécontentement|die Unzufriedenheit
mécontent|unzufrieden
protester|protestieren
une protestation|ein Protest
un désagrément|eine Unannehmlichkeit
un préjudice|ein Schaden (rechtlich)
un défaut de fabrication|ein Herstellungsfehler
défectueux|mangelhaft, defekt
abîmé|beschädigt
endommager|beschädigen
un produit de remplacement|ein Ersatzprodukt
un service après-vente|ein Kundendienst
un reçu|eine Quittung
un formulaire|ein Formular
remplir un formulaire|ein Formular ausfüllen
une attestation|eine Bestätigung
un certificat|ein Zeugnis, Zertifikat
une inscription|eine Anmeldung
une assurance|eine Versicherung
un justificatif|ein Beleg
une date limite|ein Stichtag
prolonger|verlängern
reporter|verschieben (Termin)
confirmer|bestätigen
une confirmation|eine Bestätigung (Antwort)
une réponse favorable|eine positive Antwort
examiner une demande|einen Antrag prüfen
donner suite à|einer Sache nachgehen
suite à|im Anschluss an, aufgrund
à l’attention de|zuhanden von
au nom de|im Namen von
à la suite de|infolge von
à compter de|ab (Datum, förmlich)
en réponse à|als Antwort auf
dans l’attente de|in Erwartung von
cordialement|freundliche Grüsse (halbformell)
sincères salutations|freundliche Grüsse
un habitant concerné|ein betroffener Einwohner
au plus vite|so rasch wie möglich
à ce sujet|diesbezüglich
réexaminer|nochmals prüfen
revenir sur une décision|einen Entscheid rückgängig machen
un porte-parole|ein Sprecher
une signature électronique|eine elektronische Unterschrift
par écrit|schriftlich
de vive voix|mündlich, persönlich
`,
  },
  {
    id: 'document',
    title: 'Texte und Tondokumente beschreiben',
    themes: [],
    lines: `
un document|ein Dokument
un extrait|ein Auszug
un titre|ein Titel
un sous-titre|ein Untertitel
le chapeau d’un article|der Vorspann eines Artikels
une introduction|eine Einleitung
un développement|ein Hauptteil
une conclusion|ein Schluss
un thème|ein Thema
traiter de|handeln von
porter sur|sich beziehen auf, handeln von
évoquer|erwähnen, ansprechen
décrire|beschreiben
une description|eine Beschreibung
présenter|vorstellen
dénoncer un problème|ein Problem anprangern
critiquer|kritisieren
l’auteur du texte|der Verfasser des Textes
l’idée principale|die Hauptaussage
une idée secondaire|ein Nebengedanke
le ton|der Ton
ironique|ironisch
critique|kritisch
neutre|neutral
informatif|informierend
argumentatif|argumentierend
un témoin interrogé|ein befragter Zeuge
un entretien|ein Interview, Gespräch
un interviewé|ein Interviewter
citer|zitieren
une citation|ein Zitat
faire allusion à|anspielen auf
faire référence à|sich beziehen auf
il est question de|es geht um
signifier|bedeuten
vouloir dire|heissen, meinen
le sens|der Sinn, die Richtung
une définition|eine Definition
un synonyme|ein Synonym
un contraire|ein Gegenteil
un malentendu fréquent|ein häufiges Missverständnis
une affirmation|eine Aussage, Behauptung
vrai ou faux|richtig oder falsch
cocher|ankreuzen
associer|zuordnen
relier|verbinden
reformuler|umformulieren
une consigne|eine Anweisung
un brouillon|ein Entwurf
un plan|eine Gliederung
une transition|ein Übergang
un lien logique|eine logische Verbindung
un public visé|ein Zielpublikum
un tour de parole|ein Redebeitrag
un exposé|ein Vortrag
une question ouverte|eine offene Frage
sous-entendu|mitgemeint, unausgesprochen
approuver l’avis de|der Meinung von … zustimmen
émettre des réserves|Vorbehalte äussern
tirer la sonnette d’alarme|Alarm schlagen
d’après l’auteur|laut dem Verfasser
à travers cet exemple|anhand dieses Beispiels
une synthèse|eine Zusammenfassung
une nuance|eine Nuance, ein feiner Unterschied
l’originalité|die Originalität
un déclic|ein Aha-Erlebnis
une confusion|eine Verwechslung, ein Durcheinander
`,
  },
  {
    id: 'idiomes',
    title: 'Redewendungen und Umgangssprache',
    themes: ['idiomes'],
    lines: `
un truc|ein Ding (umgangssprachlich)
un boulot|ein Job (umgangssprachlich)
bosser|arbeiten (umgangssprachlich)
le fric|die Kohle, das Geld (umgangssprachlich)
un mec|ein Typ (umgangssprachlich)
un gamin|ein Kind (umgangssprachlich)
un bouquin|ein Buch (umgangssprachlich)
une bagnole|ein Auto (umgangssprachlich)
la flemme|die Unlust (umgangssprachlich)
rigoler|lachen, Spass haben (umgangssprachlich)
se planter|sich irren (umgangssprachlich)
galérer|sich abmühen (umgangssprachlich)
être crevé|völlig erschöpft sein (umgangssprachlich)
c’est nul|das ist schlecht (umgangssprachlich)
avoir raison|recht haben
avoir tort|unrecht haben
avoir de la chance|Glück haben
avoir le temps de|Zeit haben zu
avoir l’habitude de|gewohnt sein zu
en avoir assez|genug davon haben
en vouloir à quelqu’un|jemandem böse sein
s’en sortir|es schaffen, davonkommen
s’y connaître|sich auskennen
s’y prendre bien|es geschickt anstellen
ça m’est égal|das ist mir egal
ça tombe bien|das trifft sich gut
ça suffit|das reicht
tant mieux|umso besser
tant pis|Pech, macht nichts
à quoi bon|wozu auch
peu importe|egal
bien entendu|selbstverständlich (Wendung)
bon gré mal gré|wohl oder übel
au pied de la lettre|wortwörtlich
prendre au sérieux|ernst nehmen
prendre du recul|Abstand gewinnen
sauter aux yeux|ins Auge springen
tirer les leçons de|die Lehren ziehen aus
être au bout du rouleau|am Ende seiner Kräfte sein
mettre de l’eau dans son vin|zurückstecken, Kompromisse machen
avoir le dernier mot|das letzte Wort haben
avoir la tête sur les épaules|vernünftig sein
garder la tête froide|einen kühlen Kopf bewahren
jeter l’argent par les fenêtres|Geld zum Fenster hinauswerfen
joindre les deux bouts|finanziell über die Runden kommen
tourner la page|einen Schlussstrich ziehen
faire la grasse matinée|ausschlafen
faire la tête|schmollen
faire des pieds et des mains|alle Hebel in Bewegung setzen
perdre pied|den Boden unter den Füssen verlieren
casser les pieds à quelqu’un|jemandem auf die Nerven gehen
il pleut des cordes|es regnet in Strömen
chercher midi à quatorze heures|die Dinge unnötig kompliziert machen
vendre la peau de l’ours|den Tag vor dem Abend loben
c’est la goutte d’eau qui fait déborder le vase|das bringt das Fass zum Überlaufen
ne pas mâcher ses mots|kein Blatt vor den Mund nehmen
se mettre d’accord|sich einigen
tomber à l’eau|ins Wasser fallen (Plan)
avoir plus d’une corde à son arc|mehrere Eisen im Feuer haben
prendre quelqu’un de court|jemanden überrumpeln
à deux pas|ganz in der Nähe
à tour de rôle|abwechselnd, der Reihe nach
`,
  },
]

export const wordsOf = (theme: WordTheme): Gloss[] =>
  theme.lines
    .trim()
    .split('\n')
    .map((line) => {
      const [fr, de] = line.split('|')
      return { fr, de }
    })

export const allWords = wordThemes.flatMap(wordsOf)
