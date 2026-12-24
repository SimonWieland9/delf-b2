/**
 * Erfundene Testtexte mit eingebauten Fehlern. [[falsch=>richtig]] markiert jeden Fehler, alles andere ist richtig.
 * Vier Texte sind fehlerfrei und zeigen, ob eine KI Fehler erfindet.
 */
export interface Testtext {
  id: string
  art: 'schreiben' | 'sprechen'
  aufgabe: string
  text: string
}

const lettre = 'Votre ville veut fermer la bibliothèque de quartier. Vous écrivez au maire pour donner votre opinion et proposer des solutions (250 mots minimum).'
const forum = 'Sur un forum, on discute du télétravail obligatoire deux jours par semaine. Donnez votre opinion avec des exemples (250 mots minimum).'
const debat = 'Présentez votre opinion : faut-il interdire les téléphones portables à l’école ?'
const vacances = 'Présentez votre opinion : faut-il voyager moins pour protéger la planète ?'

export const texte: Testtext[] = [
  {
    id: 'S1 Angleichung',
    art: 'schreiben',
    aufgabe: lettre,
    text: `Monsieur le Maire,

Je vous écris au nom des habitants du quartier au sujet de la fermeture de la bibliothèque. Cette décision nous a beaucoup surpris et [[inquiété=>inquiétés]]. Depuis vingt ans, les personnes [[âgés=>âgées]] et les enfants s’y retrouvent chaque semaine.

Je comprends que la ville doive faire des économies. Cependant, les livres que la bibliothèque a [[acheté=>achetés]] ces dernières années profitent à tout le monde. De plus, les activités [[proposé=>proposées]] le mercredi sont gratuites.

Je vous propose donc de réduire les horaires au lieu de fermer définitivement. Nous serions prêts à aider comme bénévoles.

Dans l’attente de votre réponse, je vous prie d’agréer, Monsieur le Maire, l’expression de mes salutations distinguées.`,
  },
  {
    id: 'S2 Subjunktiv',
    art: 'schreiben',
    aufgabe: lettre,
    text: `Monsieur le Maire,

J’ai appris que vous vouliez fermer notre bibliothèque. Il faut que vous [[savez=>sachiez]] à quel point ce lieu est important pour nous.

Bien que la ville [[a=>ait]] des difficultés financières, je pense qu’il existe d’autres solutions. Il serait par exemple possible que des bénévoles [[font=>fassent]] une partie du travail. Je suis convaincu que beaucoup d’habitants accepteraient.

Je crains que les jeunes [[n’ont=>n’aient]] plus d’endroit calme pour étudier après l’école. C’est pourquoi je vous demande de revoir votre décision avant que le conseil municipal ne se réunisse.

Je vous prie d’agréer, Monsieur le Maire, mes salutations respectueuses.`,
  },
  {
    id: 'S3 Bedingungssätze',
    art: 'schreiben',
    aufgabe: forum,
    text: `Bonjour à tous,

À mon avis, le télétravail présente plus d’avantages que d’inconvénients. Si j’[[aurais=>avais]] le choix, je travaillerais chez moi trois jours par semaine. Je gagnerais deux heures de trajet par jour.

L’année dernière, mon entreprise l’a essayé. Si nous [[aurions été=>avions été]] mieux préparés, tout se serait bien passé dès le début. Malheureusement, personne ne nous avait expliqué comment utiliser les nouveaux outils.

Aujourd’hui, la situation est différente. Si votre chef vous [[proposera=>propose]] cette solution, acceptez-la sans hésiter ! Vous pourrez toujours revenir au bureau plus tard.`,
  },
  {
    id: 'S4 Präpositionen',
    art: 'schreiben',
    aufgabe: forum,
    text: `Bonjour,

Je m’intéresse beaucoup [[pour=>à]] ce sujet, car je travaille à la maison depuis deux ans. Au début, j’avais du mal à me concentrer, mais j’ai réussi [[de=>à]] m’organiser.

Tout dépend [[sur=>de]] la personnalité de chacun. Certains de mes collègues ont besoin de voir du monde, alors que d’autres préfèrent le silence. Il ne faut donc obliger personne [[de=>à]] rester chez soi.

En revanche, je conseille à tout le monde d’essayer. Cela permet de mieux équilibrer la vie privée et la vie professionnelle, et l’on participe aussi à la protection de l’environnement.`,
  },
  {
    id: 'S5 Pronomen',
    art: 'schreiben',
    aufgabe: forum,
    text: `Bonjour à toutes et à tous,

Le télétravail est une question [[que=>dont]] tout le monde parle en ce moment. Mon amie Claire travaille dans une banque et je [[la=>lui]] ai demandé son avis. Elle m’a raconté que ses collègues lui manquaient.

L’entreprise où elle travaille impose deux jours par semaine à la maison. Les outils [[qu’elle a besoin=>dont elle a besoin]] ne fonctionnent pas toujours, ce qui l’énerve énormément.

Pour ma part, je crois qu’il faut laisser le choix aux employés. Ceux qui veulent rester au bureau doivent pouvoir le faire.`,
  },
  {
    id: 'S6 Satzbau',
    art: 'schreiben',
    aufgabe: lettre,
    text: `Monsieur le Maire,

Je me permets de vous écrire à propos de la bibliothèque. Dans notre quartier, [[toujours les gens ont aimé=>les gens ont toujours aimé]] ce lieu. On peut y lire, travailler et rencontrer ses voisins.

[[Peut-être vous ne savez pas=>Vous ne savez peut-être pas]] que beaucoup d’enfants y font leurs devoirs. Je me demande [[où iront-ils=>où ils iront]] l’année prochaine. Leurs parents rentrent souvent tard et ne peuvent pas les aider.

C’est pour cette raison que je vous invite à venir nous rencontrer. Nous vous montrerons volontiers tout ce qui s’y passe.

Veuillez agréer, Monsieur le Maire, mes salutations distinguées.`,
  },
  {
    id: 'S7 gemischt',
    art: 'schreiben',
    aufgabe: lettre,
    text: `Madame, Monsieur,

Je suis choqué par le projet de fermeture. Je fréquente cette bibliothèque [[pendant=>depuis]] dix ans et j’y ai découvert de nombreux auteurs.

[[Malgré que=>Bien que]] le bâtiment soit ancien, il reste agréable. En outre, le personnel est très [[acceuillant=>accueillant]]. Les bibliothécaires connaissent [[ses=>leurs]] lecteurs par leur prénom.

Je propose d’organiser une grande fête afin de [[collecté=>collecter]] de l’argent. Avec le soutien des commerçants, nous pourrions payer une partie des travaux.

En espérant que vous tiendrez compte de mon avis, je vous adresse mes salutations les meilleures.`,
  },
  {
    id: 'S8 Artikel und Verneinung',
    art: 'schreiben',
    aufgabe: forum,
    text: `Bonjour,

Je ne partage pas l’avis de Marc. À la maison, je n’ai [[pas du=>pas de]] bureau et mes enfants font [[beaucoup du=>beaucoup de]] bruit. Dans ces conditions, il est difficile de se concentrer.

De plus, je ne vois [[pas personne=>personne]] de la journée. Au bureau, je discute avec mes collègues pendant la pause, et c’est souvent là que naissent les meilleures idées. [[La plupart des gens a=>La plupart des gens ont]] besoin de ces échanges.

Certes, le télétravail permet de gagner du temps. Toutefois, il ne devrait jamais être obligatoire, car chaque situation est particulière.`,
  },
  {
    id: 'S9 fehlerfrei',
    art: 'schreiben',
    aufgabe: forum,
    text: `Bonjour à tous,

Je viens de lire vos messages et j’aimerais partager mon expérience. Je travaille dans une petite agence où le télétravail est obligatoire le lundi et le vendredi depuis janvier.

Au départ, j’étais plutôt sceptique. J’avais peur de m’ennuyer et de perdre le contact avec mon équipe. Finalement, je me suis habituée à ce rythme. Je me lève plus tard, je déjeune avec mon fils et je termine mes dossiers plus rapidement.

Néanmoins, je regrette que cette règle soit la même pour tout le monde. Un collègue qui vit seul dans un studio n’a pas les mêmes besoins que moi. Il vaudrait mieux que chacun puisse choisir ses jours.

Et vous, qu’en pensez-vous ?`,
  },
  {
    id: 'S10 fehlerfrei',
    art: 'schreiben',
    aufgabe: lettre,
    text: `Monsieur le Maire,

Habitant le quartier depuis plus de quinze ans, je souhaite vous faire part de mon inquiétude concernant la fermeture de la bibliothèque.

Tout d’abord, c’est le seul lieu culturel gratuit que nous ayons. Les élèves s’y installent après les cours, et les retraités viennent y lire le journal. Si elle disparaissait, ils n’auraient plus aucun endroit où se retrouver.

Ensuite, d’autres villes ont trouvé des solutions dont nous pourrions nous inspirer. Certaines ont confié l’accueil à des bénévoles, d’autres ont ouvert un café dans leurs locaux.

Je vous serais reconnaissant de bien vouloir nous recevoir afin que nous en discutions.

Je vous prie d’agréer, Monsieur le Maire, l’expression de mes sentiments respectueux.`,
  },
  {
    id: 'M1 Satzstellung',
    art: 'sprechen',
    aufgabe: debat,
    text: `alors moi je pense que c’est une bonne idée parce que les élèves sont souvent distraits [[toujours ils regardent=>ils regardent toujours]] leur téléphone pendant les cours et le professeur doit répéter plusieurs fois la même chose j’[[ai vu souvent=>ai souvent vu]] des élèves qui jouaient au lieu d’écouter et après ils ne comprenaient rien`,
  },
  {
    id: 'M2 Verben',
    art: 'sprechen',
    aufgabe: debat,
    text: `quand j’étais à l’école on n’avait pas de téléphone et on [[a parlé=>parlait]] toujours ensemble pendant la pause aujourd’hui les jeunes se parlent moins si on [[interdirait=>interdisait]] les téléphones ils joueraient de nouveau dehors et ils [[seraient allés=>iraient]] mieux`,
  },
  {
    id: 'M3 Subjunktiv',
    art: 'sprechen',
    aufgabe: debat,
    text: `je ne suis pas d’accord avec cette idée il faut que les enfants apprennent à utiliser cet outil et je ne crois pas que l’interdiction [[est=>soit]] la meilleure solution je voudrais que les professeurs [[peuvent=>puissent]] décider eux-mêmes parce qu’ils connaissent bien leurs élèves`,
  },
  {
    id: 'M4 Präpositionen',
    art: 'sprechen',
    aufgabe: vacances,
    text: `je suis allée [[en Portugal=>au Portugal]] l’été dernier et j’y ai pris beaucoup de plaisir mais je sais que l’avion pollue énormément alors cette année j’ai décidé [[à=>de]] prendre le train pour aller à Paris je pense aussi que le prix joue un rôle et que les gens s’habituent vite [[avec=>à]] un nouveau mode de vie`,
  },
  {
    id: 'M5 Pronomen',
    art: 'sprechen',
    aufgabe: vacances,
    text: `mes parents habitent en Italie et je [[les=>leur]] téléphone chaque semaine je ne veux pas arrêter de voyager parce que [[je manque mes parents=>mes parents me manquent]] surtout à Noël le train est une solution [[que=>dont]] je suis contente même s’il est plus lent`,
  },
  {
    id: 'M6 Fragen und Verneinung',
    art: 'sprechen',
    aufgabe: vacances,
    text: `on se demande souvent [[qu’est-ce qu’on peut=>ce qu’on peut]] faire pour la planète moi je [[ne mange plus de la viande=>ne mange plus de viande]] depuis un an et je prends mon vélo pour aller au travail mais je crois que tout le monde ne peut pas vivre comme ça les gens qui habitent à la campagne [[ont pas aucun bus=>n’ont aucun bus]] le soir`,
  },
  {
    id: 'M7 Deutsch gedacht',
    art: 'sprechen',
    aufgabe: debat,
    text: `je trouve que le téléphone peut aider mais [[il donne aussi=>il y a aussi]] beaucoup de problèmes par exemple ma cousine [[a quinze ans vieux=>a quinze ans]] et elle dort mal parce qu’elle regarde des vidéos toute la nuit ses parents ont pris une décision et maintenant elle doit laisser son téléphone dans la cuisine`,
  },
  {
    id: 'M8 Genus und Vergleich',
    art: 'sprechen',
    aufgabe: vacances,
    text: `voyager en train est [[plus bon=>meilleur]] pour le climat et c’est aussi [[un expérience=>une expérience]] intéressante on voit [[la paysage=>le paysage]] et on rencontre des gens l’avion va plus vite mais finalement on perd beaucoup de temps à l’aéroport`,
  },
  {
    id: 'M9 fehlerfrei',
    art: 'sprechen',
    aufgabe: debat,
    text: `à mon avis il ne faut pas interdire complètement les téléphones il vaudrait mieux que chaque école fixe ses propres règles par exemple dans l’école de mon frère les élèves les déposent dans une boîte le matin et ils les récupèrent à midi euh ça marche très bien et personne ne s’en plaint`,
  },
  {
    id: 'M10 fehlerfrei',
    art: 'sprechen',
    aufgabe: vacances,
    text: `je crois qu’on peut continuer à voyager mais autrement moi par exemple je suis partie deux semaines en Bretagne avec une amie et on y est allées en train c’était magnifique et on n’a pas eu besoin de voiture bon évidemment si on veut aller au Japon c’est plus compliqué mais on n’est pas obligé d’y aller tous les ans`,
  },
]
