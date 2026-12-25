/** Was es im Laden gibt. Die Zeichnungen stehen unter derselben Kennung in src/scenes/clothes.tsx. */

export type Slot = 'kopf' | 'gesicht' | 'schmuck' | 'hals' | 'oben' | 'jacke' | 'unten' | 'schuhe' | 'tasche'

export interface Garment {
  id: string
  slot: Slot
  fr: string
  de: string
  /** Kirschen. 0 gehört zur Grundausstattung und ist von Anfang an da. */
  price: number
  /** Reiseort, der das Stück verkauft. Ohne Angabe gibt es das Stück überall. */
  station?: string
  /** Was man auf Französisch darüber wissen kann */
  note: string
  /** Ein Kleid ersetzt Oberteil und Hose. */
  whole?: true
  /** Für wen das Stück geschnitten ist. Tragen dürfen es alle, bei der anderen Figur steht es weiter hinten. */
  cut?: 'frau' | 'mann'
}

const at = (station: string | undefined, entries: Omit<Garment, 'station'>[]): Garment[] => entries.map((entry) => ({ ...entry, station }))

export const garments: Garment[] = [
  ...at(undefined, [
    { id: 'tshirt', slot: 'oben', fr: 'le t-shirt blanc', de: 'das weisse T-Shirt', price: 0, note: 'Un basique qui va avec tout.' },
    { id: 'tshirt-noir', slot: 'oben', fr: 'le t-shirt noir', de: 'das schwarze T-Shirt', price: 0, note: 'Le noir se marie avec toutes les couleurs.' },
    { id: 'debardeur', slot: 'oben', fr: 'le débardeur', de: 'das Trägershirt', price: 0, note: 'Un haut sans manches, pour les jours de chaleur.' },
    { id: 'manches', slot: 'oben', fr: 'le t-shirt à manches longues', de: 'das Langarmshirt', price: 0, note: 'On dit « à manches longues » ou « à manches courtes ».' },
    { id: 'jean', slot: 'unten', fr: 'le jean', de: 'die Jeans', price: 0, note: 'En français, on dit « un jean », au singulier, pour un seul pantalon.' },
    { id: 'jupe-jean', cut: 'frau', slot: 'unten', fr: 'la jupe en jean', de: 'der Jeansrock', price: 0, note: 'On dit « en jean » ou « en coton » pour préciser la matière.' },
    { id: 'legging', cut: 'frau', slot: 'unten', fr: 'le legging', de: 'die Leggings', price: 0, note: 'Confortable pour étudier à la maison.' },
    { id: 'baskets', slot: 'schuhe', fr: 'les baskets', de: 'die Turnschuhe', price: 0, note: 'Le mot est féminin : des baskets blanches.' },
    { id: 'baskets-noires', slot: 'schuhe', fr: 'les baskets noires', de: 'die schwarzen Turnschuhe', price: 0, note: 'L’adjectif s’accorde: noires, au féminin pluriel.' },
    { id: 'lunettes', slot: 'gesicht', fr: 'les lunettes rondes', de: 'die runde Brille', price: 0, note: 'Dans ce sens, le mot est toujours au pluriel : des lunettes.' },
    { id: 'polo', cut: 'mann', slot: 'oben', fr: 'le polo', de: 'das Poloshirt', price: 0, note: 'Avec son petit col, il est plus habillé qu’un t-shirt.' },
    { id: 'chino', cut: 'mann', slot: 'unten', fr: 'le chino', de: 'die Chinohose', price: 0, note: 'Un pantalon en coton, plus élégant qu’un jean.' },
    { id: 'tshirt-cerise', slot: 'oben', fr: 'le t-shirt à cerises', de: 'das Kirschen-T-Shirt', price: 60, note: 'Une expression avec ce fruit : « la cerise sur le gâteau », le petit plus à la fin.' },
    { id: 'echarpe', slot: 'hals', fr: 'l’écharpe', de: 'der Schal', price: 60, note: 'L’écharpe tient chaud, le foulard est plus léger.' },
    { id: 'sac-toile', slot: 'tasche', fr: 'le sac en toile', de: 'die Stofftasche', price: 70, note: 'Pratique pour emporter ses livres à la bibliothèque.' },
    { id: 'boucles-cerises', cut: 'frau', slot: 'schmuck', fr: 'les boucles d’oreilles cerises', de: 'die Kirschohrringe', price: 80, note: 'Dans la chanson « Le Temps des cerises », les cerises deviennent des pendants d’oreilles.' },
    { id: 'sweat', slot: 'oben', fr: 'le sweat à capuche', de: 'der Kapuzenpulli', price: 90, note: 'Au Québec, on l’appelle aussi « un coton ouaté ».' },
    { id: 'robe-ete', cut: 'frau', slot: 'oben', whole: true, fr: 'la robe d’été', de: 'das Sommerkleid', price: 130, note: 'Une robe légère, idéale pour flâner en terrasse.' },
    { id: 'chemise-lin', cut: 'mann', slot: 'oben', fr: 'la chemise en lin', de: 'das Leinenhemd', price: 120, note: 'Attention au genre : une chemise, mais un chemisier.' },
  ]),
  ...at('m-1', [
    { id: 'edelweiss', slot: 'oben', fr: 'la chemise edelweiss', de: 'das Edelweisshemd', price: 130, note: 'En Suisse, cette chemise bleue à petites fleurs était celle des paysans. On la porte encore lors des fêtes.' },
    { id: 'montre', slot: 'schmuck', fr: 'la montre', de: 'die Armbanduhr', price: 180, note: 'La Chaux-de-Fonds et Le Locle, dans le canton de Neuchâtel, sont inscrites au patrimoine mondial de l’UNESCO pour leur urbanisme horloger.' },
    { id: 'sac-dos', slot: 'tasche', fr: 'le sac à dos', de: 'der Rucksack', price: 110, note: 'Il est prêt pour une randonnée au Creux du Van.' },
    { id: 'randonnee', slot: 'schuhe', fr: 'les chaussures de randonnée', de: 'die Wanderschuhe', price: 120, note: 'En Suisse, les sentiers de randonnée sont indiqués par des panneaux jaunes.' },
  ]),
  ...at('m-2', [
    { id: 'pull-suisse', slot: 'oben', fr: 'le pull à croix blanche', de: 'der Pulli mit weissem Kreuz', price: 140, note: 'Le drapeau suisse est carré, ce qui est très rare pour un drapeau national.' },
    { id: 'bonnet', slot: 'kopf', fr: 'le bonnet rouge', de: 'die rote Mütze', price: 90, note: 'À Genève, la bise, un vent froid du nord-est, justifie largement un bonnet.' },
    { id: 'veste-voile', slot: 'jacke', fr: 'la veste de voile', de: 'die Segeljacke', price: 220, note: 'Chaque année en juin, la régate du Bol d’Or réunit des centaines de voiliers sur le Léman.' },
    { id: 'blazer', cut: 'mann', slot: 'jacke', fr: 'le blazer bleu marine', de: 'der marineblaue Blazer', price: 240, note: '« Bleu marine » reste invariable : des vestes bleu marine.' },
  ]),
  ...at('m-3', [
    { id: 'carre-soie', slot: 'hals', fr: 'le carré de soie', de: 'das Seidentuch', price: 150, note: 'À Lyon, les ouvriers de la soie s’appelaient les canuts.' },
    { id: 'chemisier-soie', cut: 'frau', slot: 'oben', fr: 'le chemisier en soie', de: 'die Seidenbluse', price: 180, note: 'Les canuts travaillaient surtout sur les pentes et le plateau de la Croix-Rousse.' },
    { id: 'toque', slot: 'kopf', fr: 'la toque', de: 'die Kochmütze', price: 120, note: 'Lyon est célèbre pour ses bouchons, de petits restaurants traditionnels.' },
    { id: 'veste-chef', slot: 'jacke', fr: 'la veste de cuisine', de: 'die Kochjacke', price: 170, note: 'La double rangée de boutons permet de changer de côté quand la veste est tachée.' },
    { id: 'cravate', cut: 'mann', slot: 'hals', fr: 'la cravate en soie', de: 'die Seidenkrawatte', price: 130, note: 'On dit « nouer sa cravate » ou « faire son nœud de cravate ».' },
  ]),
  ...at('m-4', [
    { id: 'mariniere', slot: 'oben', fr: 'la marinière', de: 'das Streifenshirt', price: 120, note: 'En 1858, un décret en a fait une tenue officielle des matelots français.' },
    { id: 'chapeau-paille', slot: 'kopf', fr: 'le chapeau de paille', de: 'der Strohhut', price: 100, note: 'Indispensable pour se promener dans les calanques, où l’ombre est rare.' },
    { id: 'soleil', slot: 'gesicht', fr: 'les lunettes de soleil', de: 'die Sonnenbrille', price: 90, note: 'Marseille compte près de trois cents jours de soleil par an.' },
    { id: 'short', slot: 'unten', fr: 'le short en lin', de: 'die Leinenshorts', price: 90, note: 'Le lin est agréable à porter quand il fait très chaud.' },
    { id: 'espadrilles', slot: 'schuhe', fr: 'les espadrilles', de: 'die Espadrilles', price: 90, note: 'Leur semelle est en corde tressée. En France, elles viennent surtout du Pays basque.' },
  ]),
  ...at('m-5', [
    { id: 'violette', cut: 'frau', slot: 'schmuck', fr: 'la violette', de: 'das Veilchen im Haar', price: 80, note: 'La violette est l’emblème de Toulouse. On la vend même sous forme de bonbons.' },
    { id: 'robe-violette', cut: 'frau', slot: 'oben', whole: true, fr: 'la robe violette', de: 'das violette Kleid', price: 210, note: 'Attention à l’accord : une robe violette, un pull violet.' },
    { id: 'rugby', slot: 'oben', fr: 'le maillot de rugby', de: 'das Rugbytrikot', price: 150, note: 'À Toulouse, le rugby est une passion. L’équipe joue en rouge et noir.' },
    { id: 'aviateur', slot: 'jacke', fr: 'le blouson d’aviateur', de: 'die Fliegerjacke', price: 260, note: 'Les pilotes de l’Aéropostale, dont Saint-Exupéry, partaient de Toulouse.' },
  ]),
  ...at('m-6', [
    { id: 'pull-bordeaux', slot: 'oben', fr: 'le pull bordeaux', de: 'der weinrote Pulli', price: 130, note: 'L’adjectif « bordeaux » est invariable : des pulls bordeaux.' },
    { id: 'velours', slot: 'unten', fr: 'le pantalon en velours', de: 'die Cordhose', price: 130, note: 'Une expression : « jouer sur du velours », c’est réussir sans prendre de risque.' },
    { id: 'casquette', slot: 'kopf', fr: 'la casquette plate', de: 'die Schiebermütze', price: 100, note: 'Elle est parfaite pour une balade entre les vignes.' },
    { id: 'bottes', slot: 'schuhe', fr: 'les bottes en caoutchouc', de: 'die Gummistiefel', price: 120, note: 'On les met pour se promener sur le bassin d’Arcachon à marée basse.' },
  ]),
  ...at('m-7', [
    { id: 'cire', slot: 'jacke', fr: 'le ciré jaune', de: 'der gelbe Regenmantel', price: 220, note: 'À l’origine, c’est le vêtement des marins. Il protège de la pluie et des embruns.' },
    { id: 'marin', slot: 'kopf', fr: 'la casquette de marin', de: 'die Matrosenmütze', price: 110, note: 'Jules Verne est né à Nantes, un port qui l’a fait rêver de voyages.' },
    { id: 'gilet', slot: 'jacke', fr: 'le gilet à boutons dorés', de: 'die Weste mit goldenen Knöpfen', price: 180, note: 'Une tenue digne des Machines de l’île, où un éléphant mécanique transporte des passagers.' },
    { id: 'goggles', slot: 'gesicht', fr: 'les lunettes d’inventeur', de: 'die Erfinderbrille', price: 140, note: 'Avec elles, on se croirait dans « Vingt mille lieues sous les mers ».' },
  ]),
  ...at('m-8', [
    { id: 'melon', slot: 'kopf', fr: 'le chapeau melon', de: 'die Melone', price: 140, note: 'Le peintre belge René Magritte en a mis dans plusieurs de ses tableaux.' },
    { id: 'echarpe-belge', slot: 'hals', fr: 'l’écharpe noir, jaune et rouge', de: 'der Schal in Belgiens Farben', price: 100, note: 'Noir, jaune, rouge : ce sont les couleurs du drapeau belge.' },
    { id: 'impermeable', slot: 'jacke', fr: 'l’imperméable', de: 'der Trenchcoat', price: 250, note: 'À Bruxelles, il pleut souvent. On y dit parfois « il drache » quand il pleut très fort.' },
    { id: 'gaufre', slot: 'oben', fr: 'le t-shirt gaufre', de: 'das Waffel-T-Shirt', price: 110, note: 'La gaufre de Bruxelles est rectangulaire et légère, celle de Liège est plus dense et plus sucrée.' },
  ]),
  ...at('m-9', [
    { id: 'tuque', slot: 'kopf', fr: 'la tuque', de: 'die Bommelmütze', price: 110, note: 'Au Québec, « une tuque » est un bonnet d’hiver.' },
    { id: 'carreaux', slot: 'oben', fr: 'la chemise à carreaux', de: 'das karierte Hemd', price: 140, note: 'Elle rappelle les bûcherons et les cabanes à sucre.' },
    { id: 'flechee', slot: 'hals', fr: 'la ceinture fléchée', de: 'der gewebte Pfeilgürtel', price: 200, note: 'Cette ceinture de laine tissée à la main est un symbole du Québec. On la voit au Carnaval.' },
    { id: 'parka', slot: 'jacke', fr: 'le parka', de: 'der Parka', price: 280, note: 'À Montréal, en janvier, la température descend souvent en dessous de moins dix degrés.' },
    { id: 'bottes-hiver', slot: 'schuhe', fr: 'les bottes d’hiver', de: 'die Winterstiefel', price: 160, note: 'On les enlève en entrant chez les gens, à cause de la neige.' },
  ]),
  ...at('m-10', [
    { id: 'boubou', slot: 'oben', whole: true, fr: 'le grand boubou', de: 'der Boubou', price: 300, note: 'Ce vêtement ample se porte au Sénégal les jours de fête, souvent en bazin brodé.' },
    { id: 'robe-wax', cut: 'frau', slot: 'oben', whole: true, fr: 'la robe en wax', de: 'das Kleid aus Wax-Stoff', price: 260, note: 'Le wax est un tissu de coton imprimé à la cire. Certains motifs portent un nom.' },
    { id: 'chemise-wax', cut: 'mann', slot: 'oben', fr: 'la chemise en wax', de: 'das Hemd aus Wax-Stoff', price: 160, note: 'On peut la faire faire sur mesure chez un tailleur.' },
    { id: 'moussor', cut: 'frau', slot: 'kopf', fr: 'le moussor', de: 'das Kopftuch aus Dakar', price: 150, note: 'Le mot vient du wolof. Le foulard se noue avec art, assorti à la robe.' },
    { id: 'perles', slot: 'hals', fr: 'le collier de perles', de: 'die Perlenkette', price: 130, note: 'Les perles colorées se vendent sur les marchés de Dakar.' },
    { id: 'sandales', slot: 'schuhe', fr: 'les sandales en cuir', de: 'die Ledersandalen', price: 110, note: 'Au Sénégal, le travail du cuir est un artisanat réputé.' },
  ]),
  ...at('m-11', [
    { id: 'coiffe', cut: 'frau', slot: 'kopf', fr: 'la coiffe alsacienne', de: 'die Elsässer Haube', price: 200, note: 'Ce grand nœud noir est devenu le symbole de l’Alsace.' },
    { id: 'alsacienne', cut: 'frau', slot: 'oben', whole: true, fr: 'le costume alsacien', de: 'die Elsässer Tracht', price: 300, note: 'La jupe rouge et le tablier varient selon les villages.' },
    { id: 'gilet-alsacien', cut: 'mann', slot: 'jacke', fr: 'le gilet alsacien', de: 'die rote Elsässer Weste', price: 220, note: 'Le costume traditionnel des hommes comporte souvent un gilet rouge.' },
    { id: 'noel', slot: 'oben', fr: 'le pull de Noël', de: 'der Weihnachtspulli', price: 140, note: 'Le marché de Noël de Strasbourg existe depuis 1570.' },
  ]),
  ...at('m-12', [
    { id: 'beret', slot: 'kopf', fr: 'le béret', de: 'das Béret', price: 130, note: 'On l’associe à Paris, mais il vient du Béarn, dans le sud-ouest de la France.' },
    { id: 'jupe-plissee', cut: 'frau', slot: 'unten', fr: 'la jupe plissée', de: 'der Faltenrock', price: 160, note: 'Elle va bien avec un béret et un sourire.' },
    { id: 'ballerines', cut: 'frau', slot: 'schuhe', fr: 'les ballerines', de: 'die Ballerinas', price: 150, note: 'Elles s’inspirent des chaussons de danse.' },
    { id: 'tweed', slot: 'jacke', fr: 'la veste en tweed', de: 'die Tweedjacke', price: 320, note: 'Le tweed vient d’Écosse, mais la haute couture parisienne l’a adopté.' },
    { id: 'robe-noire', cut: 'frau', slot: 'oben', whole: true, fr: 'la petite robe noire', de: 'das kleine Schwarze', price: 300, note: 'En 1926, Coco Chanel en a fait un classique de la mode.' },
    { id: 'robe-soir', cut: 'frau', slot: 'oben', whole: true, fr: 'la robe de soirée', de: 'das Abendkleid', price: 600, note: 'À réserver pour fêter le DELF B2 !' },
    { id: 'smoking', cut: 'mann', slot: 'jacke', fr: 'la veste de smoking', de: 'die Smokingjacke', price: 450, note: 'Un faux ami : en anglais, on dit « tuxedo » ou « dinner jacket ».' },
    { id: 'noeud-papillon', cut: 'mann', slot: 'hals', fr: 'le nœud papillon', de: 'die Fliege', price: 90, note: 'Le nom vient de sa forme : deux ailes, comme un papillon.' },
    { id: 'pantalon-costume', cut: 'mann', slot: 'unten', fr: 'le pantalon de costume', de: 'die Anzughose', price: 180, note: '« Le costume » désigne la veste et le pantalon assortis.' },
    { id: 'derbys', cut: 'mann', slot: 'schuhe', fr: 'les chaussures de ville', de: 'die Halbschuhe', price: 150, note: 'On les cire pour les faire briller.' },
  ]),
]

export interface Food {
  id: string
  fr: string
  de: string
  price: number
  /** Punkte auf dem Balken «Hunger» von Cerise */
  joy: number
  /** Kommt in den Napf, sonst wird es geworfen und aufgefangen. */
  bowl?: true
  note: string
}

/** Die Tagesportion gibt es einmal am Tag umsonst, damit Cerise nie von den Kirschen abhängt. */
export const dailyMeal = { id: 'napf', joy: 45 }

export const foods: Food[] = [
  { id: 'carotte', fr: 'la carotte', de: 'die Karotte', price: 5, joy: 10, note: 'Une carotte crue, ça croque et c’est léger.' },
  { id: 'biscuit', fr: 'le biscuit', de: 'der Hundekeks', price: 10, joy: 15, note: 'En forme d’os, évidemment.' },
  { id: 'croquettes', fr: 'les croquettes', de: 'das Trockenfutter', price: 15, joy: 25, bowl: true, note: 'Au Québec, on dit aussi « la moulée ».' },
  { id: 'os', fr: 'l’os à mâcher', de: 'der Kauknochen', price: 20, joy: 30, note: 'De quoi l’occuper pendant une dictée.' },
  { id: 'patee', fr: 'la pâtée', de: 'das Nassfutter', price: 30, joy: 45, bowl: true, note: 'Attention à l’accent : la pâtée pour chien, mais le pâté pour nous.' },
  { id: 'festin', fr: 'le festin', de: 'das Festmahl', price: 60, joy: 80, bowl: true, note: 'Poulet, riz et carottes, pour les grandes occasions.' },
]

/** Spielzeug bleibt, einmal gekauft, für immer. */
export const toys = [
  { id: 'balle', fr: 'la balle', de: 'der Ball', price: 80, note: '« Va chercher ! » C’est ce qu’on dit au chien en lançant la balle.' },
  { id: 'frisbee', fr: 'le frisbee', de: 'die Frisbeescheibe', price: 120, note: 'Cerise l’attrape au vol.' },
]

/** Reihenfolge in Schrank und Boutique: zuerst, was für die gewählte Figur geschnitten ist */
export function sortFor(body: 'frau' | 'mann' = 'frau', list: Garment[]): Garment[] {
  const ranks = body === 'mann' ? { mann: 0, alle: 1, frau: 2 } : { frau: 0, alle: 0, mann: 1 }
  return [...list].sort((a, b) => ranks[a.cut ?? 'alle'] - ranks[b.cut ?? 'alle'])
}

export const garmentById = new Map(garments.map((garment) => [garment.id, garment]))
