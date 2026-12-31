import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {animals,animalTags,findAnimals} from '../src/animal-index.js'
import {reefSpecies} from '../src/reef-gallery.js'
import {stops,section} from '../src/annex-route.js'
import {bloomAnimals,bloomStops} from '../src/bloom-route.js'
import {guideShot} from '../tools/guide-photos.js'

const ids=(...args)=>findAnimals(...args).map(a=>a.id)

test('the map, stamps and guide agree on room numbers along the whole route',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const route=html.slice(html.indexOf('<div class="itinerary"'),html.indexOf('<section id="themeList"'))
 const views=[...route.matchAll(/<button data-view="([^"]+)"/g)].map(m=>m[1])
 assert.deepEqual(views,['entry','gallery','kelp','penguins','seals','abyss','amazon','otters','jelly-gallery','spirals','meadow','stream','mangrove','islet','cretaceous','aurora','koi-pond'])
 const names=[...route.matchAll(/<i>(\d+)<\/i>\s*<b>([^<]+)<\/b>/g)]
 assert.equal(names.length,views.length)
 for(const [,room,title] of names)assert.deepEqual(ids(title),ids('',Number(room)),title)
 const mini=html.slice(html.indexOf('<aside id="wingMap"'),html.indexOf('<div id="area"'))
 assert.match(mini,/data-view="jelly-gallery"/)
 assert.match(route,/<i>09<\/i> <b>빛의 해파리관<\/b>/)
 assert.deepEqual(ids('',9),bloomAnimals)
 assert.deepEqual(ids('두족류',10),['nautilus','ammonite'])
 assert.deepEqual(ids('두족류'),['squid','octopus','cuttlefish','nautilus','ammonite','vampire-squid'])
 assert.deepEqual(ids('투명 머리'),['barreleye'])
 assert.deepEqual(ids('발광',6,'무리'),['lanternfish'])
 assert.deepEqual(ids('',10,'고대 생물'),['ammonite'])
 for(const id of Object.keys(bloomStops(0))){
  const [x,d]=stops[id]
  assert.equal(section({x,d}),9,id)
 }
})

test('the guide crops a 288 × 192 frame for each animal in the photographed order',()=>{
 for(const {id} of animals)assert.doesNotThrow(()=>guideShot(id),id)
 const sheet=readFileSync(new URL('../docs/assets/observations.webp',import.meta.url))
 assert.equal(sheet.toString('ascii',8,12),'WEBP')
 const extended=sheet.toString('ascii',12,16)==='VP8X'
 const width=extended?sheet.readUIntLE(24,3)+1:sheet.readUInt16LE(26)&0x3fff
 const height=extended?sheet.readUIntLE(27,3)+1:sheet.readUInt16LE(28)&0x3fff
 assert.equal(width,6*288)
 assert.equal(height,Math.ceil(animals.length/6)*192)
 assert.deepEqual(ids(),[
  'orca-close dolphin whaleshark manta ray turtle',
  'whale blue white hammer tip marlin',
  'tuna mola puff oar squid octopus',
  'jelly clown blue-tang copperband snapper trevally',
  'flame butterfly bait clam-close moray canyon-moray',
  'wreck-moray lionfish crab lobster mega mosa',
  'liv moon-jelly seahorse nudibranch spider-crab cuttlefish',
  'garden-eel gentoo-pair king-family adelie seal-close angler',
  'isopod medusa pirarucu arowana piranha otter-close',
  'spotted-jelly flower-hat comb-jelly eagle-ray nautilus ammonite',
  'barreleye vampire-squid lanternfish sea-fan blue-star tree-worms',
  'wrasse sea-urchin dugong rabbitfish remora anemone-shrimp',
  'andrias ayu damsel anthias mackerel discus',
  'amago chub sculpin river-crab river-shrimp river-snail kingfisher dipper tree-frog dragonfly strider tadpole diving-beetle',
  'archer mudskipper fiddler rockskipper island-turtle lagoon-ray hermit reef-pup',
  'mosa-pass elasmo archelon beluga narwhal walrus koi goldfish softshell bannerfish eel-catfish',
  'giant-grouper napoleon sardine emperor emperor-young mandarin watchman-goby pistol-shrimp',
  'yellow-tang foxface sailfin-tang unicornfish banggai neon-damsel'
 ].join(' ').split(' '))
})

test('each guide entry reaches a distinct selectable observation stop',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const menu=html.match(/<select\b[^>]*\bid="stops"[^>]*>([\s\S]*?)<\/select>/)[1]
 const views=new Set(Array.from(menu.matchAll(/<option\b[^>]*\bvalue="([^"]+)"/g),m=>m[1]))
 assert.equal(new Set(ids()).size,animals.length)
 assert.deepEqual([...new Set(animals.map(a=>a.room))],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,19])
 assert.equal(animals.length,124)
 for(const search of ['황제엔젤피시','옹달샘돔','ㅎㅈㅇㅈ','Emperor angelfish','Pomacanthus imperator']){
  assert.deepEqual(ids(search,1,'산호초'),['emperor','emperor-young'])
 }
 assert.deepEqual(ids('황제 동심원'),['emperor-young'])
 assert.deepEqual(ids('황제 성어'),['emperor'])
 assert.deepEqual(ids('',7,'무리'),['piranha','discus'])
 assert.deepEqual(ids('디스커스'),['discus'])
 assert.deepEqual(ids('수중 카메라'),['whaleshark','manta','whale','blue','white','clown','mega','remora','anemone-shrimp','mandarin','watchman-goby','pistol-shrimp'])
 assert.deepEqual(ids('경고 신호'),['watchman-goby','pistol-shrimp'])
 assert.deepEqual(ids('Alpheus bellulus'),['pistol-shrimp'])
 for(const alias of ['만다린','Synchiropus splendidus','요각류','Mandarin dragonet'])
  assert.deepEqual(ids(alias,1,'산호초'),['mandarin'])
 assert.deepEqual(ids('어미와 새끼'),['whale'])
 for(const id of Object.keys(bloomStops(0)))assert.ok(views.has(id),id)
 for(const a of animals){
  assert.ok(views.has(a.id),a.id)
  if(a.room!==1&&a.room!==6)assert.ok(Object.hasOwn(stops,a.id),a.id)
  assert.match(a.name,/[가-힣]/)
  assert.match(a.english,/[A-Za-z]/)
  assert.ok(a.tags.length&&a.tags.every(t=>animalTags.includes(t)))
  for(const term of [a.name,a.english,...a.aliases])assert.ok(term.trim()&&ids(term).includes(a.id),term)
 }
 for(const {name,id} of reefSpecies)assert.ok(ids(name).includes(id))
})

test('every room and tag is browsable, and filters intersect without changing the catalogue',()=>{
 assert.deepEqual(findAnimals('   ',0,''),animals)
 for(const room of [1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,19]){
  assert.deepEqual(findAnimals('',String(room)),animals.filter(a=>a.room===room))
 }
 for(const tag of animalTags){
  const matching=findAnimals('',0,tag)
  assert.ok(matching.length>0)
  assert.deepEqual(matching,animals.filter(a=>a.tags.includes(tag)))
 }
 assert.deepEqual(ids('어',3,'위장'),['cuttlefish'])
 assert.deepEqual(ids('penguin',4,'조류'),['gentoo-pair','king-family','adelie'])
 assert.deepEqual(ids('고래',1,'물고기'),['whaleshark'])
 assert.deepEqual(ids('해달',7),[])
 assert.deepEqual(ids('흰동가리',0,'조류'),[])
 assert.deepEqual(ids('.*'),[])
})

test('English and Korean names, aliases and companions find the close observation',()=>{
 for(const [term,id] of [
  ['니모','clown'],['  Ne mO ','clown'],['말미잘 새우','anemone-shrimp'],['도리','blue-tang'],
  ['청소 새우','moray'],['어린 왕펭귄','king-family'],['adelie','adelie'],
  ['스파이더 킹크랩','spider-crab'],['청 새치','marlin'],['참치','tuna'],
  ['가든일','garden-eel'],[' GaRDen-EeL ','garden-eel'],['broad club','cuttlefish'],
  ['대왕고래','blue'],['KILLER wha','orca-close'],['고리 무늬','seal-close'],
  ['otter','otter-close'],['piraRUcu','pirarucu'],['red bellied','piranha']
 ])assert.deepEqual(ids(term),[id],term)
 assert.deepEqual(ids('말미잘'),['clown','anemone-shrimp'])
 assert.deepEqual(ids('Thor amboinensis'),['anemone-shrimp'])
 assert.deepEqual(ids('해파리'),['jelly','moon-jelly','medusa',...bloomAnimals])
 assert.deepEqual(ids('jelly'),ids('해파리'))
 assert.deepEqual(ids('jelly fish'),ids('해파리'))
 assert.deepEqual(ids('해파리',9,'무척추동물'),bloomAnimals)
 assert.deepEqual(ids('mastigias papua'),['spotted-jelly'])
 assert.deepEqual(ids('FLOWER-hat'),['flower-hat'])
 assert.deepEqual(ids('comb jelly'),['comb-jelly'])
 assert.deepEqual(ids('바다 쐐기'),['jelly'])
 assert.deepEqual(ids('moon jelly'),['moon-jelly'])
 assert.deepEqual(ids('해파리',6),['medusa'])
})

test('one query combines venues, names, companions, aliases, tags and initials',()=>{
 assert.deepEqual(ids('계곡의 숲'),['andrias','ayu','amago','chub','sculpin','river-crab','river-shrimp','river-snail','kingfisher','dipper','tree-frog','dragonfly','strider','tadpole','diving-beetle'])
 assert.deepEqual(ids('양서류'),['andrias','tree-frog','tadpole'])
 assert.deepEqual(ids('계류',12,'물고기'),['ayu','amago','chub','sculpin'])
 assert.deepEqual(ids('해초 초원'),['dugong','rabbitfish'])
 assert.deepEqual(ids('해초초원'),ids('Seagrass Bay'))
 assert.deepEqual(ids('해초 초원 듀공'),['dugong'])
 assert.deepEqual(ids('초원 ㄷㄱ'),['dugong','rabbitfish']) // 듀공 and 독가시치
 assert.deepEqual(ids('초원 ㄷㄱ 포유류'),['dugong'])
 assert.deepEqual(ids('초원 ㄷㄱ',11,'물고기'),['rabbitfish'])
 assert.deepEqual(ids('ㅎㅊ ㅊㅇ  흰점'),['rabbitfish'])
 assert.deepEqual(ids('  바다소\t초원  '),['dugong'])
 assert.deepEqual(ids('일본거미게'),['spider-crab'])
 assert.deepEqual(ids('KELP  숲  스파이더 킹크랩'),['spider-crab'])
 assert.deepEqual(ids('다시마 숲 ㄱㄷㅇ'),['garden-eel'])
 assert.deepEqual(ids('펭귄관 아기 펭귄'),['king-family'])
 assert.deepEqual(ids('penguin'),['gentoo-pair','king-family','adelie'])
 assert.deepEqual(ids('아델리 penguin'),['adelie'])
 assert.deepEqual(ids('해저 터널 ㅂ ㄱ ㄹ'),['orca-close'])
 assert.deepEqual(ids('터널 Ne mO 말미잘'),['clown'])
 assert.deepEqual(ids('해저 터널 청소 물고기'),['wrasse'])
 assert.deepEqual(ids('심해 관측소 발광 무리'),['lanternfish'])
 assert.deepEqual(ids('열대 바다관 매가오리'),['eagle-ray'])
 assert.deepEqual(ids('상어 해초 초원'),[])
 assert.deepEqual(ids('듀공',1),[])
 assert.deepEqual(ids('초원 무척추동물'),[])
})

test('reef schools and Pacific chub mackerel are distinct tunnel stops',()=>{
 for(const [name,latin,id] of [
  ['해포리고기','Abudefduf vaigiensis','damsel'],
  ['금강바리','Pseudanthias squamipinnis','anthias'],
  ['두동가리돔','Heniochus acuminatus','bannerfish'],
  ['쏠종개','Plotosus lineatus','eel-catfish'],
  ['고등어','Scomber japonicus','mackerel']
 ]){
  assert.deepEqual(ids(name,1,'무리'),[id])
  assert.deepEqual(ids(latin,1,'물고기'),[id])
  assert.deepEqual(ids(name,1,'산호초'),id==='mackerel'?[]:[id])
 }
})

test('Korean initials work with spacing, keyboard jamo and ambiguous matches',()=>{
 assert.deepEqual(ids('ㅂ ㄱ ㄹ'),['orca-close'])
 assert.deepEqual(ids('ㄱㄷㅇ'),['garden-eel','mackerel'])
 assert.deepEqual(ids('터널 ㄱㄷㅇ'),['mackerel'])
 assert.deepEqual(ids('ㅊㅅㅊ'),['marlin'])
 assert.deepEqual(ids('ㄹㄱㅎㅍㄹ'),['spotted-jelly'])
 assert.deepEqual(ids('ㄲㅁㅈㅎㅍㄹ'),['flower-hat'])
 assert.deepEqual(ids('ㅂㅎㅍㄹ',9),['comb-jelly'])
 assert.deepEqual(ids('ㅎㄷㄱㄹ'),['whale','clown'])
 assert.deepEqual(ids('ㅎㄷㄱㄹ',1,'물고기'),['clown'])
 assert.deepEqual(ids('범고래'.normalize('NFD')),['orca-close'])
})
