/* Original Class 2 phonics practice content. Each word: spelling, picture cue, grapheme chunks, focus spelling. */
const level = (id,title,icon,tint,desc,rule,rows) => ({id,title,icon,tint,desc,rule,words:rows.trim().split('\n').map(row=>{const [word,pic,chunks,focus]=row.split('|');return {word,pic,chunks:chunks.split(' '),focus,level:id}})});
const LEVELS=[
level(1,'Letter sounds','Aa','#e6deff','Hear and spot beginning sounds.','Letters represent sounds. Say each word slowly and listen for the focus letter. M in moon, S in sun, and T in tap begin with different sounds. X in box represents two sounds together at the end.',`
sun|☀️|s u n|s
moon|🌙|m oo n|m
fish|🐟|f i sh|f
cat|🐱|c a t|c
apple|🍎|a p p le|a
dog|🐶|d o g|d
ball|⚽|b a ll|b
hat|🧢|h a t|h
jam|🍓|j a m|j
kite|🪁|k i t e|k
leaf|🍃|l ea f|l
nest|🪺|n e s t|n
pig|🐷|p i g|p
rug|🟫|r u g|r
tent|⛺|t e n t|t
van|🚐|v a n|v
zoo|🦒|z oo|z
egg|🥚|e gg|e
goat|🐐|g oa t|g
ink|🖋️|i n k|i
octopus|🐙|oc to pus|o
queen|👑|qu ee n|qu
umbrella|☂️|um bre lla|u
web|🕸️|w e b|w
yak|🐂|y a k|y
box|📦|b o x|x
`),
level(2,'Short vowels & CVC','🐱','#ffead7','Blend three sounds: c-a-t.','A CVC word has a consonant, vowel and consonant. Use the short vowel sound as in cat, bed, pig, pot and sun. Stretch the sounds, then blend them together.',`
cat|🐱|c a t|a
bat|🦇|b a t|a
map|🗺️|m a p|a
jam|🍓|j a m|a
bed|🛏️|b e d|e
pen|🖊️|p e n|e
hen|🐔|h e n|e
leg|🦵|l e g|e
pig|🐷|p i g|i
pin|📌|p i n|i
lip|👄|l i p|i
big|🐘|b i g|i
dog|🐶|d o g|o
pot|🍲|p o t|o
log|🪵|l o g|o
box|📦|b o x|o
sun|☀️|s u n|u
cup|☕|c u p|u
bus|🚌|b u s|u
bug|🐞|b u g|u
`),
level(3,'Consonant digraphs','sh','#d6f3e7','Two letters can make one sound.','A digraph is two letters that work together. In ship, sh makes one sound; ch in chair, th in thumb, wh in whale and ck in duck are other examples. Th has two common sounds, as in thin and this.',`
ship|🚢|sh i p|sh
shop|🏪|sh o p|sh
shell|🐚|sh e ll|sh
fish|🐟|f i sh|sh
chair|🪑|ch air|ch
cheese|🧀|ch ee s e|ch
chick|🐥|ch i ck|ch
peach|🍑|p ea ch|ch
thumb|👍|th u m b|th
thin|📏|th i n|th
bath|🛁|b a th|th
whale|🐋|wh a l e|wh
wheel|🛞|wh ee l|wh
duck|🦆|d u ck|ck
clock|🕰️|c l o ck|ck
phone|📱|ph o n e|ph
`),
level(4,'Consonant blends','bl','#dce8ff','Hear both consonants in a blend.','In a blend, each consonant keeps its own sound. In frog, you hear f and r. Try bl, cl, fl, gr, tr, st, sp and sk. Say each sound before blending.',`
frog|🐸|f r o g|fr
flag|🚩|f l a g|fl
plum|🍑|p l u m|pl
clap|👏|c l a p|cl
crab|🦀|c r a b|cr
brush|🖌️|b r u sh|br
glass|🥛|g l a ss|gl
grass|🌱|g r a ss|gr
truck|🚚|t r u ck|tr
drum|🥁|d r u m|dr
star|⭐|s t ar|st
spoon|🥄|s p oo n|sp
skate|🛼|s k a t e|sk
snail|🐌|s n ai l|sn
black|⬛|b l a ck|bl
swim|🏊|s w i m|sw
`),
level(5,'Magic E','🪄','#fae5f4','Meet the silent e at the end.','A final silent e often makes the earlier vowel say its letter name: cap → cape, kit → kite, hop → hope, cub → cube. The e is not a separate sound. There are exceptions such as have and give.',`
cake|🎂|c a k e|a
gate|🚪|g a t e|a
cape|🦸|c a p e|a
plane|✈️|p l a n e|a
kite|🪁|k i t e|i
bike|🚲|b i k e|i
lime|🍋|l i m e|i
slide|🛝|s l i d e|i
rose|🌹|r o s e|o
home|🏠|h o m e|o
bone|🦴|b o n e|o
cone|🍦|c o n e|o
cube|🧊|c u b e|u
tube|🧪|t u b e|u
flute|🎶|f l u t e|u
`),
level(6,'Vowel teams','ai','#fff0c7','Explore ai, ay, ee, ea, oa and ow.','Some vowels team up to make one sound: ai in rain and ay in play; ee in tree and ea in leaf; oa in boat and ow in snow. These spellings can also have other sounds in some words.',`
rain|🌧️|r ai n|ai
train|🚆|t r ai n|ai
snail|🐌|s n ai l|ai
day|🌞|d ay|ay
play|🛝|p l ay|ay
tray|🧺|t r ay|ay
tree|🌳|t r ee|ee
bee|🐝|b ee|ee
feet|🦶|f ee t|ee
leaf|🍃|l ea f|ea
beach|🏖️|b ea ch|ea
pea|🫛|p ea|ea
boat|🚤|b oa t|oa
goat|🐐|g oa t|oa
coat|🧥|c oa t|oa
snow|❄️|s n ow|ow
crow|🐦‍⬛|c r ow|ow
blow|💨|b l ow|ow
`),
level(7,'Bossy R','ar','#d4ecff','Vowels followed by r sound different.','The letter r changes the vowel sound before it. Listen to ar in car, or in fork, er in fern, ir in bird and ur in turn. Accent differences are normal, and er, ir, and ur may sound alike.',`
car|🚗|c ar|ar
star|⭐|s t ar|ar
park|🏞️|p ar k|ar
farm|🚜|f ar m|ar
fork|🍴|f or k|or
corn|🌽|c or n|or
storm|⛈️|s t or m|or
horse|🐴|h or s e|or
fern|🌿|f er n|er
herd|🐄|h er d|er
bird|🐦|b ir d|ir
shirt|👕|sh ir t|ir
girl|👧|g ir l|ir
turn|↪️|t ur n|ur
surf|🏄|s ur f|ur
burn|🔥|b ur n|ur
`),
level(8,'Other vowel sounds','oo','#e6dfff','Discover oo, ou, ow, oi and oy.','Oo can sound as in moon or book. Ou in cloud and ow in cow can have the same sound. Oi in coin and oy in toy can have another shared sound. Hear each word first.',`
moon|🌙|m oo n|oo
spoon|🥄|s p oo n|oo
boot|🥾|b oo t|oo
book|📚|b oo k|oo
foot|🦶|f oo t|oo
wool|🧶|w oo l|oo
cloud|☁️|c l ou d|ou
house|🏠|h ou s e|ou
mouth|👄|m ou th|ou
cow|🐄|c ow|ow
owl|🦉|ow l|ow
crown|👑|c r ow n|ow
coin|🪙|c oi n|oi
boil|♨️|b oi l|oi
toy|🧸|t oy|oy
boy|👦|b oy|oy
`),
level(9,'Silent letters','kn','#ffe1d8','Spot letters we do not say.','Some words contain a letter that is not pronounced. K is silent in knee and knife; w is silent in write and wrist; b is silent at the end of lamb and comb.',`
knee|🦵|kn ee|kn
knife|🔪|kn i f e|kn
knock|🚪|kn o ck|kn
knot|🪢|kn o t|kn
write|✍️|wr i t e|wr
wrist|⌚|wr i s t|wr
wrap|🎁|wr a p|wr
wrong|❌|wr o ng|wr
lamb|🐑|l a mb|mb
comb|🪮|c o mb|mb
thumb|👍|th u mb|mb
crumb|🍞|c r u mb|mb
`),
level(10,'Syllable detectives','👏','#d9f3ef','Clap the beats in longer words.','A syllable is a beat in a spoken word, built around a vowel sound. Clap once for each beat. Cat has one, rabbit has two, and banana has three. Break long words into smaller parts to read them.',`
rabbit|🐇|rab bit|rab
tiger|🐅|ti ger|ti
pencil|✏️|pen cil|pen
sunset|🌅|sun set|sun
basket|🧺|bas ket|bas
rocket|🚀|rock et|rock
garden|🌷|gar den|gar
carrot|🥕|car rot|car
banana|🍌|ba na na|ba
elephant|🐘|el e phant|el
butterfly|🦋|but ter fly|but
tomato|🍅|to ma to|to
computer|💻|com pu ter|com
rainbow|🌈|rain bow|rain
`),
level(11,'Word endings','ing','#e4e9ff','Build words with -s, -es, -ing and -ed.','Endings change words. Jump → jumps, jumping, jumped. Box → boxes. Some spellings change before an ending: hop → hopping and make → making. Read the base word and the ending together.',`
jumps|🦘|jump s|s
jumping|🦘|jump ing|ing
jumped|🦘|jump ed|ed
looks|👀|look s|s
looking|👀|look ing|ing
looked|👀|look ed|ed
boxes|📦|box es|es
buses|🚌|bus es|es
wishes|🌠|wish es|es
playing|🧸|play ing|ing
played|🎮|play ed|ed
helping|🤝|help ing|ing
helped|🤝|help ed|ed
hopping|🐇|hop p ing|ing
making|🛠️|mak ing|ing
`),
level(12,'Tricky & common words','💬','#fff0c7','Practise words you see in every story.','Some very common words have spellings that are not fully regular. Notice the parts you CAN sound out, then remember the unusual part. Read them in a sentence and practise spelling from memory.',`
the|📘|th e|e
said|💬|s ai d|ai
one|1️⃣|o n e|o
two|2️⃣|t w o|w
was|⏳|w a s|a
are|👥|ar e|ar
have|🤲|h a v e|a
give|🎁|g i v e|i
some|🧺|s o m e|o
come|👋|c o m e|o
what|❓|wh a t|a
where|📍|wh e r e|e
they|👫|th ey|ey
because|💡|be cause|cause
could|🤔|c ou l d|ou
would|💭|w ou l d|ou
`)
];
const ALL_WORDS=LEVELS.flatMap(l=>l.words);
const RHYMES=[
['cat','hat','cup','dog','sun'],['bed','red','pig','map','fish'],['pig','wig','pen','box','hat'],['dog','log','bat','bee','rain'],['sun','fun','boat','leg','tree'],['cake','lake','book','moon','ship'],['kite','light','cat','coat','bed'],['home','comb','hat','rain','tree'],['rain','train','fish','frog','sun'],['bee','tree','cat','boat','crown'],['boat','goat','bird','cat','bee'],['star','car','chair','pen','foot'],['moon','spoon','book','house','bed'],['toy','boy','cup','red','fish'],['cow','now','snow','chair','bee'],['book','look','moon','bee','sun'],['shell','bell','ship','rain','car'],['chair','bear','bird','coat','cat'],['night','light','rain','foot','tree'],['blue','shoe','frog','cat','bed'],['park','dark','bird','boat','cup'],['fox','box','fish','cat','bee'],['feet','seat','rain','moon','car'],['day','play','boat','duck','bed']];
const SYLLABLES=[
['cat','🐱',1,'cat'],['moon','🌙',1,'moon'],['train','🚆',1,'train'],['fish','🐟',1,'fish'],['chair','🪑',1,'chair'],['rabbit','🐇',2,'rab-bit'],['tiger','🐅',2,'ti-ger'],['pencil','✏️',2,'pen-cil'],['sunset','🌅',2,'sun-set'],['rocket','🚀',2,'rock-et'],['garden','🌷',2,'gar-den'],['carrot','🥕',2,'car-rot'],['rainbow','🌈',2,'rain-bow'],['banana','🍌',3,'ba-na-na'],['elephant','🐘',3,'el-e-phant'],['butterfly','🦋',3,'but-ter-fly'],['tomato','🍅',3,'to-ma-to'],['computer','💻',3,'com-pu-ter'],['umbrella','☂️',3,'um-brel-la'],['watermelon','🍉',4,'wa-ter-mel-on'],['helicopter','🚁',4,'hel-i-cop-ter'],['caterpillar','🐛',4,'cat-er-pil-lar']];
const FIRST_SOUNDS=[
['sun','☀️','sock','cat','moon','fish'],['moon','🌙','map','sun','dog','hat'],['fish','🐟','fork','hen','ball','pig'],['cat','🐱','cup','dog','hat','van'],['dog','🐶','duck','fish','kite','sun'],['ball','⚽','bed','cat','sun','hat'],['hat','🧢','hen','jam','van','pig'],['jam','🍓','jet','box','fish','moon'],['kite','🪁','king','pen','dog','sun'],['leaf','🍃','log','fish','hat','map'],['nest','🪺','net','pig','box','cat'],['pig','🐷','pen','hen','jam','dog'],['rug','🟫','rain','cat','van','map'],['tent','⛺','tap','sun','bed','cup'],['van','🚐','vest','pig','map','dog'],['goat','🐐','gate','jam','hat','cup'],['web','🕸️','wet','dog','cat','moon'],['yak','🐂','yes','sun','pig','van'],
];
const SENTENCES=[
['I can see a ___ in the sky.','sun','cup','pen','shoe'],['The ___ swims in the pond.','duck','hat','kite','chair'],['We read a ___ at school.','book','boat','cake','shoe'],['She rides her ___ to the park.','bike','bird','fish','bed'],['A ___ has a long trunk.','elephant','tiger','rabbit','frog'],['I put my ___ on my head.','hat','sock','shoe','glove'],['We use a ___ to write.','pencil','plate','lamp','drum'],['The ___ is full of stars.','sky','box','cup','bag'],['The ___ says moo.','cow','dog','cat','hen'],['We wear a ___ when it is cold.','coat','pen','spoon','coin'],['The ___ makes honey.','bee','goat','frog','fish'],['The ___ has four wheels.','car','boat','kite','bird'],['I cut paper with ___.','scissors','crayons','pencils','books'],['He is ___ a ball.','kicking','drinking','reading','sleeping'],['We can see snow in ___.','winter','summer','spring','autumn']];
const STORIES=[
{title:'The Cat and the Map',icon:'🐱',focus:'Short vowels',text:'Sam has a cat. The cat sits on a mat. Sam has a map in his bag. He and the cat look at the map. They find a red hat.',highlight:['cat','mat','map','bag','red','hat'],questions:[['What does Sam have in his bag?','A map','A fish','A cup'],['Where does the cat sit?','On a mat','In a box','On a bed'],['What do they find?','A red hat','A blue kite','A big dog']]},
{title:'A Trip to the Shop',icon:'🛍️',focus:'Digraphs and blends',text:'Chip and Beth go to the shop. They see a fresh fish and a green shell. Beth picks a bunch of grapes. Chip gets a small brush. They step out with a grin.',highlight:['Chip','Beth','shop','fresh','fish','shell','bunch','grapes','brush','step','grin'],questions:[['Where do Chip and Beth go?','To the shop','To the beach','To the zoo'],['What does Beth pick?','Grapes','A shell','A brush'],['What does Chip get?','A brush','A fish','A hat']]},
{title:'A Kite in the Rain',icon:'🪁',focus:'Magic e and vowel teams',text:'Kate takes her kite to the park. She sees a snail near a tree. Dark clouds bring a little rain. Kate runs home with her kite. Later, the rain stops and she goes out to play.',highlight:['Kate','kite','snail','tree','rain','home','play'],questions:[['What does Kate take to the park?','Her kite','Her bike','Her cake'],['What is near the tree?','A snail','A bird','A goat'],['When does Kate go out to play?','After the rain stops','During the rain','Before she gets home']]},
{title:'The Owl and the Crown',icon:'🦉',focus:'Other vowel sounds',text:'An owl sits in an old oak tree. Below, a boy finds a toy crown. He puts the crown on his head. A sound comes from the tree. The owl looks down, and the boy waves.',highlight:['owl','oak','boy','toy','crown','sound','down'],questions:[['What does the boy find?','A toy crown','A coin','A book'],['Where is the owl?','In a tree','In the house','On a boat'],['What does the boy do at the end?','He waves','He runs','He jumps']]},
{title:'A Rainbow Garden',icon:'🌈',focus:'Syllables and word endings',text:'Mira is helping in the garden. A butterfly lands on a sunflower. She is looking at a little rabbit. Her brother is watering the carrots. They smile when a rainbow appears above the garden.',highlight:['helping','garden','butterfly','sunflower','looking','rabbit','brother','watering','carrots','rainbow'],questions:[['Where is Mira helping?','In the garden','In the kitchen','In the classroom'],['What lands on a sunflower?','A butterfly','A rabbit','A bird'],['What appears above the garden?','A rainbow','A rocket','A plane']]},
{title:'The Lost Book',icon:'📚',focus:'Common and tricky words',text:'Ravi could not find his book. He said, “Where could it be?” His sister came to help. They looked under the table because Ravi had left his bag there. The book was inside the bag. Ravi said thank you.',highlight:['could','said','Where','came','They','because','was','the'],questions:[['What was Ravi looking for?','His book','His pen','His hat'],['Who helped Ravi?','His sister','His teacher','His friend'],['Where was the book?','Inside the bag','On the table','Under the bed']]}
];
const GAMES=[
{id:'initial',title:'First Sound Match',icon:'👂',tint:'#d4ecff',desc:'Find a word with the same beginning sound.'},
{id:'listen',title:'Sound Safari',icon:'🦁',tint:'#e6deff',desc:'Listen to a word and choose its spelling.'},
{id:'picture',title:'Picture Detective',icon:'🔍',tint:'#d6f3e7',desc:'Match a picture clue to the right word.'},
{id:'build',title:'Word Builder',icon:'🧱',tint:'#ffead7',desc:'Join letter tiles to build the spoken word.'},
{id:'missing',title:'Missing Letters',icon:'🧩',tint:'#dce8ff',desc:'Fill the missing vowel or letter pattern.'},
{id:'rhyme',title:'Rhyme Time',icon:'🎤',tint:'#fae5f4',desc:'Find two words that end with the same sound.'},
{id:'pattern',title:'Pattern Hunt',icon:'🎯',tint:'#fff0c7',desc:'Spot a spelling pattern hidden in a word.'},
{id:'syllable',title:'Clap & Count',icon:'👏',tint:'#d9f3ef',desc:'Count the syllable beats in a word.'},
{id:'dictation',title:'Spelling Bee',icon:'🐝',tint:'#fff0c7',desc:'Listen, then type the word from memory.'},
{id:'sentence',title:'Sentence Rescue',icon:'🚀',tint:'#dce8ff',desc:'Choose the word that completes a sentence.'},
{id:'blend',title:'Blend the Sounds',icon:'🪄',tint:'#e6deff',desc:'Read letter chunks together to discover a word.'}
];
