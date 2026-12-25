/**
 * Verben für das Verbtraining, die wichtigsten zuerst.
 * Format: Infinitiv | Deutsch | présent (sechs Formen, bei unpersönlichen nur il) | Futurstamm | Partizip | Hilfsverb | Subjonctif, falls eigen.
 * Verben auf -er und regelmässige auf -ir brauchen nur die ersten beiden Angaben, der Rest wird gebildet.
 */
export const verbLines = `
être|sein|suis,es,est,sommes,êtes,sont|ser|été|avoir|sois,sois,soit,soyons,soyez,soient
avoir|haben|ai,as,a,avons,avez,ont|aur|eu|avoir|aie,aies,ait,ayons,ayez,aient
aller|gehen, fahren|vais,vas,va,allons,allez,vont|ir|allé|être|aille,ailles,aille,allions,alliez,aillent
faire|machen|fais,fais,fait,faisons,faites,font|fer|fait|avoir|fasse,fasses,fasse,fassions,fassiez,fassent
pouvoir|können|peux,peux,peut,pouvons,pouvez,peuvent|pourr|pu|avoir|puisse,puisses,puisse,puissions,puissiez,puissent
vouloir|wollen|veux,veux,veut,voulons,voulez,veulent|voudr|voulu|avoir|veuille,veuilles,veuille,voulions,vouliez,veuillent
devoir|müssen, sollen|dois,dois,doit,devons,devez,doivent|devr|dû|avoir
savoir|wissen, können|sais,sais,sait,savons,savez,savent|saur|su|avoir|sache,saches,sache,sachions,sachiez,sachent
falloir|müssen, nötig sein|faut|faudr|fallu|avoir|faille
prendre|nehmen|prends,prends,prend,prenons,prenez,prennent|prendr|pris|avoir
venir|kommen|viens,viens,vient,venons,venez,viennent|viendr|venu|être
dire|sagen|dis,dis,dit,disons,dites,disent|dir|dit|avoir
voir|sehen|vois,vois,voit,voyons,voyez,voient|verr|vu|avoir
mettre|setzen, stellen, legen|mets,mets,met,mettons,mettez,mettent|mettr|mis|avoir
parler|sprechen
finir|beenden
choisir|wählen
attendre|warten auf|attends,attends,attend,attendons,attendez,attendent|attendr|attendu|avoir
partir|weggehen, abreisen|pars,pars,part,partons,partez,partent|partir|parti|être
croire|glauben|crois,crois,croit,croyons,croyez,croient|croir|cru|avoir
écrire|schreiben|écris,écris,écrit,écrivons,écrivez,écrivent|écrir|écrit|avoir
lire|lesen|lis,lis,lit,lisons,lisez,lisent|lir|lu|avoir
connaître|kennen|connais,connais,connaît,connaissons,connaissez,connaissent|connaîtr|connu|avoir
comprendre|verstehen|comprends,comprends,comprend,comprenons,comprenez,comprennent|comprendr|compris|avoir
tenir|halten|tiens,tiens,tient,tenons,tenez,tiennent|tiendr|tenu|avoir
recevoir|erhalten|reçois,reçois,reçoit,recevons,recevez,reçoivent|recevr|reçu|avoir
vivre|leben|vis,vis,vit,vivons,vivez,vivent|vivr|vécu|avoir
acheter|kaufen
manger|essen
commencer|anfangen
préférer|lieber mögen, vorziehen
appeler|rufen, anrufen
envoyer|schicken|envoie,envoies,envoie,envoyons,envoyez,envoient|enverr|envoyé|avoir
essayer|versuchen
sortir|hinausgehen, ausgehen|sors,sors,sort,sortons,sortez,sortent|sortir|sorti|être
devenir|werden|deviens,deviens,devient,devenons,devenez,deviennent|deviendr|devenu|être
apprendre|lernen|apprends,apprends,apprend,apprenons,apprenez,apprennent|apprendr|appris|avoir
répondre|antworten|réponds,réponds,répond,répondons,répondez,répondent|répondr|répondu|avoir
perdre|verlieren|perds,perds,perd,perdons,perdez,perdent|perdr|perdu|avoir
rendre|zurückgeben; machen (mit Adjektiv)|rends,rends,rend,rendons,rendez,rendent|rendr|rendu|avoir
réussir|gelingen, bestehen
réfléchir|nachdenken
boire|trinken|bois,bois,boit,buvons,buvez,boivent|boir|bu|avoir
suivre|folgen|suis,suis,suit,suivons,suivez,suivent|suivr|suivi|avoir
ouvrir|öffnen|ouvre,ouvres,ouvre,ouvrons,ouvrez,ouvrent|ouvrir|ouvert|avoir
offrir|schenken, anbieten|offre,offres,offre,offrons,offrez,offrent|offrir|offert|avoir
permettre|erlauben|permets,permets,permet,permettons,permettez,permettent|permettr|permis|avoir
obtenir|erhalten, erreichen|obtiens,obtiens,obtient,obtenons,obtenez,obtiennent|obtiendr|obtenu|avoir
se lever|aufstehen
se souvenir|sich erinnern|souviens,souviens,souvient,souvenons,souvenez,souviennent|souviendr|souvenu|être
dormir|schlafen|dors,dors,dort,dormons,dormez,dorment|dormir|dormi|avoir
sentir|fühlen, riechen|sens,sens,sent,sentons,sentez,sentent|sentir|senti|avoir
servir|dienen, servieren|sers,sers,sert,servons,servez,servent|servir|servi|avoir
courir|rennen|cours,cours,court,courons,courez,courent|courr|couru|avoir
produire|produzieren|produis,produis,produit,produisons,produisez,produisent|produir|produit|avoir
réduire|verringern|réduis,réduis,réduit,réduisons,réduisez,réduisent|réduir|réduit|avoir
construire|bauen|construis,construis,construit,construisons,construisez,construisent|construir|construit|avoir
craindre|fürchten|crains,crains,craint,craignons,craignez,craignent|craindr|craint|avoir
rejoindre|treffen, sich anschliessen|rejoins,rejoins,rejoint,rejoignons,rejoignez,rejoignent|rejoindr|rejoint|avoir
éteindre|ausschalten, löschen|éteins,éteins,éteint,éteignons,éteignez,éteignent|éteindr|éteint|avoir
accueillir|empfangen, aufnehmen|accueille,accueilles,accueille,accueillons,accueillez,accueillent|accueiller|accueilli|avoir
convaincre|überzeugen|convaincs,convaincs,convainc,convainquons,convainquez,convainquent|convaincr|convaincu|avoir
résoudre|lösen|résous,résous,résout,résolvons,résolvez,résolvent|résoudr|résolu|avoir
valoir|wert sein|vaux,vaux,vaut,valons,valez,valent|vaudr|valu|avoir|vaille,vailles,vaille,valions,valiez,vaillent
plaire|gefallen|plais,plais,plaît,plaisons,plaisez,plaisent|plair|plu|avoir
rire|lachen|ris,ris,rit,rions,riez,rient|rir|ri|avoir
naître|geboren werden|nais,nais,naît,naissons,naissez,naissent|naîtr|né|être
mourir|sterben|meurs,meurs,meurt,mourons,mourez,meurent|mourr|mort|être
conclure|abschliessen, folgern|conclus,conclus,conclut,concluons,concluez,concluent|conclur|conclu|avoir
étudier|studieren
créer|schaffen
agir|handeln
protéger|schützen
jeter|werfen
se rappeler|sich erinnern an
s’asseoir|sich setzen|assieds,assieds,assied,asseyons,asseyez,asseyent|assiér|assis|être
pleuvoir|regnen|pleut|pleuvr|plu|avoir|pleuve
battre|schlagen|bats,bats,bat,battons,battez,battent|battr|battu|avoir
peindre|malen|peins,peins,peint,peignons,peignez,peignent|peindr|peint|avoir
atteindre|erreichen|atteins,atteins,atteint,atteignons,atteignez,atteignent|atteindr|atteint|avoir
se plaindre|sich beklagen|plains,plains,plaint,plaignons,plaignez,plaignent|plaindr|plaint|être
acquérir|erwerben|acquiers,acquiers,acquiert,acquérons,acquérez,acquièrent|acquerr|acquis|avoir
vaincre|besiegen|vaincs,vaincs,vainc,vainquons,vainquez,vainquent|vaincr|vaincu|avoir
fuir|fliehen|fuis,fuis,fuit,fuyons,fuyez,fuient|fuir|fui|avoir
interdire|verbieten|interdis,interdis,interdit,interdisons,interdisez,interdisent|interdir|interdit|avoir
contredire|widersprechen|contredis,contredis,contredit,contredisons,contredisez,contredisent|contredir|contredit|avoir
nuire|schaden|nuis,nuis,nuit,nuisons,nuisez,nuisent|nuir|nui|avoir
suffire|genügen|suffis,suffis,suffit,suffisons,suffisez,suffisent|suffir|suffi|avoir
haïr|hassen|hais,hais,hait,haïssons,haïssez,haïssent|haïr|haï|avoir
mentir|lügen|mens,mens,ment,mentons,mentez,mentent|mentir|menti|avoir
conduire|fahren, lenken|conduis,conduis,conduit,conduisons,conduisez,conduisent|conduir|conduit|avoir
traduire|übersetzen|traduis,traduis,traduit,traduisons,traduisez,traduisent|traduir|traduit|avoir
détruire|zerstören|détruis,détruis,détruit,détruisons,détruisez,détruisent|détruir|détruit|avoir
introduire|einführen|introduis,introduis,introduit,introduisons,introduisez,introduisent|introduir|introduit|avoir
souffrir|leiden|souffre,souffres,souffre,souffrons,souffrez,souffrent|souffrir|souffert|avoir
découvrir|entdecken|découvre,découvres,découvre,découvrons,découvrez,découvrent|découvrir|découvert|avoir
défendre|verteidigen; verbieten|défends,défends,défend,défendons,défendez,défendent|défendr|défendu|avoir
prévoir|vorsehen, voraussehen|prévois,prévois,prévoit,prévoyons,prévoyez,prévoient|prévoir|prévu|avoir
promettre|versprechen|promets,promets,promet,promettons,promettez,promettent|promettr|promis|avoir
admettre|zugeben, zulassen|admets,admets,admet,admettons,admettez,admettent|admettr|admis|avoir
paraître|scheinen, erscheinen|parais,parais,paraît,paraissons,paraissez,paraissent|paraîtr|paru|avoir
disparaître|verschwinden|disparais,disparais,disparaît,disparaissons,disparaissez,disparaissent|disparaîtr|disparu|avoir
reconnaître|erkennen, anerkennen|reconnais,reconnais,reconnaît,reconnaissons,reconnaissez,reconnaissent|reconnaîtr|reconnu|avoir
décevoir|enttäuschen|déçois,déçois,déçoit,décevons,décevez,déçoivent|décevr|déçu|avoir
apercevoir|erblicken|aperçois,aperçois,aperçoit,apercevons,apercevez,aperçoivent|apercevr|aperçu|avoir
vendre|verkaufen|vends,vends,vend,vendons,vendez,vendent|vendr|vendu|avoir
descendre|hinuntergehen, aussteigen|descends,descends,descend,descendons,descendez,descendent|descendr|descendu|être
dépendre|abhängen|dépends,dépends,dépend,dépendons,dépendez,dépendent|dépendr|dépendu|avoir
élire|wählen (in ein Amt)|élis,élis,élit,élisons,élisez,élisent|élir|élu|avoir
décrire|beschreiben|décris,décris,décrit,décrivons,décrivez,décrivent|décrir|décrit|avoir
s’inscrire|sich anmelden|inscris,inscris,inscrit,inscrivons,inscrivez,inscrivent|inscrir|inscrit|être
se taire|schweigen|tais,tais,tait,taisons,taisez,taisent|tair|tu|être
satisfaire|zufriedenstellen|satisfais,satisfais,satisfait,satisfaisons,satisfaites,satisfont|satisfer|satisfait|avoir|satisfasse,satisfasses,satisfasse,satisfassions,satisfassiez,satisfassent
soutenir|unterstützen|soutiens,soutiens,soutient,soutenons,soutenez,soutiennent|soutiendr|soutenu|avoir
maintenir|aufrechterhalten|maintiens,maintiens,maintient,maintenons,maintenez,maintiennent|maintiendr|maintenu|avoir
appartenir|gehören|appartiens,appartiens,appartient,appartenons,appartenez,appartiennent|appartiendr|appartenu|avoir
parvenir|gelangen, es schaffen|parviens,parviens,parvient,parvenons,parvenez,parviennent|parviendr|parvenu|être
intervenir|eingreifen|interviens,interviens,intervient,intervenons,intervenez,interviennent|interviendr|intervenu|être
prévenir|benachrichtigen, vorbeugen|préviens,préviens,prévient,prévenons,prévenez,préviennent|préviendr|prévenu|avoir
revenir|zurückkommen|reviens,reviens,revient,revenons,revenez,reviennent|reviendr|revenu|être
entreprendre|unternehmen|entreprends,entreprends,entreprend,entreprenons,entreprenez,entreprennent|entreprendr|entrepris|avoir
surprendre|überraschen|surprends,surprends,surprend,surprenons,surprenez,surprennent|surprendr|surpris|avoir
poursuivre|fortsetzen, verfolgen|poursuis,poursuis,poursuit,poursuivons,poursuivez,poursuivent|poursuivr|poursuivi|avoir
exclure|ausschliessen|exclus,exclus,exclut,excluons,excluez,excluent|exclur|exclu|avoir
payer|bezahlen
employer|anwenden, beschäftigen
s’inquiéter|sich Sorgen machen
espérer|hoffen
élever|erziehen; erhöhen
se promener|spazieren gehen
changer|ändern, wechseln
annoncer|ankündigen
investir|investieren
enrichir|bereichern
`

/** Passé simple zum Wiedererkennen: Infinitiv | il | ils. Regelmässig sind -er (il parla, ils parlèrent) und -ir wie finir (il finit, ils finirent). */
export const pastSimple = `
être|fut|furent
avoir|eut|eurent
aller|alla|allèrent
faire|fit|firent
dire|dit|dirent
voir|vit|virent
venir|vint|vinrent
devenir|devint|devinrent
tenir|tint|tinrent
prendre|prit|prirent
mettre|mit|mirent
pouvoir|put|purent
vouloir|voulut|voulurent
devoir|dut|durent
savoir|sut|surent
croire|crut|crurent
recevoir|reçut|reçurent
lire|lut|lurent
connaître|connut|connurent
vivre|vécut|vécurent
courir|courut|coururent
boire|but|burent
écrire|écrivit|écrivirent
répondre|répondit|répondirent
perdre|perdit|perdirent
partir|partit|partirent
ouvrir|ouvrit|ouvrirent
construire|construisit|construisirent
craindre|craignit|craignirent
naître|naquit|naquirent
mourir|mourut|moururent
falloir|fallut|
`
  .trim()
  .split('\n')
  .map((line) => line.split('|'))
