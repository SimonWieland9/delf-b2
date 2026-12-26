import type { ListeningExercise } from '../../lib/types'

/** Hörtext zu einem Thema aus den offiziellen Mustern, das bisher fehlte. Selbst verfasst, Personen und Orte sind erfunden. */
export const listening: ListeningExercise[] = [
  {
    id: 'lo-24',
    format: 'long',
    title: 'Le seul père du parc',
    theme: 'Gesellschaft',
    docs: [
      {
        id: 'lo-24-a',
        title: 'Interview : un père qui a pris un an de congé',
        lines: [
          { voice: 'julie', text: 'Bonjour à tous, vous écoutez Vies d’aujourd’hui. Mon invité a trente-six ans, il est électricien, et il vient de passer un an à la maison avec sa fille. Damien Roussel, bonjour. Comment cette idée est-elle née ?' },
          { voice: 'marc', text: 'Bonjour. Je voudrais vous parler d’une grande réflexion, mais en vérité, nous avons sorti une calculatrice. Ma compagne gagne plus que moi, elle venait d’obtenir une promotion, et il n’y avait pas de place à la crèche. Le calcul a duré quatre minutes.' },
          { voice: 'julie', text: 'Et votre patron, comment a-t-il réagi ?' },
          { voice: 'marc', text: 'Il a d’abord ri. Il croyait à une blague. Ensuite, il a été très correct : il a gardé mon poste et il a embauché un jeune pour un an. Ce sont plutôt les collègues qui m’ont surpris. L’un d’eux m’a souhaité de bonnes vacances. Je lui ai proposé de venir passer un mardi avec nous. Il n’est jamais venu.' },
          { voice: 'julie', text: 'À quoi ressemblaient vos journées ?' },
          { voice: 'marc', text: 'À tout sauf à des vacances ! Le plus dur, ce n’est pas de changer les couches, ça s’apprend en deux jours. C’est de ne jamais pouvoir finir ce qu’on commence. Sur un chantier, le soir, je vois ce que j’ai fait. À la maison, j’avais rangé trois fois la même pièce, et elle était toujours en désordre.' },
          { voice: 'julie', text: 'Vous racontez aussi que vous vous êtes senti seul.' },
          { voice: 'marc', text: 'Oui, au parc surtout. J’étais le seul père. Les mères étaient polies, mais les conversations s’arrêtaient quand j’arrivais. Et puis, il y avait les compliments. Une dame m’a dit : votre femme a de la chance que vous l’aidiez. Mais je ne l’aide pas, c’est aussi ma fille ! Personne n’a jamais félicité ma compagne parce qu’elle savait faire une purée.' },
          { voice: 'julie', text: 'Ces compliments vous mettaient en colère ?' },
          { voice: 'marc', text: 'Au début, je l’avoue, ça me faisait plutôt plaisir. C’est ma compagne qui m’a ouvert les yeux. Elle, quand elle rentrait tard du bureau, on lui demandait qui gardait la petite. À moi, en quinze ans de métier, on n’a jamais posé cette question.' },
          { voice: 'julie', text: 'Qu’est-ce que cette année a changé dans votre couple ?' },
          { voice: 'marc', text: 'On se dispute moins, parce que chacun connaît la journée de l’autre. Avant, je demandais : qu’est-ce que je peux faire ? Maintenant, je le vois tout seul. En revanche, nous avons moins d’argent, il ne faut pas le cacher. Nous n’avons pas pris de vacances, et ma retraite sera un peu plus petite. Je comprends très bien que d’autres familles ne puissent pas se le permettre.' },
          { voice: 'julie', text: 'Vous avez repris le travail il y a deux mois. Que conseillez-vous aux pères qui hésitent ?' },
          { voice: 'marc', text: 'De ne pas attendre d’être prêts, on ne l’est jamais. Et de commencer par rester seuls avec l’enfant, ne serait-ce qu’une semaine, sans demander de liste. Moi, je suis passé à quatre jours par semaine. Le vendredi, nous allons au parc, ma fille et moi. Le mois dernier, il y avait un autre père sur le banc. Je l’ai trouvé un peu perdu. Je lui ai offert un café.' },
        ],
        questions: [
          { id: 'q1', kind: 'detail', prompt: 'Pourquoi Damien Roussel a-t-il pris ce congé ?', options: ['Il voulait changer de métier.', 'C’était la solution la plus pratique pour le couple.', 'Sa compagne souhaitait s’éloigner de son travail.'], answer: 1, evidence: 'Le calcul a duré quatre minutes', explain: 'Sie verdient mehr und wurde befördert, ein Krippenplatz fehlte. Es war eine nüchterne Rechnung, keine lange Überlegung.' },
          { id: 'q2', kind: 'opinion', prompt: 'Comment ses collègues ont-ils vu son départ ?', options: ['Ils pensaient qu’il allait se reposer.', 'Ils craignaient d’avoir plus de travail.', 'Ils auraient aimé faire comme lui.'], answer: 0, evidence: 'L’un d’eux m’a souhaité de bonnes vacances', explain: 'Ein Kollege wünschte schöne Ferien. Die Einladung, einen Dienstag mitzumachen, nahm er nie an.' },
          { id: 'q3', kind: 'detail', prompt: 'Qu’est-ce qui était le plus difficile pour lui à la maison ?', options: ['Apprendre à s’occuper d’un bébé', 'Supporter le bruit toute la journée', 'Ne pas voir le résultat de son travail'], answer: 2, evidence: 'C’est de ne jamais pouvoir finir ce qu’on commence', explain: 'Auf der Baustelle sieht er abends, was er geschafft hat, zu Hause nicht. Windeln wechseln lernte er in zwei Tagen.' },
          { id: 'q4', kind: 'opinion', prompt: 'Pourquoi la remarque de la dame au parc le gêne-t-elle ?', options: ['Elle suppose que l’enfant est d’abord l’affaire de la mère.', 'Elle critique sa manière de s’occuper de sa fille.', 'Elle montre que les mères ne lui font pas confiance.'], answer: 0, evidence: 'Mais je ne l’aide pas, c’est aussi ma fille', explain: '«Helfen» heisst, es sei eigentlich die Aufgabe der Mutter. Gemeint war es als Kompliment, nicht als Kritik.' },
          { id: 'q5', kind: 'detail', prompt: 'Quel inconvénient de cette année reconnaît-il ?', options: ['Des disputes plus fréquentes', 'La perte de son poste', 'Une situation financière moins bonne'], answer: 2, evidence: 'nous avons moins d’argent, il ne faut pas le cacher', explain: 'Keine Ferien und etwas weniger Rente. Gestritten wird seltener, und seine Stelle hat er behalten.' },
          { id: 'q6', kind: 'main', prompt: 'Quel conseil donne-t-il aux autres pères ?', options: ['Bien se préparer avant de se lancer', 'Se lancer et s’occuper seuls de l’enfant', 'Demander conseil à d’autres pères'], answer: 1, evidence: 'De ne pas attendre d’être prêts, on ne l’est jamais', explain: 'Einfach anfangen und eine Woche allein mit dem Kind bleiben, ohne Liste. Bereit fühlt man sich seiner Meinung nach nie.' },
        ],
      },
    ],
    words: [
      { fr: 'la compagne', de: 'die Partnerin' },
      { fr: 'la crèche', de: 'die Kinderkrippe' },
      { fr: 'la couche', de: 'die Windel' },
      { fr: 'le chantier', de: 'die Baustelle' },
      { fr: 'féliciter', de: 'loben, gratulieren' },
      { fr: 'la purée', de: 'der Brei, das Püree' },
      { fr: 'se permettre', de: 'sich leisten' },
      { fr: 'ne serait-ce que', de: 'und sei es nur' },
    ],
  },
]
