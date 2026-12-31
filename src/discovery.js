// Durations are simulation seconds. The camera changes, the main animal
// clock keeps running, and every programme can start at any point in a cycle.
const shot=(id,title,duration)=>({id,title,duration})
const moonlit=(id,title,duration,light='night')=>({...shot(id,title,duration),light})
// elevation, swivel and magnification at each end of a wide shot
const glide=(id,title,a,b,c,d,e,f,duration=18)=>({...shot(id,title,duration),camera:[a,b,c,d,e,f]})
const forest=(id,title,duration,season,weather,light='day',camera)=>({
 ...shot(id,title,duration),season,weather,light,camera
})
export function composeShot(view,shot,elapsed){
 const [a,b,c,d,e,f]=shot.camera
 const t=Math.min(1,Math.max(0,elapsed/shot.duration))
 const u=t*t*(3-2*t)
 view.tilt=a+(b-a)*u
 // Ease through head-on to avoid a sudden zoom reversal as the
 // limiting edge of the projected tank switches sides.
 const angle=c+(d-c)*u
 view.goal=view.turn=angle*Math.min(1,Math.abs(angle)/3)*(2-Math.min(1,Math.abs(angle)/3))
 view.zoom=e+(f-e)*u
}
export const programs=[
 {
  id:'cinema',title:'시네마틱 관람',
  description:'가오리의 활공부터 빙하 해안까지, 수조 위를 천천히 돌아봐요.',
  shots:[
   glide('lagoon-hall','햇살 아래 가오리의 활공',29,45,-6,6,1.03,1.14),
   glide('islet','모래톱을 따라 헤엄치는 바다거북',52,32,8,-4,1.1,1.02),
   glide('stream','나무 그늘 아래로 흐르는 계곡',26,39,-4,7,1.03,1.14),
   glide('amazon','물에 잠긴 숲 사이로',44,25,5,-6,1.12,1.02),
   glide('koi-pond','꽃잎 사이를 누비는 비단잉어',56,79,-8,8,1.03,1.15),
   glide('cretaceous','긴 목의 수장룡이 지나는 길',37,21,6,-5,1.07,1.02),
   glide('penguins','빙벽 아래 펭귄들의 물길',23,37,-4,4,1.03,1.12),
   glide('aurora','오로라가 비치는 얼음 해안',38,22,5,-6,1.08,1.01)
  ]
 },
 {
  id:'ocean-flight',title:'바다 위를 날다',
  description:'어미와 새끼 혹등고래를 따라 출발해요. 만타의 날갯짓과 범고래 세 마리의 선회를 위에서 지켜봐요.',
  shots:[
   glide('whale-family','어미 곁에서 숨을 고르는 새끼',82,58,0,-6,1.03,1.06,21),
   glide('manta-feed','물을 거르는 만타의 머리지느러미',42,68,6,-4,1.04,1.11),
   glide('hammer','귀상어의 넓은 머리',82,63,-5,4,1.07,1.02,13),
   glide('orca','은빛 무리를 맴도는 범고래 세 마리',72,90,5,0,1.08,1.03),
   glide('whale-feed','고래상어 등에 흩어진 별무늬',38,65,-8,3,1.06,1.12),
   glide('white-close','백상아리의 등지느러미를 따라',67,42,6,-5,1.03,1.08),
   glide('mosa','모사사우루스의 긴 꼬리 · 추정 복원',36,57,5,-3,1.06,1.02,13),
   glide('mega-close','메갈로돈의 선회 · 추정 복원',84,61,-4,5,1.08,1.04),
   glide('blue-close','흰긴수염고래와 나란히',44,76,4,0,1.09,1.01)
  ]
 },
 {
  id:'calm',title:'잔잔한 바다',
  description:'산호초에서 심해까지, 느린 물결을 따라가요.',
  shots:[
   shot('reef-hall','빛이 드는 산호초',16),
   shot('clown','말미잘 속 흰동가리',16),
   shot('clam','대왕조개의 주름',14),
   shot('lagoon-hall','모래 위의 가오리',16),
   shot('eagle-ray','가오리 등에 흩어진 흰 점',17),
   shot('manta','만타가오리의 날갯짓',13),
   shot('kelp','일렁이는 다시마 숲',18),
   shot('whaleshark','고래상어의 별무늬',13),
   shot('whale','혹등고래의 긴 지느러미',13),
   shot('moon-jelly','보름달물해파리의 투명한 갓',18),
   shot('medusa','심해를 떠도는 해파리',14),
   shot('nautilus','나선을 따라 흐르는 줄무늬',12)
  ]
 },
 {
  id:'life',title:'생물의 하루',
  description:'해초를 뜯는 듀공과 조개 먹는 해달, 다이빙하는 펭귄을 가까이서 지켜봐요.',
  shots:[
   shot('amazon','물에 잠긴 아마존 숲',8),
   shot('pirarucu','피라루쿠의 숨 고르기',27),
   shot('moray','곰치와 청소새우',17),
   shot('graze','해초를 뜯는 듀공',10),
   shot('surface-breath','수면 위로 내민 코끝',9),
   shot('otter-close','조개 먹는 해달',14),
   shot('king-family','솜털 보송한 아기 왕펭귄',9),
   shot('gentoo-pair','젠투펭귄의 인사',15),
   shot('penguin-dive','펭귄의 다이빙',30),
   shot('seal-close','물범이 숨 쉬는 순간',41)
  ]
 },
 {
  id:'history',title:'시간 여행',
  description:'가라앉은 해적선과 수중 유적을 지나 고대 바다로 떠나요.',
  shots:[
   shot('wreck','잠든 해적선',13),
   shot('crab','갑판을 걷는 바위게',12),
   shot('lobster','바닷가재의 긴 더듬이',13),
   shot('lionfish','쏠배감펭의 줄무늬',12),
   shot('wreck-moray','포문 밖으로 나온 곰치',14),
   shot('ruin','바닷속 유적',13),
   shot('armillary','혼천의의 해와 달',13),
   shot('octopus','기둥을 감싼 여덟 팔',14),
   shot('canyon','깊은 해저 협곡',14),
   shot('vents','솟아오르는 열수',12),
   shot('ammonite','화석 속 암모나이트의 가상 복원',13),
   shot('liv','고대 고래 리비아탄',12),
   shot('mega','거대 상어 메갈로돈',12),
   shot('mosa','백악기의 모사사우루스',13)
  ]
 },
 {
  id:'small',title:'작은 바다',
  description:'해마가 꼬리를 감는 모습과 갯민숭달팽이의 꽃 같은 아가미를 가까이서 봐요.',
  shots:[
   shot('seahorses','잘피 사이에 숨은 해마',10),
   shot('seahorse','줄기를 감은 꼬리',11),
   shot('seahorse-strike','해마가 요각류를 빨아들이는 순간 · 느린 화면',11),
   shot('garden-eel','모래에서 고개를 내미는 가든일',16),
   shot('cuttlefish','갑오징어의 피부 위로 흐르는 줄무늬',13),
   shot('cuttle-strike','두 촉수로 새우를 낚아채는 순간 · 느린 화면',11),
   shot('puff','복어의 작은 가슴지느러미',13),
   shot('clown','흰동가리와 말미잘',14),
   shot('moray','곰치 곁의 청소새우',19),
   shot('crab','갑판 위 작은 게',13),
   shot('sponge-reef','해면과 산호 사이',11),
   shot('nudibranch','갯민숭달팽이의 주황빛 아가미',22),
   shot('moon-jelly','투명한 물결',16)
  ]
 },
 {
  id:'open',title:'먼바다 유영',
  description:'고래상어와 만타가오리가 먹이를 거르는 모습을 보고 흰긴수염고래를 따라가요.',
  shots:[
   shot('dolphin','수면을 가르는 큰돌고래',12),
   shot('bait','은빛으로 일렁이는 전갱이 떼',13),
   shot('tuna','참다랑어의 초승달 꼬리',10),
   shot('marlin','청새치의 긴 주둥이',10),
   shot('mola','위아래로 물을 젓는 개복치',12),
   shot('tip','지느러미 끝의 검은 무늬',12),
   shot('hammer','귀상어의 넓은 머리',13),
   shot('white','백상아리의 다섯 아가미 틈',13),
   shot('whale-feed','플랑크톤을 거르는 고래상어',17),
   shot('manta-feed','머리지느러미를 펴는 만타가오리',17),
   shot('squid','대왕오징어의 두 긴 촉수',13),
   shot('orca-close','범고래의 하얀 눈무늬',12),
   shot('whale','혹등고래의 물결치는 가슴지느러미',13),
   shot('blue','흰긴수염고래의 느린 유영',13)
  ]
 },
 {
  id:'drift',title:'빛의 바다',
  description:'해파리의 투명한 갓과 돌돌 말린 촉수, 빗판 위로 흐르는 무지갯빛을 만나요.',
  shots:[
   shot('moon-jelly','보름달물해파리의 네 잎 무늬',16),
   shot('jelly-gallery','빛의 해파리관',11),
   shot('spotted-pool','금빛과 푸른빛이 어우러지는 수조',14),
   shot('spotted-jelly','라군해파리의 흰 점과 여덟 입팔',17),
   shot('flower-pool','둥근 수조 속 해초 정원',14),
   shot('flower-hat','꽃모자해파리의 돌돌 말린 촉수',22),
   shot('comb-pool','물에 비친 작은 유리알',14),
   shot('comb-jelly','여덟 줄의 빗판 위로 흐르는 빛',21),
   shot('jelly','긴 촉수 사이로 스미는 햇살',15),
   shot('medusa','심해를 밝히는 해파리',17)
  ]
 },
 {
  id:'night',title:'밤의 수족관',
  description:'노을에서 아침까지, 물살에 반짝이는 플랑크톤과 극지의 오로라를 따라가요.',
  shots:[
   moonlit('manta','노을 아래 펼쳐진 두 날개',11,'dusk'),
   moonlit('dolphin','돌고래 꼬리 뒤로 번지는 푸른빛',11),
   moonlit('ray','물살에 반짝이는 플랑크톤',13),
   moonlit('wreck','난파선에 남은 등불',12),
   moonlit('armillary','바닷속 해와 달',10),
   moonlit('angler','어둠 속의 작은 미끼',8),
   moonlit('lure-shrimp','불빛 가까이 다가온 심해새우',8),
   moonlit('barreleye','위를 보던 초록색 눈이 돌아가는 순간',19),
   moonlit('vampire-squid','흡혈오징어의 빛나는 팔과 가느다란 실',27),
   moonlit('lantern-school','밤에 떠오르는 샛비늘치 무리',10),
   moonlit('lanternfish','별처럼 이어진 발광기관',12),
   moonlit('penguins','남극의 달빛과 펭귄 무리',12),
   moonlit('seals','오로라 아래의 고리무늬물범',14),
   moonlit('whale','아침 햇살 속 혹등고래',12,'day')
  ]
 },
 {
  id:'reef',title:'산호 정원',
  description:'청소놀래기를 따라가며 산호 틈에 숨었다 다시 피어나는 갯지렁이를 만나요.',
  shots:[
   shot('living-reef','산호초의 작은 이웃들',12),
   shot('sea-fan','물결에 흔들리는 부채산호',11),
   shot('blue-star','파란 불가사리의 둥근 팔 끝',12),
   shot('wrasse','검은 줄무늬의 청소놀래기',15),
   shot('tree-worms','산호 틈에 숨었다 다시 나오는 갯지렁이',37),
   shot('worm-crown','깃털처럼 갈라진 나선형 아가미',11),
   shot('sea-urchin','성게의 긴 가시 사이로 빛나는 푸른 점',12),
   shot('gold-fan','황금빛 산호의 그물 같은 가지',10),
   shot('clam','산호 사이에 자리 잡은 대왕조개',10),
   shot('clam-close','푸른 주름을 따라 늘어선 작은 눈',12),
   shot('clown','말미잘 촉수 사이를 누비는 흰동가리',14),
   shot('reefFish','산호초 위로 모여드는 물고기 떼',11),
   shot('turtle-clean','바다거북 등딱지에서 해조류를 뜯는 옐로탱',13)
  ]
 },
 {
  id:'reef-colors',title:'산호초의 여섯 빛깔',
  description:'옐로탱부터 방가이 카디널피시까지, 무리 속 한 마리를 따라가며 지느러미와 비늘을 살펴봐요.',
  shots:[
   ['yellow-tang','산호 사이를 누비는 옐로탱','꼬리 앞의 하얀 가시'],
   ['neon-damsel','작은 파랑돔 무리','몸을 돌릴 때 반짝이는 푸른 비늘'],
   ['foxface','나란히 헤엄치는 여우독가시치 한 쌍','눈을 지나 주둥이까지 이어진 검은 띠'],
   ['sailfin-tang','줄무늬를 두른 세일핀탱','돛처럼 펼쳐지는 등지느러미'],
   ['unicornfish','긴 꼬리를 흔드는 유니콘피시','이마의 뿔과 꼬리 앞의 푸른 돌기'],
   ['banggai','암초 곁에 머무는 방가이 카디널피시','검은 띠 사이로 흩어진 흰 점']
  ].flatMap(([id,group,detail])=>[shot(id,group,9),{...shot(id,detail,13),followFish:true}])
 },
 {
  id:'patterns',title:'무늬를 따라',
  description:'황제엔젤피시의 어린 시절과 다 자란 모습을 비교하고, 산호초에서 정어리 떼까지 이어지는 줄무늬와 점을 찾아봐요.',
  shots:[
   shot('emperor-young','꼬리 쪽으로 모이는 푸른 고리',16),
   shot('emperor','다 자란 황제엔젤피시의 노란 줄무늬',16),
   shot('bannerfish','검은 띠 위로 솟은 흰 깃발',14),
   shot('eel-catfish','꼬리까지 이어지는 쏠종개의 두 줄',14),
   shot('napoleon','나폴레옹피시의 눈가에 그려진 미로',17),
   shot('giant-grouper','바위 그늘에 숨은 대왕바리의 얼룩',16),
   shot('mackerel','고등어 등을 따라 흐르는 물결',14),
   shot('sardine','정어리의 은빛 옆구리에 찍힌 점',15),
   shot('eagle-ray','날개를 펼치면 보이는 흰 점',16)
  ]
 },
 {
  id:'pairs',title:'함께 사는 바다',
  description:'고래상어에 붙은 빨판상어부터 한 굴에 사는 망둑이와 딱총새우, 새끼를 돌보는 왕펭귄까지 만나 봐요.',
  shots:[
   shot('whaleshark','별무늬 고래상어',12),
   shot('remora','다시 달라붙는 빨판상어',16),
   shot('moray','곰치 입을 닦는 청소새우',25),
   shot('clown','말미잘 속 흰동가리',17),
   shot('anemone-shrimp','말미잘 아래서 춤추는 토르꼬마새우',16),
   shot('pistol-shrimp','망둑이 옆구리에 닿은 더듬이',11),
   shot('watchman-goby','꼬리로 위험을 알리는 망둑이',16),
   shot('garden-eel','나란히 고개 든 가든일',18),
   shot('gentoo-pair','젠투펭귄의 맞인사',21),
   shot('king-family','부모를 번갈아 올려다보는 새끼 왕펭귄',19)
  ]
 },
 {
  id:'whales',title:'고래와 나란히',
  description:'어미 곁을 오가는 새끼 혹등고래를 만나요. 흰긴수염고래의 눈에서 꼬리까지 천천히 헤엄쳐요.',
  shots:[
   shot('whale-family','나란히 헤엄치는 어미와 새끼',48),
   shot('whale','물살을 가르는 긴 가슴지느러미',13),
   shot('dolphin','큰돌고래의 잔잔한 몸짓',12),
   shot('orca-close','함께 방향을 트는 범고래',13),
   shot('blue','터널에서 올려다본 흰긴수염고래',13),
   shot('blue-close','흰긴수염고래의 눈에서 꼬리까지',68)
  ]
 },
 {
  id:'polar',title:'빙하 해안의 하루',
  description:'남극의 펭귄이 뛰어드는 물살을 따라가요. 밤이 오면 북극 물범관에 오로라가 펼쳐져요.',
  shots:[
   moonlit('king-family','아침을 맞은 왕펭귄 가족',15,'day'),
   shot('adelie','걸음을 옮기는 아델리펭귄',13),
   shot('gentoo-pair','고개를 숙여 인사하는 두 마리',19),
   shot('penguin-dive','바위에서 뛰어드는 젠투펭귄',30),
   shot('penguin-swim','날개로 물살을 가르며',21),
   moonlit('penguins','노을이 비치는 펭귄 해안',14,'dusk'),
   shot('seal-close','북극의 얼음 틈에서 숨 쉬는 물범',41),
   moonlit('seals','물범관에 내려온 오로라',21)
  ]
 },
 {
  id:'feeding',title:'수족관의 식사 시간',
  description:'집게로 조갯살을 집는 일본거미게부터 플랑크톤을 거르는 고래상어까지, 저마다 다른 식사법을 살펴봐요.',
  shots:[
   shot('spider-crab','여덟 다리로 모래를 딛고',9),
   shot('crab-feed','집게 끝에서 입으로 옮기는 조갯살',28),
   shot('otter-close','두 앞발로 조개를 쥐고',15),
   shot('graze','듀공이 해초를 뜯는 자리',11),
   shot('mandarin','바위 위의 작은 먹이를 좇는 만다린피시',18),
   shot('arowana','수면의 곤충을 낚아채는 실버아로와나',16),
   shot('manta','두 갈래로 갈라진 머리지느러미',9),
   shot('manta-feed','플랑크톤을 모으는 만타가오리',32),
   shot('whaleshark','수면 아래 다가오는 고래상어',10),
   shot('whale-feed','큰 입으로 물과 먹이를 한꺼번에',32)
  ]
 },
 {
  id:'sharks',title:'상어와 나란히',
  description:'백상아리와 눈높이를 맞추고, 귀상어의 넓은 머리와 복원한 메갈로돈의 거대한 턱을 살펴봐요.',
  shots:[
   shot('white-close','백상아리의 눈에서 꼬리까지',42),
   shot('mackerel','줄무늬가 일렁이는 고등어 떼',13),
   shot('tip','지느러미 끝이 검은 블랙팁 상어',12),
   shot('hammer','귀상어의 머리 양쪽 끝에 달린 눈',13),
   shot('whaleshark','별무늬가 이어지는 고래상어의 등',12),
   shot('remora','고래상어의 배에 붙은 빨판상어',16),
   shot('mega-close','메갈로돈과 함께 유영하기 · 추정 복원',42)
  ]
 },
 {
  id:'rivers',title:'숲속의 두 물길',
  description:'계곡의 물살을 따라 은어와 장수도롱뇽을 찾아봐요. 아마존 침수림에선 피라루쿠가 숨을 쉬러 수면으로 올라와요.',
  shots:[
   shot('cascade','바위 틈에서 쏟아지는 물줄기',11),
   shot('ayu-leap','폭포 앞에서 잇따라 뛰어오르는 은어',10),
   shot('stream','물 위의 숲과 물 아래의 돌밭',13),
   shot('ayu','물살 속에서 반짝이는 은어',19),
   shot('andrias','바위와 닮은 일본장수도롱뇽',14),
   shot('salamander-face','작은 눈 아래, 커다란 하품',13),
   shot('amazon','아마존의 물에 잠긴 숲',13),
   shot('arowana','수면에 떨어진 곤충을 낚아채는 실버아로와나',16),
   shot('discus','그린 디스커스의 청록빛 물결무늬',14),
   shot('piranha','나무뿌리 사이의 붉은배피라냐 무리',14),
   shot('pirarucu','피라루쿠가 공기를 들이마시는 순간',42)
  ]
 },
 {
  id:'brook',title:'계곡의 작은 사냥꾼들',
  description:'폭포 앞 아마고부터 물속으로 뛰어드는 물총새까지, 수면 위아래를 오가며 계곡의 하루를 만나요.',
  shots:[
   shot('stream','숲이 비치는 개울',10),
   shot('amago','붉은 점 사이로 번지는 물빛',13),
   shot('chub','피라미의 청록빛 옆구리',11),
   shot('river-shrimp','뒤로 튀어 오르는 민물새우',12),
   shot('sculpin','자갈밭과 닮은 둑중개류',11),
   shot('river-crab','두 집게를 앞세운 민물게',12),
   shot('dipper','물속에서 날갯짓하는 물까마귀',16),
   shot('river-snail','바위를 짚고 나아가는 다슬기',9),
   shot('strider','수면에 그려지는 작은 원',10),
   shot('dragonfly','나뭇가지와 물가를 오가는 잠자리',12),
   shot('kingfisher','물고기를 낚아채는 물총새',12),
   shot('tree-frog','젖은 돌 위 청개구리의 도약',14),
   shot('ayu-leap','물살을 거스르는 은어 한 쌍',10)
  ]
 },
 {
  id:'forest-year',title:'계곡의 사계',
  description:'올챙이가 헤엄치는 봄부터 반딧불이 밝히는 여름밤, 단풍이 비치는 물가와 겨울 폭포까지 한 계곡에 머물러요.',
  shots:[
   forest('stream','봄 · 연둣빛 숲 아래로',13,'spring',1,'day',[26,42,-4,4,1.04,1.14]),
   forest('tadpole','연한 꼬리로 물살을 젓는 올챙이',12,'spring',6),
   forest('tree-frog','이끼 위에서 뛰어오르는 청개구리',16,'spring',44),
   forest('diving-beetle','여름 · 물방개가 숨을 모으는 순간',14,'summer',2),
   forest('ayu-leap','소나기 속 은어의 도약',10,'summer',26),
   forest('cascade','빗소리가 잦아들고 빛이 드는 폭포',14,'summer',36),
   forest('stream','여름밤을 수놓는 반딧불',14,'summer',71,'night'),
   forest('dragonfly','가을 · 나뭇가지에 내려앉는 잠자리',21,'autumn',1),
   forest('stream','물 위로 번지는 단풍',13,'autumn',46,'day',[39,23,4,-3,1.15,1.05]),
   forest('cascade','겨울 · 눈 쌓인 바위와 고드름',13,'winter',25),
   forest('dipper','눈밭에서 물속으로 뛰어드는 물까마귀',14,'winter',42),
   forest('stream','눈이 갠 뒤의 고요한 물가',12,'winter',52,'dusk')
  ]
 },
 {
  id:'east',title:'다섯 물길을 따라서',
  description:'맹그로브 갯벌에서 출발해 산호섬과 백악기의 바다, 북극을 지나 벚꽃이 지는 연못까지 둘러보세요.',
  shots:[
   shot('mangrove','뿌리 사이로 드나드는 바닷물',10),
   shot('archer','나뭇가지의 곤충을 쏘아 떨어뜨리는 물총고기',10),
   shot('fiddler','갯벌 위에서 집게를 흔드는 농게',10),
   shot('islet','산호섬의 하얀 모래톱',10),
   shot('lagoon-ray','모래 위를 스치는 푸른 점',12),
    shot('ray-forage','푸른점가오리가 일으킨 모래 구름',9),
   shot('island-turtle','바다거북의 느린 날갯짓',12),
   shot('cretaceous','백악기로 돌아간 바다',10),
   shot('elasmo','협곡을 지나는 긴 목의 수장룡',14),
   shot('mosa-pass','모사사우루스의 커다란 꼬리',14),
   shot('aurora','오로라가 번지는 얼음 해안',10),
   shot('beluga','벨루가가 지나가는 물길',12),
   shot('beluga-ring','물속에 피어나는 벨루가의 공기 고리',8),
   shot('narwhal','물속에서 빛나는 나선형 엄니',12),
   shot('koi-pond','벚꽃잎이 떠 있는 연못',10),
   shot('koi','먹이를 따라 모이는 비단잉어',14)
  ]
 }
]

// A 320 ms opaque interval straddles each cut, including the loop seam.
// The one-second ramps have zero slope at both ends.
export function cue({shots},elapsed){
 const total=shots.reduce((sum,shot)=>sum+shot.duration,0)
 elapsed=elapsed%total||0
 if(elapsed<0)elapsed=(elapsed+total)%total
 let index=0
 while(elapsed>=shots[index].duration)elapsed-=shots[index++].duration
 const shot=shots[index]
 const distance=Math.min(elapsed,shot.duration-elapsed)
 const u=Math.min(1,Math.max(0,distance-.16))
 return {shot,index,elapsed,shade:1-u*u*(3-2*u)}
}
