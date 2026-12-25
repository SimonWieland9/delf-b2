import { protectAll } from './build'
import type { Encounter, IllnessId, JobId } from './types'
import type { Text } from '../../i18n'

type Row = [who: string, voice: 'julie' | 'marc' | 'paul', line: string, options: [string, string, string], why: string]

/**
 * Begegnungen auf dem Spaziergang mit Cerise, drei pro Runde. Die Kennung ist die Position: nur anhängen.
 * Ein Stern kennzeichnet falsches Französisch, siehe `Beat`. Falsch ist eine Antwort nur aus einem Grund, den die Erklärung nennt: Grammatik, Anrede oder Widerspruch zum Gesagten.
 */
const rows: Row[] = [
  ['Une promeneuse', 'julie', 'Oh, qu’elle est mignonne ! Elle a quel âge ?', ['Elle a trois ans.', '*Elle est trois ans.', '*Elle a trois années vieille.'], 'Alter steht im Französischen mit «avoir»: «elle a trois ans».'],
  ['Un joggeur', 'marc', 'Excusez-moi, ça vous dérange si je passe ?', ['Pas du tout, allez-y !', 'Oui, pas du tout, allez-y !', 'Pas du tout, vas-y !'], 'Auf «ça vous dérange ?» heisst die höfliche Einladung «pas du tout». Und er siezt dich, also «allez-y».'],
  ['Une petite fille', 'julie', 'Madame, je peux la caresser ?', ['Bien sûr, mais doucement, d’accord ?', 'Bien sûr, mais soyez douce, Madame.', 'Bien sûr, mais elle mord toujours.'], 'Ein Kind duzt man. Und wenn sie immer beisst, passt «bien sûr» nicht.'],
  ['Un touriste', 'marc', 'Pardon, vous savez où se trouve la gare ?', ['Oui, c’est tout droit, puis à gauche.', 'Oui, il se trouve tout droit, puis à gauche.', 'Non, c’est tout droit, puis à gauche.'], '«La gare» ist weiblich, «il» passt also nicht. Und nach «non» folgt keine Wegbeschreibung.'],
  ['Une voisine', 'julie', 'Vous sortez même par ce temps ? Quel courage !', ['Il faut bien, elle ne sait pas attendre.', '*Il faut bien, elle ne sait pas attends.', '*Il faut bien qu’elle ne sait pas attendre.'], 'Nach «savoir» steht der Infinitiv. «Il faut bien que» würde den subjonctif verlangen und ergäbe hier keinen Sinn.'],
  ['Un monsieur âgé', 'paul', 'De mon temps, les chiens dormaient dehors, vous savez.', ['Ah bon ? Cerise, elle, dort dans le salon.', '*Ah bon ? Cerise, lui, dort dans le salon.', 'Ah bon ? Cerise, elle, dormait dans le salon demain.'], 'Cerise ist weiblich: «elle». Und zu «demain» passt kein imparfait.'],
  ['Une maman pressée', 'julie', 'Vous n’auriez pas vu un petit garçon avec un bonnet vert ?', ['Si, il vient de passer par là.', '*Si, il est venu de passer par là.', '*Si, il vient à passer par là.'], 'Auf eine verneinte Frage widerspricht man mit «si». «Gerade eben» heisst «venir de».'],
  ['Un livreur', 'marc', 'Le numéro douze, c’est bien ici ?', ['Non, c’est l’immeuble d’en face.', '*Non, c’est l’immeuble en face de.', 'Oui, c’est l’immeuble d’en face.'], '«D’en face» steht ohne Ergänzung. Und «oui» widerspricht dem Haus gegenüber.'],
  ['Une étudiante', 'julie', 'Bonjour, vous auriez deux minutes pour un sondage sur les transports ?', ['Volontiers, si ça ne dure pas trop longtemps.', '*Volontiers, si ça ne durera pas trop longtemps.', '*Volontiers, si ça ne durerait pas trop longtemps.'], 'Nach «si» (falls) steht das présent, nie futur oder conditionnel.'],
  ['Un jardinier', 'paul', 'Attention, la pelouse vient d’être semée !', ['Oh, pardon, je n’avais pas vu le panneau.', '*Oh, pardon, je n’avais pas vue le panneau.', '*Oh, pardon, je n’ai pas voir le panneau.'], 'Das Partizip mit «avoir» bleibt unverändert, wenn das Objekt danach steht.'],
  ['Une amie', 'julie', 'Salut ! Ça fait longtemps ! Tu deviens quoi ?', ['Je prépare un examen de français !', 'Je deviens un examen de français !', 'Vous préparez un examen de français !'], '«Tu deviens quoi ?» heisst «Was machst du so?». Geantwortet wird mit dem, was du tust, in der Ich-Form.'],
  ['Un cycliste', 'marc', 'Vous pourriez tenir votre chien plus court, s’il vous plaît ?', ['Oui, excusez-moi, je le fais tout de suite.', 'Oui, excuse-moi, je le fais tout de suite.', '*Oui, je m’excuse vous, je le fais tout de suite.'], 'Er siezt dich, also «excusez-moi». Die dritte Form gibt es nicht.'],
  ['La boulangère', 'julie', 'Il ne me reste plus qu’une baguette. Vous la prenez ?', ['Oui, je la prends, merci.', '*Oui, je le prends, merci.', '*Oui, j’en la prends, merci.'], '«Une baguette» ist weiblich und hier ganz bestimmt: «la».'],
  ['Un voisin', 'paul', 'Vous avez pensé à la réunion de demain ?', ['Oui, j’y ai pensé, je viendrai.', '*Oui, j’en ai pensé, je viendrai.', '*Oui, je l’ai pensé, je viendrai.'], '«Penser à qqch» wird zu «y penser».'],
  ['Une dame avec un chat', 'julie', 'Votre chienne aime les chats, j’espère ?', ['Elle les adore, surtout de loin.', '*Elle leur adore, surtout de loin.', '*Elle les adorent, surtout de loin.'], '«Adorer qqn» hat ein direktes Objekt: «les». Das Verb richtet sich nach «elle».'],
  ['Un musicien de rue', 'marc', 'Une chanson pour vous et votre chien ! Vous avez une préférence ?', ['Quelque chose de gai, s’il vous plaît.', '*Quelque chose gai, s’il vous plaît.', '*Quelque chose de gaie, s’il vous plaît.'], 'Nach «quelque chose» steht «de» und das Adjektiv in der männlichen Form.'],
  ['Une policière', 'julie', 'Bonjour, vous n’avez rien remarqué d’inhabituel ce matin ?', ['Non, je n’ai vu personne.', '*Non, je n’ai personne vu.', '*Non, je n’ai pas vu personne.'], '«Personne» steht nach dem Partizip, anders als «rien», und ohne «pas».'],
  ['Un enfant', 'julie', 'Pourquoi elle s’appelle Cerise ?', ['Parce qu’elle en a mangé une le premier jour.', '*Parce qu’elle a mangé en une le premier jour.', 'Pourquoi elle en a mangé une le premier jour.'], 'Auf «pourquoi» antwortet man mit «parce que». «En» steht vor dem Hilfsverb.'],
  ['Une collègue', 'julie', 'Si on allait boire un café après la promenade ?', ['Avec plaisir, j’ai justement une heure devant moi.', 'Avec plaisir, j’ai justement une heure derrière moi.', 'Avec plaisir, je n’ai malheureusement pas le temps.'], '«Avoir du temps devant soi» heisst Zeit haben. Die dritte Antwort widerspricht sich.'],
  ['Le facteur', 'marc', 'Il y a un recommandé pour vous. Vous pouvez signer ici ?', ['Bien sûr. Vous auriez un stylo ?', '*Bien sûr. Vous seriez un stylo ?', 'Bien sûr. Vous aurez eu un stylo ?'], 'Höflich bitten geht mit dem conditionnel von «avoir»: «vous auriez».'],
  ['Un ancien camarade', 'marc', 'Ça alors ! Tu n’as pas changé !', ['Toi non plus ! Qu’est-ce que tu fais ici ?', 'Toi aussi ! Qu’est-ce que tu fais ici ?', 'Vous non plus ! Qu’est-ce que tu fais ici ?'], 'Einer verneinten Aussage stimmt man mit «non plus» zu. Und beim Du bleiben.'],
  ['Une bénévole', 'julie', 'Nous cherchons des gens pour nettoyer la rivière samedi. Ça vous tente ?', ['Oui, à condition que je puisse venir avec mon chien.', '*Oui, à condition que je peux venir avec mon chien.', '*Oui, à condition que je pourrai venir avec mon chien.'], 'Nach «à condition que» steht der subjonctif: «je puisse».'],
  ['Un promeneur', 'paul', 'Vous croyez qu’il va pleuvoir ?', ['Je ne crois pas qu’il pleuve avant ce soir.', 'Je ne crois pas qu’il pleure avant ce soir.', '*Je ne crois pas qu’il pleuvra pas avant ce soir.'], 'Nach «je ne crois pas que» steht der subjonctif «pleuve». «Pleure» kommt von «pleurer», weinen.'],
  ['Une vendeuse de fleurs', 'julie', 'Ces roses sentent bon, n’est-ce pas ?', ['Oui, elles sentent très bon.', '*Oui, elles sentent très bonnes.', 'Oui, elles se sentent très bon.'], '«Sentir bon» ist eine feste Wendung, «bon» bleibt unverändert. «Se sentir» heisst sich fühlen.'],
  ['Un maître de chien', 'paul', 'Le mien n’obéit jamais. Et le vôtre ?', ['La mienne non plus, sauf quand il y a un biscuit.', 'La mienne aussi, sauf quand il y a un biscuit.', '*Le mienne non plus, sauf quand il y a un biscuit.'], 'Cerise ist weiblich: «la mienne». Nach «ne … jamais» stimmt man mit «non plus» zu.'],
  ['Une photographe', 'julie', 'Je peux prendre votre chienne en photo ? Elle est superbe !', ['Oui, mais dépêchez-vous, elle ne tient pas en place.', '*Oui, mais dépêchez, elle ne tient pas en place.', 'Oui, mais dépêche-toi, elle ne tient pas en place.'], '«Se dépêcher» braucht das Pronomen, und die Fotografin siezt dich.'],
  ['Un homme au téléphone', 'marc', 'Excusez-moi, quelle est cette rue ? On m’attend et je suis perdu.', ['C’est la rue dont l’entrée est là-bas, la rue du Port.', '*C’est la rue que l’entrée est là-bas, la rue du Port.', '*C’est la rue qui l’entrée est là-bas, la rue du Port.'], '«L’entrée de la rue»: Das «de» steckt im Relativpronomen «dont».'],
  ['Une retraitée', 'julie', 'Mon mari et moi, nous marchons une heure par jour depuis notre retraite.', ['Bravo ! Il faudrait que j’en fasse autant.', '*Bravo ! Il faudrait que j’en fais autant.', '*Bravo ! Il faudrait que j’en ferais autant.'], 'Nach «il faudrait que» steht der subjonctif: «je fasse».'],
  ['Un pêcheur', 'paul', 'Chut ! Votre chien fait peur aux poissons !', ['Désolée, je m’en vais avant qu’elle ne saute à l’eau.', 'Désolée, je m’en vais avant qu’elle ne saute pas à l’eau.', 'Désolée, je m’en vais après qu’elle ne saute à l’eau.'], '«Avant que» steht mit subjonctif, das «ne» davor ist nur Zierde und verneint nichts. Mit «pas» wird der Satz sinnlos.'],
  ['Une voisine', 'julie', 'Vous avez l’air en forme ! Quel est votre secret ?', ['C’est grâce à Cerise : elle me fait marcher tous les jours.', '*C’est à cause de Cerise : elle me fait marche tous les jours.', '*C’est grâce de Cerise : elle me fait marcher tous les jours.'], 'Für etwas Gutes sagt man «grâce à». Nach «faire» steht der Infinitiv.'],
]

export const encounters: Encounter[] = protectAll(rows).map(([who, voice, line, options, why], index) => ({ id: `r-${index + 1}`, who, voice, line, options, why }))

interface Job {
  id: JobId
  fr: string
  de: string
  /** Titel für die männliche Figur, falls er anders lautet */
  man?: { fr: string; de: string }
  text: Text
}

/** Berufe zur Auswahl. Der Titel ist Lernstoff und bleibt französisch. */
export const jobs: Job[] = [
  { id: 'enseignante', fr: 'l’enseignante', de: 'die Lehrerin', man: { fr: 'l’enseignant', de: 'der Lehrer' }, text: 'Elterngespräche, Ausflüge und ein Streit um Handys' },
  { id: 'vendeuse', fr: 'la vendeuse', de: 'die Verkäuferin', man: { fr: 'le vendeur', de: 'der Verkäufer' }, text: 'Heikle Kundschaft, gute Beratung und die Frage nach dem Sonntag' },
  { id: 'infirmiere', fr: 'l’infirmière', de: 'die Pflegefachfrau', man: { fr: 'l’infirmier', de: 'der Pflegefachmann' }, text: 'Ängste nehmen, Übergaben verstehen, den Dienstplan retten' },
  { id: 'journaliste', fr: 'la journaliste', de: 'die Journalistin', man: { fr: 'le journaliste', de: 'der Journalist' }, text: 'Interviews, Schlagzeilen und falsche Nachrichten' },
  { id: 'hotel', fr: 'la réceptionniste', de: 'die Rezeptionistin', man: { fr: 'le réceptionniste', de: 'der Rezeptionist' }, text: 'Nächtliche Beschwerden, volle Häuser und fehlende Croissants' },
  { id: 'manager', fr: 'la manager', de: 'die Managerin', man: { fr: 'le manager', de: 'der Manager' }, text: 'Schwierige Gespräche, sinkende Verkäufe und die Frage nach dem Homeoffice' },
  { id: 'juriste', fr: 'la juriste', de: 'die Juristin', man: { fr: 'le juriste', de: 'der Jurist' }, text: 'Verträge verständlich erklären, Streit schlichten, geschickt verhandeln. Alle Fälle sind erfunden.' },
]

/** Berufsbezeichnung, die zur gewählten Figur passt */
export const jobTitle = (job: Job, body?: 'frau' | 'mann') => ((body === 'mann' && job.man) || { fr: job.fr, de: job.de })

export const illnessNames: Record<IllnessId, { fr: string; text: Text }> = {
  ventre: { fr: 'mal au ventre', text: 'Cerise hat Bauchweh und musste erbrechen' },
  patte: { fr: 'mal à la patte', text: 'Cerise hinkt und schont eine Pfote' },
  oreille: { fr: 'mal à l’oreille', text: 'Cerise kratzt sich ständig am Ohr' },
}
