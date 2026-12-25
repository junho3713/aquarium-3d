// Durations are simulation seconds. The camera changes, the main animal
// clock keeps running, and every programme can start at any point in a cycle.
const shot=(id,title,duration)=>({id,title,duration})
export const programs=[
 {
  id:'calm',title:'잔잔한 바다',
  description:'산호초에서 심해까지, 느린 물결을 따라가요.',
  shots:[
   shot('reef-hall','빛이 드는 산호초',16),
   shot('clown','말미잘 속 흰동가리',16),
   shot('clam','대왕조개의 주름',14),
   shot('lagoon-hall','모래 위의 가오리',16),
   shot('manta','만타가오리의 날갯짓',13),
   shot('kelp','일렁이는 다시마 숲',18),
   shot('whaleshark','고래상어의 별무늬',13),
   shot('whale','혹등고래의 긴 지느러미',13),
   shot('moon-jelly','보름달물해파리의 투명한 갓',18),
   shot('medusa','심해를 떠도는 해파리',15)
  ]
 },
 {
  id:'life',title:'생물의 하루',
  description:'해달의 식사부터 펭귄의 다이빙까지 가까이서 지켜봐요.',
  shots:[
   shot('amazon','물에 잠긴 아마존 숲',13),
   shot('pirarucu','피라루쿠의 숨 고르기',13),
   shot('moray','곰치와 청소새우',25),
   shot('otter-close','조개 먹는 해달',16),
   shot('king-family','솜털 보송한 아기 왕펭귄',14),
   shot('gentoo-pair','젠투펭귄의 인사',20),
   shot('penguin-dive','펭귄의 다이빙',30),
   shot('seal-close','물범이 숨 쉬는 순간',41)
  ]
 },
 {
  id:'history',title:'시간 여행',
  description:'가라앉은 해적선과 수중 유적을 지나 고대 바다로 떠나요.',
  shots:[
   shot('wreck','잠든 해적선',17),
   shot('crab','갑판을 걷는 바위게',12),
   shot('lobster','바닷가재의 긴 더듬이',13),
   shot('lionfish','쏠배감펭의 줄무늬',12),
   shot('wreck-moray','포문 밖으로 나온 곰치',14),
   shot('ruin','바닷속 유적',16),
   shot('octopus','기둥을 감싼 여덟 팔',17),
   shot('canyon','깊은 해저 협곡',14),
   shot('vents','솟아오르는 열수',14),
   shot('liv','고대 고래 리비아탄',12),
   shot('mega','거대 상어 메갈로돈',12),
   shot('mosa','백악기의 모사사우루스',13)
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
