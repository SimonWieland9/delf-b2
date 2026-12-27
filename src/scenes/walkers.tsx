import { eyeColors, hairColors, skins, type Look } from '../lib/avatar'
import type { DogLook } from '../lib/dog'
import type { Extra } from './Avatar'

/** Leute auf dem Spaziergang. Was sie dabeihaben, zeigt auf einen Blick, wer da spricht. Masse wie bei der Figur, siehe Avatar.tsx. */

interface Walker {
  look: Look
  extra?: Extra
  dog?: DogLook
}

const look = (change: Partial<Look>): Look => ({ skin: skins[1], hair: 'kurz', hairColor: hairColors[1], eyes: eyeColors[0], figure: 'mittel', wear: { oben: 'manches', unten: 'jean', schuhe: 'baskets' }, ...change })
const man = (change: Partial<Look>) => look({ body: 'mann', ...change })

const line = (d: string, color: string, width: number) => <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />

const bike = (
  <g>
    {[-26, 74].map((x) => (
      <g key={x}>
        <circle cx={x} cy="218" r="28" fill="none" stroke="#262447" strokeWidth="5" />
        <circle cx={x} cy="218" r="4" fill="#262447" />
      </g>
    ))}
    {line('M-26 218L-8 170H48L22 216H-26M22 216L-8 170M48 170L74 218M48 170L44 152H32', '#d0123f', 5)}
    {line('M-10 170L-14 160M-24 158H-4', '#262447', 6)}
  </g>
)
const cat = (
  <g fill="#e08a3c">
    <path d="M-6 246Q-10 214 8 206Q26 210 26 246z" />
    <path d="M-10 204L-10 180L0 188H14L24 180V204Q20 216 7 216T-10 204z" />
    {line('M24 240Q42 238 38 216', '#e08a3c', 7)}
    <g fill="#262447">
      <circle cx="1" cy="199" r="2.200" />
      <circle cx="13" cy="199" r="2.200" />
      <path d="M5 205h4l-2 3z" />
    </g>
  </g>
)
const guitar = (
  <g>
    {line('M92 142L34 106', '#4a2d20', 7)}
    <path d="M36 98L24 100L26 110L36 114z" fill="#262447" />
    <path d="M84 126Q98 118 106 130Q122 130 124 148Q122 170 102 168Q88 168 86 154Q74 146 84 126z" fill="#d9863a" />
    <circle cx="98" cy="146" r="7" fill="#4a2d20" />
    {line('M110 158L100 150', '#262447', 4)}
  </g>
)
const parcel = (
  <g>
    <path d="M44 126H116V170H44z" fill="#c98f55" />
    <path d="M74 126H86V170H74z" fill="#f3d79a" />
    <path d="M92 152h18v12h-18z" fill="#fffaf0" />
  </g>
)
const letters = (
  <g>
    <path d="M22 148H60V174H22z" fill="#fffaf0" stroke="#262447" strokeWidth="2" />
    {line('M23 149L41 163L59 149', '#262447', 2)}
    <path d="M50 151h7v7h-7z" fill="#d0123f" />
  </g>
)
const rod = (
  <g>
    {line('M52 178L-28 24', '#8a4b3c', 4.5)}
    {line('M-28 24V176', '#8291b4', 1.8)}
    <circle cx="-28" cy="180" r="6" fill="#d0123f" />
  </g>
)
const camera = (
  <g>
    {line('M62 104L58 124M98 104L102 124', '#262447', 3)}
    <path d="M70 118h20l3 6h11v28H56v-28h11z" fill="#262447" />
    <circle cx="80" cy="138" r="10.500" fill="#dfe6f2" />
    <circle cx="80" cy="138" r="6" fill="#2f7fd0" />
  </g>
)
const phone = (
  <g>
    <rect x="36" y="142" width="19" height="32" rx="4" fill="#262447" />
    <rect x="39" y="146" width="13" height="22" fill="#8fd3f7" />
  </g>
)
const baguette = (
  <g>
    {line('M20 184L66 112', '#d9863a', 14)}
    {line('M28 164L38 168M38 148L48 152M48 132L58 136', '#f3d79a', 3.5)}
  </g>
)
const flowers = (
  <g>
    <path d="M30 150H62L48 188z" fill="#fffaf0" />
    {line('M38 152L34 138M46 152V132M54 152L60 138', '#23765f', 3)}
    {[
      [32, 134],
      [46, 126],
      [61, 134],
      [40, 144],
      [54, 144],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="8" fill={x % 4 ? '#d0123f' : '#ff7d92'} />
    ))}
  </g>
)
const rake = (
  <g>
    {line('M42 246V84', '#8a4b3c', 5)}
    {line('M20 84H64M22 84V70M32 84V70M42 84V70M52 84V70M62 84V70', '#5d6b93', 4.5)}
  </g>
)
const clipboard = (
  <g>
    <rect x="24" y="136" width="36" height="46" rx="3" fill="#8a4b3c" />
    <path d="M28 142h28v36H28z" fill="#fffaf0" />
    {line('M33 150h18M33 158h18M33 166h11', '#5d6b93', 2.5)}
    <path d="M36 132h12v7H36z" fill="#8291b4" />
  </g>
)
const map = (
  <g>
    <path d="M14 142L32 136L50 142L68 136V172L50 178L32 172L14 178z" fill="#fffaf0" stroke="#262447" strokeWidth="2" strokeLinejoin="round" />
    {line('M32 136V172M50 142V178', '#a9b8d6', 2)}
    {line('M20 168L30 154L44 162L60 146', '#d0123f', 3)}
  </g>
)
const cane = line('M44 246V166Q44 152 32 154', '#8a4b3c', 6)
const rubbish = (
  <g>
    <path d="M32 172Q8 196 16 236Q38 248 62 236Q70 196 50 172z" fill="#ffc21f" />
    <path d="M32 162h18l-2 12H34z" fill="#d99a1c" />
  </g>
)
const helmet = <path d="M46 50Q46 8 80 8T114 50Q80 36 46 50z" fill="#ffc93d" stroke="#262447" strokeWidth="2.500" />
const headband = <path d="M49 50Q80 32 111 50V40Q80 22 49 40z" fill="#d0123f" />
const police = (
  <g>
    <path d="M44 34Q40 12 80 8Q120 12 116 34Q80 24 44 34z" fill="#1f2c5c" />
    <path d="M48 34Q80 24 112 34V46Q80 34 48 46z" fill="#14204a" />
    <path d="M50 46Q80 34 110 46Q80 54 50 46z" fill="#0c132e" />
    <path d="M80 13l3 6 6.500.8-4.800 4.500 1.300 6.500-6-3.200-6 3.200 1.300-6.500-4.800-4.500 6.500-.8z" fill="#ffc93d" />
  </g>
)
const badge = <path d="M90 118h13v9q-6 7-13 0z" fill="#ffc93d" />

/** Schlüssel wie in den Begegnungen (walks.ts) */
export const walkers: Record<string, Walker> = {
  'r-1': { look: look({ hair: 'wellen', hairColor: hairColors[3], wear: { oben: 'pull-bordeaux', unten: 'jean', schuhe: 'baskets', hals: 'echarpe' } }) },
  'r-2': { look: man({ skin: skins[3], hair: 'kurz', hairColor: hairColors[0], figure: 'schmal', wear: { oben: 'debardeur', unten: 'short', schuhe: 'baskets-noires' } }), extra: { front: headband } },
  'r-3': { look: look({ child: true, skin: skins[1], hair: 'zoepfe', hairColor: hairColors[4], eyes: eyeColors[3], wear: { oben: 'robe-ete', schuhe: 'baskets' } }) },
  'r-4': { look: man({ skin: skins[0], hair: 'strubbel', hairColor: hairColors[4], wear: { oben: 'polo', unten: 'short', schuhe: 'sandales', gesicht: 'soleil', kopf: 'chapeau-paille' } }), extra: { front: map } },
  'r-5': { look: look({ skin: skins[4], hair: 'locken', hairColor: hairColors[0], figure: 'kraeftig', wear: { oben: 'manches', jacke: 'impermeable', unten: 'jean', schuhe: 'bottes' } }) },
  'r-6': { look: man({ beard: 'schnauz', skin: skins[0], hairColor: hairColors[9], eyes: eyeColors[4], wear: { oben: 'carreaux', jacke: 'gilet', unten: 'velours', schuhe: 'derbys', gesicht: 'lunettes', kopf: 'casquette' } }), extra: { front: cane } },
  'r-7': { look: look({ skin: skins[2], hair: 'zopf', hairColor: hairColors[2], wear: { oben: 'manches', unten: 'jean', schuhe: 'baskets', tasche: 'sac-toile' } }) },
  'r-8': { look: man({ beard: 'stoppeln', skin: skins[4], hair: 'raspel', hairColor: hairColors[0], wear: { oben: 'polo', unten: 'chino', schuhe: 'baskets-noires', kopf: 'casquette' } }), extra: { front: parcel } },
  'r-9': { look: look({ skin: skins[2], hair: 'pony', hairColor: hairColors[0], figure: 'schmal', wear: { oben: 'sweat', unten: 'jean', schuhe: 'baskets', gesicht: 'lunettes' } }), extra: { front: clipboard } },
  'r-10': { look: man({ beard: 'vollbart', skin: skins[2], hairColor: hairColors[2], figure: 'kraeftig', wear: { oben: 'carreaux', unten: 'velours', schuhe: 'bottes', kopf: 'chapeau-paille' } }), extra: { front: rake } },
  'r-11': { look: look({ skin: skins[1], hair: 'bob', hairColor: hairColors[6], eyes: eyeColors[2], wear: { oben: 'mariniere', unten: 'jupe-jean', schuhe: 'baskets' } }) },
  'r-12': { look: man({ skin: skins[1], hair: 'kurz', hairColor: hairColors[1], figure: 'schmal', wear: { oben: 'tshirt-noir', unten: 'short', schuhe: 'baskets' } }), extra: { behind: bike, front: helmet } },
  'r-13': { look: look({ skin: skins[0], hair: 'dutt', hairColor: hairColors[3], figure: 'kraeftig', wear: { oben: 'manches', jacke: 'veste-chef', unten: 'jean', schuhe: 'baskets' } }), extra: { front: baguette } },
  'r-14': { look: man({ skin: skins[3], hair: 'glatze', hairColor: hairColors[1], beard: 'kinnbart', wear: { oben: 'pull-bordeaux', unten: 'chino', schuhe: 'derbys' } }) },
  'r-15': { look: look({ skin: skins[1], hair: 'bob', hairColor: hairColors[9], wear: { oben: 'chemisier-soie', unten: 'jupe-plissee', schuhe: 'ballerines', hals: 'perles' } }), extra: { front: cat } },
  'r-16': { look: man({ skin: skins[5], hair: 'afro', hairColor: hairColors[0], wear: { oben: 'chemise-lin', unten: 'jean', schuhe: 'espadrilles' } }), extra: { front: guitar } },
  'r-17': { look: look({ skin: skins[2], hair: 'bob', hairColor: hairColors[1], wear: { oben: 'tshirt-noir', jacke: 'blazer', unten: 'pantalon-costume', schuhe: 'derbys' } }), extra: { front: <>{badge}{police}</> } },
  'r-18': { look: man({ child: true, skin: skins[4], hair: 'kurzlocken', hairColor: hairColors[0], wear: { oben: 'sweat', unten: 'short', schuhe: 'baskets' } }) },
  'r-19': { look: look({ skin: skins[3], hair: 'lang', hairColor: hairColors[0], wear: { oben: 'chemisier-soie', jacke: 'blazer', unten: 'jean', schuhe: 'ballerines' } }) },
  'r-20': { look: man({ skin: skins[1], hair: 'kurz', hairColor: hairColors[3], wear: { oben: 'polo', jacke: 'cire', unten: 'short', schuhe: 'baskets-noires', kopf: 'casquette' } }), extra: { front: letters } },
  'r-21': { look: man({ beard: 'stoppeln', skin: skins[2], hair: 'tolle', hairColor: hairColors[1], eyes: eyeColors[2], wear: { oben: 'tshirt', jacke: 'aviateur', unten: 'jean', schuhe: 'baskets' } }) },
  'r-22': { look: look({ skin: skins[5], hair: 'afro', hairColor: hairColors[0], wear: { oben: 'tshirt', unten: 'jean', schuhe: 'bottes' } }), extra: { front: rubbish } },
  'r-23': { look: man({ skin: skins[1], hair: 'scheitel', hairColor: hairColors[9], wear: { oben: 'manches', jacke: 'parka', unten: 'velours', schuhe: 'randonnee' } }) },
  'r-24': { look: look({ skin: skins[3], hair: 'dutt', hairColor: hairColors[1], wear: { oben: 'manches', jacke: 'gilet', unten: 'jean', schuhe: 'bottes' } }), extra: { front: flowers } },
  'r-25': { look: man({ beard: 'vollbart', skin: skins[0], hairColor: hairColors[6], figure: 'kraeftig', wear: { oben: 'carreaux', unten: 'jean', schuhe: 'randonnee' } }), dog: { breed: 'bouvier', coat: 0, eyes: '#3a2a35', scarf: '#2f7fd0' } },
  'r-26': { look: look({ skin: skins[4], hair: 'zopf', hairColor: hairColors[0], wear: { oben: 'polo', unten: 'jean', schuhe: 'baskets-noires' } }), extra: { front: camera } },
  'r-27': { look: man({ skin: skins[2], hair: 'undercut', hairColor: hairColors[0], wear: { oben: 'chemise-lin', jacke: 'blazer', unten: 'pantalon-costume', schuhe: 'derbys' } }), extra: { front: phone } },
  'r-28': { look: look({ skin: skins[0], hair: 'kurz', hairColor: hairColors[9], eyes: eyeColors[3], wear: { oben: 'manches', jacke: 'parka', unten: 'jean', schuhe: 'randonnee', gesicht: 'lunettes' } }) },
  'r-29': { look: man({ beard: 'stoppeln', skin: skins[3], hairColor: hairColors[9], wear: { oben: 'mariniere', unten: 'velours', schuhe: 'bottes', kopf: 'bonnet' } }), extra: { front: rod } },
  'r-30': { look: look({ skin: skins[2], hair: 'pony', hairColor: hairColors[2], wear: { oben: 'pull-bordeaux', unten: 'jupe-plissee', schuhe: 'ballerines' } }) },
}

/** Milo aus der Situation «in-2» */
export const guestLook: Look = look({ body: 'mann', child: true, skin: skins[1], hair: 'strubbel', hairColor: hairColors[4], eyes: eyeColors[3], wear: { oben: 'gaufre', unten: 'legging' } })
