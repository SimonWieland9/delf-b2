import type { SpeakingPrompt } from '../../lib/types'

/**
 * Auslöser zu Themen, die in den offiziellen Mustern vorkommen oder von Prüflingen berichtet werden und bisher fehlten.
 * Selbst verfasst, Personen, Firmen, Umfragen und kleine Orte sind erfunden. Sie stehen im Plan zuerst.
 */
export const examThemes: SpeakingPrompt[] = [
  {
    id: 'sp-31',
    title: 'Heureux au travail, un ordre du chef ?',
    text: `Des fruits frais le lundi, un cours de yoga le mercredi, une table de ping-pong à côté de l’imprimante : chez Solévia, une entreprise de cent vingt salariés, on ne plaisante pas avec la bonne humeur. Depuis janvier, une « responsable du bonheur » passe même dans les bureaux pour demander à chacun comment il se sent, sur une échelle de un à dix.

Pourtant, la dernière enquête interne a surpris la direction. Seul un employé sur trois se dit vraiment heureux au travail, un peu moins que l’année précédente. Les raisons citées sont toujours les mêmes : une charge trop lourde, des tâches qui changent sans cesse et le sentiment de ne pas être reconnu. Personne n’a réclamé plus de fruits.

« Le bonheur, c’est mon affaire. Je demande seulement un chef qui dise merci et des horaires qu’il respecte », résume Karim, comptable. La direction répond qu’un salarié content est aussi plus efficace, et que tout le monde y gagne. Une entreprise doit-elle vraiment s’occuper de notre bonheur ?`,
    debate: [
      'Qu’est-ce qui vous rend de bonne humeur au travail ou dans vos études ?',
      'Aimeriez-vous qu’une responsable du bonheur passe dans votre bureau ?',
      'Pensez-vous que Karim a raison de séparer travail et bonheur ?',
      'Un salarié heureux travaille mieux. Où est donc le problème ?',
      'Préférez-vous un métier passionnant mal payé ou un métier ennuyeux bien payé ?',
      'Beaucoup de gens n’ont pas le choix de leur métier. Le bonheur au travail, n’est-ce pas une question de privilégiés ?',
      'Si l’entreprise n’est pas responsable de notre bonheur, est-elle responsable de notre malheur ?',
    ],
    pro: ['un meilleur climat dans les équipes', 'moins d’absences et de démissions', 'des salariés plus motivés', 'un signe d’attention'],
    contra: ['des gadgets qui cachent les vrais problèmes', 'une intrusion dans la vie privée', 'l’obligation de sourire', 'de l’argent qui manque pour les salaires'],
    plan: [
      'Accroche : des fruits frais, du yoga et seulement un employé heureux sur trois',
      'Problématique : le bonheur fait-il partie du contrat de travail ?',
      'Partie 1 : l’entreprise a intérêt à ce que les salariés aillent bien. Exemple : une équipe où personne ne démissionne',
      'Partie 2 : elle doit agir sur les conditions de travail, pas sur l’humeur. Exemple : Karim, qui demande un merci et des horaires',
      'Conclusion : moins de ping-pong, plus de respect',
      'Ouverture : et si l’on mesurait la qualité des chefs plutôt que l’humeur des employés ?',
    ],
  },
  {
    id: 'sp-32',
    title: 'À vingt heures, papa apprend les volcans',
    text: `« Hier soir, j’ai eu neuf sur dix à l’exposé de ma fille », plaisante Olivier Marchand. Comme beaucoup de parents, ce père de deux enfants passe ses soirées entre les verbes irréguliers et les volcans. L’école lui écrit presque chaque jour : une sortie à préparer, un message à signer, une leçon à revoir.

Les enseignants le reconnaissent, ils comptent sur les familles. Selon eux, un enfant dont les parents s’intéressent à l’école réussit mieux et se sent soutenu. Certaines écoles vont plus loin : elles invitent les parents en classe, leur expliquent les programmes et parlent d’une véritable équipe.

Mais une équipe suppose que chacun ait le temps de jouer. Que se passe-t-il quand on travaille le soir, qu’on élève ses enfants sans aide ou qu’on ne parle pas bien la langue ? Une association de parents demande que tout le travail se fasse à l’école. « Un parent n’est pas un professeur gratuit », écrit-elle. L’école en demande-t-elle trop aux familles ?`,
    debate: [
      'Est-ce que vos parents vous aidaient pour l’école ? Comment ?',
      'À votre avis, un parent doit-il corriger les devoirs de son enfant ?',
      'Que peut faire un père ou une mère qui ne parle pas bien la langue de l’école ?',
      'Les enseignants disent qu’ils ne peuvent pas tout faire. Vous ne les comprenez pas ?',
      'Si les parents ne s’occupent plus de l’école, l’enfant ne va-t-il pas croire qu’elle n’a pas d’importance ?',
      'Certains parents contestent chaque note. Faut-il vraiment les inviter en classe ?',
      'Finalement, qui est responsable quand un enfant échoue ?',
    ],
    pro: ['un enfant qui se sent soutenu', 'un meilleur dialogue avec les enseignants', 'des parents qui comprennent le programme'],
    contra: ['des inégalités entre les familles', 'des soirées de conflits', 'des parents qui se sentent coupables', 'des rôles qui se mélangent'],
    plan: [
      'Accroche : un père qui a « eu neuf sur dix » à l’exposé de sa fille',
      'Problématique : où s’arrête le rôle des parents et où commence celui de l’école ?',
      'Partie 1 : l’intérêt des parents est précieux. Exemple : demander chaque soir ce que l’enfant a appris',
      'Partie 2 : l’aide aux devoirs creuse les inégalités. Exemple : une mère qui travaille le soir',
      'Conclusion : aux parents l’intérêt, à l’école l’enseignement',
      'Ouverture : pourquoi ne pas ouvrir l’école une heure de plus, avec quelqu’un pour aider ?',
    ],
  },
  {
    id: 'sp-33',
    title: 'Des études pour penser ou pour travailler ?',
    text: `À l’université de Rochebrune, la nouvelle a fait l’effet d’une bombe. Dès la rentrée prochaine, chaque filière devra indiquer combien de ses diplômés trouvent un emploi en moins d’un an. Celles dont les résultats sont faibles recevront moins d’argent. L’histoire de l’art et la philosophie s’inquiètent déjà.

Le recteur défend sa réforme. Trop de jeunes, dit-il, sortent de l’université avec un beau diplôme et aucune idée de ce qu’ils vont en faire. Il souhaite des stages obligatoires, des cours donnés par des professionnels et des filières plus proches des besoins des entreprises.

« On ne vient pas ici pour remplir un poste, mais pour apprendre à réfléchir », répond Inès, étudiante en lettres. Une professeure rappelle que la moitié des métiers changeront en vingt ans : à quoi bon préparer les étudiants à un emploi qui n’existera plus ? Quelques entreprises lui donnent raison. Elles disent chercher des esprits curieux plutôt que des spécialistes. L’université doit-elle préparer à un métier ?`,
    debate: [
      'Comment avez-vous choisi votre formation ?',
      'Vos études vous servent-elles dans la vie de tous les jours ?',
      'Conseilleriez-vous à un jeune d’étudier la philosophie aujourd’hui ?',
      'Les études coûtent cher à la société. N’est-il pas normal qu’elle attende un résultat ?',
      'Inès parle de réfléchir. Mais qui paiera son loyer après le diplôme ?',
      'Et l’apprentissage ? N’est-ce pas une meilleure voie pour beaucoup de jeunes ?',
      'Si les entreprises décident des programmes, que restera-t-il de l’université ?',
    ],
    pro: ['moins de chômage chez les jeunes', 'un contact précoce avec le monde du travail', 'des études plus concrètes', 'un choix mieux informé'],
    contra: ['la disparition des filières moins rentables', 'une formation vite dépassée', 'l’influence des entreprises', 'moins d’esprit critique'],
    plan: [
      'Accroche : une université qui note ses filières selon les emplois trouvés',
      'Problématique : à quoi servent les études ?',
      'Partie 1 : préparer l’entrée dans la vie active est utile. Exemple : un stage qui aide à choisir',
      'Partie 2 : l’université doit aussi former des esprits libres. Exemple : des métiers qui changent en vingt ans',
      'Conclusion : des stages pour tous, mais sans supprimer les filières qui rapportent peu',
      'Ouverture : et si l’on pouvait revenir étudier à tout âge ?',
    ],
  },
  {
    id: 'sp-34',
    title: 'Le grand mur blanc du salon',
    text: `Chez les Perrin, les visiteurs cherchent toujours quelque chose des yeux. Un canapé, deux fauteuils, un grand mur blanc et… rien. Ni télévision ni tablette au salon. « Les gens nous demandent si elle est en réparation », raconte Sandrine Perrin en riant. Voilà quatre ans que la famille vit ainsi, et personne ne veut revenir en arrière, pas même l’adolescent de quinze ans.

Le soir, on joue, on se dispute, on s’ennuie parfois. La mère assure qu’elle dort mieux. Le père, lui, avoue qu’il écoute les matchs de football à la radio, dans la cuisine. Une sociologue qui étudie ces foyers y voit des gens très différents : certains fuient la publicité, d’autres veulent simplement récupérer du temps.

Tout n’est pourtant pas si simple. À l’école, le plus jeune ne comprend pas toujours de quoi parlent ses camarades. Et l’aîné reconnaît qu’il regarde des séries sur son téléphone, dans le bus. Peut-on encore vivre sans écran à la maison, et surtout, à quoi bon ?`,
    debate: [
      'Combien de temps passez-vous devant un écran le soir ?',
      'Quel est votre meilleur souvenir de télévision ?',
      'Pourriez-vous vivre comme la famille Perrin ?',
      'L’aîné regarde ses séries dans le bus. L’expérience n’est-elle pas un échec ?',
      'La télévision informe et fait voyager ceux qui ne peuvent pas sortir. Pourquoi la condamner ?',
      'À votre avis, faut-il fixer une limite de temps aux enfants ?',
      'Un enfant qui ne peut pas parler des mêmes choses que les autres, ce n’est pas un peu cruel ?',
    ],
    pro: ['plus de temps pour se parler', 'un meilleur sommeil', 'moins de publicité', 'la redécouverte de l’ennui'],
    contra: ['un enfant à l’écart des conversations', 'moins d’accès à l’information', 'des écrans qui reviennent par le téléphone', 'un plaisir partagé qui disparaît'],
    plan: [
      'Accroche : un salon où les visiteurs cherchent la télévision',
      'Problématique : supprimer l’écran, est-ce retrouver sa liberté ?',
      'Partie 1 : sans écran, la famille gagne du temps ensemble. Exemple : les soirées de jeux des Perrin',
      'Partie 2 : l’interdiction totale a ses limites. Exemple : l’aîné et ses séries dans le bus',
      'Conclusion : choisir ce que l’on regarde plutôt que tout supprimer',
      'Ouverture : le vrai luxe de demain sera-t-il de s’ennuyer ?',
    ],
  },
  {
    id: 'sp-35',
    title: 'Qui pense au papier toilette ?',
    text: `Un dimanche soir, Élodie Roche a tout noté sur des petits papiers : prendre rendez-vous chez le dentiste, acheter le cadeau de Léo, vérifier s’il reste du papier toilette. Quand elle a collé les papiers sur le frigo, il y en avait trente-sept à son nom et six à celui de son mari. « Je croyais pourtant que nous partagions tout », dit Mathieu, un peu honteux.

Le couple a raconté son expérience en ligne, et des milliers de personnes l’ont imitée. Le résultat se ressemble souvent. Les hommes cuisinent et passent l’aspirateur plus qu’autrefois, mais ce sont encore surtout les femmes qui pensent à tout. Beaucoup réduisent aussi leur temps de travail à la naissance d’un enfant, ce qui pèse plus tard sur leur salaire et leur retraite.

Certains commentaires sont plus critiques. « Mon couple n’est pas une entreprise, je ne compte pas les minutes », écrit une lectrice. D’autres rappellent que l’État pourrait agir, par exemple avec un congé plus long pour les pères. L’égalité commence-t-elle sur la porte du frigo ?`,
    debate: [
      'Chez vous, qui fait quoi à la maison ?',
      'Feriez-vous l’expérience des petits papiers ?',
      'D’après vous, pourquoi les choses changent-elles si lentement ?',
      'La lectrice refuse de compter les minutes. N’a-t-elle pas raison ?',
      'Certaines femmes préfèrent s’occuper elles-mêmes de la maison. Faut-il les forcer à partager ?',
      'Un congé plus long pour les pères coûte cher. Qui doit payer ?',
      'À travail égal, les femmes gagnent souvent moins. Que peut faire une entreprise, concrètement ?',
    ],
    pro: ['un travail invisible enfin visible', 'un partage plus équitable', 'plus de temps pour la carrière des femmes', 'un bon exemple pour les enfants'],
    contra: ['un couple qui devient une comptabilité', 'des reproches et des disputes', 'un problème qui dépasse la famille', 'des choix personnels à respecter'],
    plan: [
      'Accroche : trente-sept papiers d’un côté, six de l’autre',
      'Problématique : l’égalité est-elle une affaire privée ou une question politique ?',
      'Partie 1 : tout commence à la maison. Exemple : Mathieu, qui croyait tout partager',
      'Partie 2 : le couple ne peut pas tout régler seul. Exemple : un congé plus long pour les pères',
      'Conclusion : une liste sur le frigo et une bonne loi vont très bien ensemble',
      'Ouverture : que feront nos enfants de ce qu’ils ont vu à la maison ?',
    ],
  },
  {
    id: 'sp-36',
    title: 'Six carottes et beaucoup de questions',
    text: `Sur le marché de Valmont, deux stands se font face. À gauche, un kilo de carottes à deux euros. À droite, des carottes un peu tordues, couvertes de terre, à quatre euros cinquante, avec une pancarte : « Sans pesticides, sans mensonges ». Entre les deux, des clients qui hésitent.

Le maire a tranché, du moins pour les enfants. À partir de septembre, la cantine scolaire ne servira plus que des produits biologiques et locaux. Le prix du repas augmentera de quatre-vingts centimes. Les agriculteurs de la région se réjouissent, tout comme une partie des parents.

Une autre partie proteste. « Avec trois enfants, quatre-vingts centimes par jour, cela compte », explique une mère. Une diététicienne ajoute que l’essentiel est de manger des légumes, quels qu’ils soient, et que l’avantage du bio pour la santé reste discuté. Quant aux élèves, ils ont surtout une question : y aura-t-il encore des frites ? Bien manger doit-il coûter plus cher ?`,
    debate: [
      'Achetez-vous des produits biologiques ? Pourquoi ?',
      'Que mangiez-vous à midi quand vous étiez enfant ?',
      'Entre une pomme bio venue de loin et une pomme ordinaire du village, laquelle choisissez-vous ?',
      'Que répondez-vous à la mère de trois enfants ?',
      'La diététicienne dit que l’avantage pour la santé est discuté. Alors, à quoi bon payer plus ?',
      'Est-ce à la mairie de décider ce que mangent les enfants ?',
      'Si tout le monde achetait bio, y aurait-il assez à manger pour tous ?',
    ],
    pro: ['moins de pesticides dans la nature', 'un soutien aux agriculteurs de la région', 'des enfants qui découvrent de vrais produits', 'des transports plus courts'],
    contra: ['un prix trop élevé pour certaines familles', 'un effet sur la santé encore discuté', 'moins de choix en hiver', 'une décision imposée à tous'],
    plan: [
      'Accroche : deux stands de carottes, et des clients qui hésitent',
      'Problématique : bien manger est-il un droit ou un luxe ?',
      'Partie 1 : une cantine bio et locale est un bon choix. Exemple : les agriculteurs de la région',
      'Partie 2 : elle ne doit pas exclure les familles modestes. Exemple : la mère de trois enfants',
      'Conclusion : oui au projet, avec un prix calculé selon les revenus',
      'Ouverture : et si les élèves cultivaient eux-mêmes quelques carottes ?',
    ],
  },
  {
    id: 'sp-37',
    title: 'Vu à 21 h 14, puis plus rien',
    text: `Ils avaient échangé des messages pendant deux mois, bu quatre cafés et même parlé de vacances. Puis un soir, plus rien. Le message de Nora a été lu à vingt et une heures quatorze, et la réponse n’est jamais venue. « Au début, j’ai cru à un accident. J’ai presque appelé les hôpitaux », raconte cette graphiste de vingt-neuf ans.

Disparaître sans un mot est devenu courant, en amour comme en amitié. Les entreprises s’en plaignent aussi : des candidats ne se présentent pas à l’entretien, et bien des recruteurs, de leur côté, ne répondent jamais aux candidatures. Un clic suffit pour effacer quelqu’un.

Faut-il s’en indigner ? Un psychologue rappelle que le silence peut protéger, par exemple face à une personne qui insiste ou qui menace. D’autres pensent que nous recevons simplement trop de messages pour répondre à tous. Nora, elle, ne demande pas de longues explications. « Une phrase aurait suffi », dit-elle. La politesse a-t-elle disparu avec les écrans ?`,
    debate: [
      'Répondez-vous toujours à vos messages ?',
      'Vous est-il déjà arrivé d’attendre une réponse qui n’est jamais venue ?',
      'Que conseilleriez-vous à Nora ?',
      'Dire la vérité peut blesser. Le silence n’est-il pas plus gentil ?',
      'Autrefois aussi, certaines lettres restaient sans réponse. Qu’est-ce qui a vraiment changé ?',
      'Une entreprise reçoit trois cents candidatures. Doit-elle répondre à chacune ?',
      'Ne sommes-nous pas simplement trop pressés, à vouloir une réponse dans la minute ?',
    ],
    pro: ['se protéger d’une personne insistante', 'éviter une dispute inutile', 'le droit de ne pas être toujours disponible'],
    contra: ['une personne qui reste sans explication', 'un manque de respect', 'des relations de plus en plus fragiles', 'une mauvaise image pour l’entreprise'],
    plan: [
      'Accroche : un message lu à vingt et une heures quatorze, puis le silence',
      'Problématique : les écrans nous rendent-ils moins polis ?',
      'Partie 1 : disparaître sans un mot fait mal. Exemple : Nora, qui a failli appeler les hôpitaux',
      'Partie 2 : le silence est parfois nécessaire. Exemple : une personne qui insiste ou qui menace',
      'Conclusion : une phrase honnête suffit presque toujours',
      'Ouverture : faudra-t-il bientôt apprendre à l’école à se dire au revoir ?',
    ],
  },
  {
    id: 'sp-38',
    title: 'Un euro dans la boîte à chaque « meeting »',
    text: `Sur le bureau de l’agence Lumen, à Namur, trône une grosse boîte en métal. Celui qui dit « meeting » au lieu de « réunion », ou « feedback » au lieu de « retour », y glisse un euro. L’idée vient de Paul Dewez, le doyen de l’équipe. « Un jour, j’ai assisté à une présentation dont je n’ai compris que les prépositions », raconte-t-il.

En trois mois, la boîte a rapporté deux cent quarante euros, qui ont payé un repas à toute l’équipe. Les plus jeunes ont joué le jeu, mais ne sont pas tous convaincus. Pour Yasmina, vingt-quatre ans, une langue vit parce qu’elle voyage. « Le mot week-end n’a tué personne », sourit-elle. Leurs clients étrangers, d’ailleurs, préfèrent souvent l’anglais.

Au Québec, on défend le français avec plus d’énergie : on y dit volontiers « courriel » et « fin de semaine ». Ailleurs, beaucoup jugent ce combat perdu ou un peu ridicule. Faut-il protéger une langue comme on protège une espèce menacée ?`,
    debate: [
      'Utilisez-vous beaucoup de mots anglais dans votre langue ?',
      'Quel mot français aimez-vous particulièrement ? Pourquoi ?',
      'Que pensez-vous de la boîte de l’agence Lumen ?',
      'Tout le monde comprend « week-end ». Pourquoi chercher un autre mot ?',
      'Si toute l’équipe parlait anglais, ce serait plus simple, non ?',
      'Une langue doit-elle être protégée par la loi, comme au Québec ?',
      'Vous apprenez le français. N’auriez-vous pas mieux fait de perfectionner votre anglais ?',
    ],
    pro: ['être compris par tous', 'garder la richesse d’une langue', 'un jeu qui unit l’équipe', 'réfléchir aux mots que l’on emploie'],
    contra: ['une langue vit et change toujours', 'des mots anglais déjà bien installés', 'un combat perdu d’avance', 'une règle pénible pour les plus jeunes'],
    plan: [
      'Accroche : une boîte en métal qui se remplit à chaque « meeting »',
      'Problématique : emprunter des mots, est-ce perdre sa langue ?',
      'Partie 1 : trop de mots étrangers excluent une partie des gens. Exemple : Paul et ses prépositions',
      'Partie 2 : une langue s’est toujours nourrie des autres. Exemple : le week-end, que personne ne remplace',
      'Conclusion : ne rien interdire, mais choisir le mot que tout le monde comprend',
      'Ouverture : et quels mots français les autres langues nous ont-elles pris ?',
    ],
  },
]
