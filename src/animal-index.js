import {east,eastAnimals} from './east-route.js'
import {reefProfiles,reefIds} from './reef-profiles.js'
// Each id is a real observation stop. The first tag is the animal group.
export const animalTags=['물고기','포유류','조류','파충류','양서류','무척추동물','산호초','무리','위장','고대 생물','해적선']

function entry(room,id,name,english,tags,...aliases){
 return {room,id,name,english,tags,aliases}
}
export const animals=[
 entry(1,'orca-close','범고래','Orca',['포유류','무리'],'Killer whale','오르카'),
 entry(1,'dolphin','큰돌고래','Bottlenose dolphin',['포유류','무리'],'병코돌고래'),
 entry(1,'whaleshark','고래상어','Whale shark',['물고기']),
 entry(1,'manta','만타가오리','Reef manta ray',['물고기'],'쥐가오리','만타레이'),
 entry(1,'ray','가오리 한 쌍','Spotted eagle rays',['물고기'],'매가오리','점박이가오리'),
 entry(1,'turtle','바다거북','Green sea turtle',['파충류'],'푸른바다거북','바다거북이'),
 entry(1,'whale','혹등고래','Humpback whale',['포유류'],'새끼 혹등고래','어미와 새끼'),
 entry(1,'blue','흰긴수염고래','Blue whale',['포유류'],'대왕고래','흰수염고래'),
 entry(1,'white','백상아리','Great white shark',['물고기'],'백상어','죠스','Jaws'),
 entry(1,'hammer','귀상어','Hammerhead shark',['물고기'],'망치상어'),
 entry(1,'tip','블랙팁 상어','Blacktip reef shark',['물고기','산호초'],'검은지느러미초상어','블랙팁 리프 샤크'),
 entry(1,'marlin','청새치','Marlin',['물고기'],'블루마린','Blue marlin'),
 entry(1,'tuna','참다랑어','Bluefin tuna',['물고기','무리'],'참치'),
 entry(1,'mola','개복치','Ocean sunfish',['물고기'],'Mola mola'),
 entry(1,'puff','복어','Pufferfish',['물고기'],'가시복','Blowfish'),
 entry(1,'oar','산갈치','Oarfish',['물고기']),
 entry(1,'squid','대왕오징어','Giant squid',['무척추동물'],'두족류'),
 entry(1,'octopus','대왕문어','Giant Pacific octopus',['무척추동물','위장'],'두족류'),
 entry(1,'jelly','바다쐐기해파리','Sea nettle',['무척추동물'],'발광 해파리','Sea nettle jellyfish'),
 entry(1,'clown','흰동가리','Clownfish',['물고기','산호초'],'니모','Nemo','클라운피시','클라운피쉬'),
 entry(1,'blue-tang','블루탱','Blue tang',['물고기','산호초'],'도리','Dory','팔레트탱'),
 entry(1,'copperband','커퍼밴드 나비고기','Copperband butterflyfish',['물고기','산호초'],'코퍼밴드'),
 entry(1,'snapper','파란줄퉁돔','Bluestripe snapper',['물고기','산호초','무리'],'Blue-striped snapper'),
 entry(1,'trevally','은빛 전갱이류','Trevally',['물고기','무리']),
 entry(1,'flame','플레임 엔젤피시','Flame angelfish',['물고기','산호초'],'플레임 엔젤피쉬'),
 entry(1,'butterfly','노란 나비고기류','Yellow butterflyfish',['물고기','산호초']),
 entry(1,'bait','전갱이 떼','School of jacks',['물고기','무리'],'전갱이류','Bait ball'),
 entry(1,'clam-close','대왕조개','Giant clam',['무척추동물','산호초']),
 entry(1,'moray','곰치','Moray eel',['물고기','산호초']),
 entry(1,'canyon-moray','협곡 곰치','Canyon moray eel',['물고기']),
 entry(1,'wreck-moray','해적선 곰치','Shipwreck moray eel',['물고기','해적선']),
 entry(1,'lionfish','쏠배감펭','Lionfish',['물고기','해적선'],'라이언피시','라이언피쉬'),
 entry(1,'crab','바위게','Rock crab',['무척추동물','해적선']),
 entry(1,'lobster','바닷가재','Lobster',['무척추동물','해적선'],'바다가재','랍스터','로브스터'),
 entry(1,'mega','메갈로돈','Megalodon',['물고기','고대 생물'],'거대 상어'),
 entry(1,'mosa','모사사우루스','Mosasaurus',['파충류','고대 생물'],'모사사우르스'),
 entry(1,'liv','리비아탄','Livyatan',['포유류','고대 생물'],'리비아탄 멜빌레이','고대 향유고래','Leviathan'),

 entry(2,'moon-jelly','보름달물해파리','Moon jellyfish',['무척추동물'],'보름달해파리','문젤리'),
 entry(2,'seahorse','해마','Seahorse',['물고기']),
 entry(2,'nudibranch','갯민숭달팽이','Nudibranch',['무척추동물'],'바다달팽이','갯민달팽이','Sea slug'),
 entry(3,'spider-crab','일본거미게','Japanese spider crab',['무척추동물'],'스파이더킹크랩','스파이더크랩','Spider king crab'),
 entry(3,'cuttlefish','넓적갑오징어','Broadclub cuttlefish',['무척추동물','위장'],'넙적갑오징어','두족류'),
 entry(3,'garden-eel','가든일','Garden eel',['물고기','무리'],'정원장어','정원뱀장어'),
 entry(4,'gentoo-pair','젠투펭귄','Gentoo penguin',['조류','무리'],'젠토펭귄'),
 entry(4,'king-family','왕펭귄','King penguin',['조류','무리'],'킹펭귄','임금펭귄'),
 entry(4,'adelie','아델리펭귄','Adélie penguin',['조류']),
 entry(5,'seal-close','고리무늬물범','Ringed seal',['포유류'],'고리무늬바다표범','바다표범'),
 entry(6,'angler','초롱아귀','Anglerfish',['물고기'],'심해아귀','빛나는 미끼'),
 entry(6,'isopod','대왕등각류','Giant isopod',['무척추동물'],'대왕구족충','자이언트 아이소포드'),
 entry(6,'medusa','심해 해파리','Deep-sea jellyfish',['무척추동물'],'메두사','Medusa'),
 entry(7,'pirarucu','피라루쿠','Arapaima',['물고기'],'Pirarucu','아라파이마'),
 entry(7,'arowana','실버아로와나','Silver arowana',['물고기'],'실버아로아나 수면 사냥 곤충'),
 entry(7,'piranha','붉은배피라냐','Red-bellied piranha',['물고기','무리'],'피라니아'),
 entry(8,'otter-close','해달','Sea otter',['포유류']),
 entry(9,'spotted-jelly','라군해파리','Spotted lagoon jellyfish',['무척추동물'],'Mastigias papua','점박이해파리','Spotted jellyfish'),
 entry(9,'flower-hat','꽃모자해파리','Flower hat jellyfish',['무척추동물']),
 entry(9,'comb-jelly','빗해파리','Comb jelly',['무척추동물'],'Ctenophore','빗살해파리','Comb jellyfish'),
 entry(2,'eagle-ray','점무늬 가오리','Spotted eagle ray',['물고기','산호초'],'매가오리','점박이가오리','가오리관'),
 entry(10,'nautilus','앵무조개','Chambered nautilus',['무척추동물'],'노틸러스','두족류'),
 entry(10,'ammonite','암모나이트','Ammonite',['무척추동물','고대 생물'],'암모나잇','두족류','가상 복원'),
 entry(6,'barreleye','통안어','Barreleye fish',['물고기'],'투명 머리','Macropinna microstoma','배럴아이'),
 entry(6,'vampire-squid','흡혈오징어','Vampire squid',['무척추동물'],'흡혈귀오징어','흡혈문어','지옥흡혈오징어','두족류','Vampyroteuthis infernalis','발광'),
 entry(6,'lanternfish','샛비늘치류','Lanternfish',['물고기','무리'],'샛비늘치','Diaphus','발광'),
 entry(1,'sea-fan','부채산호','Sea fan',['무척추동물','산호초'],'바다부채','Annella mollis','Gorgonian'),
 entry(1,'blue-star','푸른불가사리','Blue sea star',['무척추동물','산호초'],'파란불가사리','Linckia laevigata','Blue starfish'),
 entry(1,'tree-worms','크리스마스트리갯지렁이','Christmas tree worm',['무척추동물','산호초'],'트리웜','나선 아가미','Spirobranchus'),
 entry(1,'wrasse','청줄청소놀래기','Bluestreak cleaner wrasse',['물고기','산호초'],'청소 물고기','청소놀래기','Labroides dimidiatus'),
 entry(1,'sea-urchin','긴가시성게','Long-spined sea urchin',['무척추동물','산호초'],'Diadema setosum'),
 entry(11,'dugong','듀공','Dugong',['포유류'],'Dugong dugon','바다소','해우목','해초'),
 entry(11,'rabbitfish','흰점독가시치','White-spotted rabbitfish',['물고기','무리'],'Siganus canaliculatus','독가시치','흰점','해초'),
 entry(1,'remora','빨판상어','Sharksucker',['물고기'],'Echeneis naucrates','Remora','빨판'),
 entry(1,'anemone-shrimp','토르꼬마새우','Squat anemone shrimp',['무척추동물','산호초'],'Thor amboinensis','스쿼트새우','말미잘새우','춤추는 새우','섹시새우'),
 entry(12,'andrias','일본장수도롱뇽','Japanese giant salamander',['양서류','위장'],'Andrias japonicus','왕도롱뇽','일본왕도롱뇽','계류','산골 개울'),
 entry(12,'ayu','은어','Ayu',['물고기','무리'],'Plecoglossus altivelis','sweetfish','계류','산골 개울'),
 entry(1,'damsel','해포리고기','Indo-Pacific sergeant major',['물고기','산호초','무리'],'Abudefduf vaigiensis','Damselfish'),
 entry(1,'anthias','금강바리','Lyretail anthias',['물고기','산호초','무리'],'Pseudanthias squamipinnis'),
 entry(1,'mackerel','고등어','Pacific chub mackerel',['물고기','무리'],'Scomber japonicus','고등어 떼'),
 entry(7,'discus','그린 디스커스','Green discus',['물고기','무리'],'디스커스','Symphysodon tarzoo'),
 entry(12,'amago','아마고','Amago trout',['물고기'],'계류','아마고송어'),
 entry(12,'chub','피라미','Pale chub',['물고기','무리'],'계류','Zacco platypus'),
 entry(12,'sculpin','둑중개류','Freshwater sculpin',['물고기','위장'],'계류','둑중개'),
 entry(12,'river-crab','민물게','Freshwater crab',['무척추동물'],'계류'),
 entry(12,'river-shrimp','민물새우','Freshwater shrimp',['무척추동물','무리'],'계류'),
 entry(12,'river-snail','다슬기','Freshwater snail',['무척추동물'],'계류'),
 entry(12,'kingfisher','물총새','Common kingfisher',['조류'],'Alcedo atthis'),
 entry(12,'dipper','물까마귀','Brown dipper',['조류'],'Cinclus pallasii'),
 entry(12,'tree-frog','청개구리','Tree frog',['양서류','위장'],'개구리'),
 entry(12,'dragonfly','잠자리','Dragonfly',['무척추동물'],'곤충'),
 entry(12,'strider','소금쟁이','Water strider',['무척추동물'],'곤충'),
 entry(12,'tadpole','올챙이','Tadpole',['양서류'],'개구리 유생'),
 entry(12,'diving-beetle','물방개','Diving beetle',['무척추동물'],'딱정벌레','수서곤충'),
 ...eastAnimals.map(a=>entry(a.room,a.id,a.name,a.english,a.tags,...(a.room===16?['가상 복원']:[]))),
 entry(1,'bannerfish','두동가리돔','Longfin bannerfish',['물고기','산호초','무리'],'Heniochus acuminatus','깃발고기'),
 entry(1,'eel-catfish','쏠종개','Striped eel catfish',['물고기','산호초','무리'],'Plotosus lineatus'),
 entry(1,'giant-grouper','대왕바리','Giant grouper',['물고기','해적선','위장'],'Epinephelus lanceolatus','자이언트 그루퍼','대왕그루퍼'),
 entry(1,'napoleon','나폴레옹피시','Humphead wrasse',['물고기','산호초'],'Cheilinus undulatus','나폴레옹피쉬','Napoleon fish','Napoleon wrasse'),
 entry(1,'sardine','정어리','Pacific sardine',['물고기','무리'],'Sardinops sagax','정어리 떼'),
 entry(1,'emperor','황제엔젤피시','Emperor angelfish',['물고기','산호초'],'Pomacanthus imperator','황제엔젤피쉬','옹달샘돔','성어','노란 줄무늬'),
 entry(1,'emperor-young','어린 황제엔젤피시','Juvenile emperor angelfish',['물고기','산호초'],'Pomacanthus imperator','황제엔젤피쉬','옹달샘돔','유어','치어','동심원'),
 entry(1,'mandarin','만다린피시','Mandarin dragonet',['물고기','산호초'],'Mandarinfish','Synchiropus splendidus','만다린피쉬','요각류','먹이 주기'),
 entry(1,'watchman-goby','옐로 워치맨 고비','Yellow watchman goby',['물고기','산호초'],'옐로우 워치맨 고비','Cryptocentrus cinctus','노란 망둑이','공생','새우의 굴','경고 신호'),
 entry(1,'pistol-shrimp','타이거 딱총새우','Tiger pistol shrimp',['무척추동물','산호초'],'Alpheus bellulus','딱총새우','공생','새우의 굴','더듬이','경고 신호'),
 ...reefIds.map(id=>{
  const {name,english,names}=reefProfiles[id]
  return entry(1,id,name,english,['물고기','산호초','무리'],...names)
 })
]

// These companions share a camera, but aren't aliases of the main animal.
const companions={
 clown:['말미잘','Sea anemone'],
 moray:['청소새우','Cleaner shrimp'],
 angler:['심해새우','Deep-sea shrimp'],
 discus:['디스커스 치어','Discus fry'],
 'king-family':['어린 왕펭귄','새끼 펭귄','아기 펭귄','King penguin chick']
}
// Match the numbered floor plan and the English signs inside each room.
const venues=[
 ['해저 터널','Ocean tunnel','Main tunnel','Main loop'],
 ['열대 바다관','Tropical seas'],
 ['다시마 숲','Kelp forest'],
 ['펭귄관','Penguin coast'],
 ['북극 물범관','Arctic seals'],
 ['심해 관측소','Deep sea observatory'],
 ['아마존 침수림','Amazon flooded forest'],
 ['해달 만','Sea otter cove'],
 ['빛의 해파리관','Jelly gallery'],
 ['나선의 바다','Spirals'],
 ['해초 초원','Seagrass bay'],
 ['계곡의 숲','Mountain stream']
]
for(const area of east)venues[area.room-1]=[area.name,area.en]
const fold=s=>s.normalize('NFKC').toLowerCase().replaceAll('é','e').replace(/[\s·_’'–-]/g,'')
// 21 vowels × 28 final consonants per Hangul initial. NFKC maps keyboard
// consonants such as ㅂㄱㄹ to the same leading jamo as 범고래.
const initials=s=>s.replace(/[가-힣]/g,c=>String.fromCharCode(0x1100+Math.floor((c.charCodeAt(0)-0xac00)/588)))
const cameraStops=new Set(['whaleshark','manta','whale','blue','white','clown','mega','remora','anemone-shrimp','mandarin','watchman-goby','pistol-shrimp'])
// A complete alternate name takes precedence over the same letters
// embedded in an unrelated English name (e.g. nemo within anemone).
const aliases=new Set(animals.flatMap(a=>a.aliases.filter(s=>/^[a-z]{3,}$/i.test(s)).map(fold)))
const terms=animals.map(a=>{
 const keys=[a.name,a.english,...a.aliases,...a.tags,...(companions[a.id]??[]),...venues[a.room-1]].map(fold)
 if(cameraStops.has(a.id))keys.push('수중카메라')
 // fold strips whitespace, so a match cannot span two unrelated fields.
 return [...new Set([...keys,...keys.map(initials)])].join('\n')
})

const vocabulary=terms.join('\n')

export function findAnimals(text='',room=0,tag=''){
 const area=Number(room),words=[]
 // Keep spaces inside one name, venue or string of initials together,
 // even when the query also contains another field ("터널 ㅂ ㄱ ㄹ").
 for(const word of text.split(/\s+/).map(fold)){
  if(!word)continue
  const last=words.length-1
  if(last>=0&&vocabulary.includes(words[last]+word))words[last]+=word
  else words.push(word)
 }
 return animals.filter((a,i)=>(area===0||a.room===area)&&(!tag||a.tags.includes(tag))&&
  words.every(word=>aliases.has(word)?terms[i].split('\n').includes(word):terms[i].includes(word)))
}
