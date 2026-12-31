// Exhibit numbers are signage, not indices. Keep gaps when a proposed
// gallery hasn't been built, including in the guide and visit stamps.
export const eastStart=36.3,eastGate=33.45
// Keep a straight public aisle while the tall tank steps up and back.
let edge=eastStart
export const east=[
 {room:13,id:'mangrove',name:'맹그로브의 숲',en:'Mangrove forest',color:'#a0e48e',animals:[
  {id:'archer',name:'물총고기',english:'Archerfish',tags:['물고기'],x:-1.26,text:'나뭇가지 끝에 매달린 곤충을 찾아보세요. 물총고기가 물줄기로 곤충을 떨어뜨리고 수면에 닿은 먹이를 낚아채요.'},
  {id:'mudskipper',name:'짱뚱어',english:'Blue-spotted mudskipper',tags:['물고기'],x:2.49,text:'등 위로 솟은 두 눈과 푸른 점무늬를 찾아보세요. 물이 빠진 진흙 위에서 가슴지느러미를 짚고 폴짝 뛰어요.'},
  {id:'fiddler',name:'농게',english:'Fiddler crab',tags:['무척추동물'],x:3.33,text:'한쪽 집게만 유난히 커다란 수컷이 갯벌 위에서 손을 흔들듯 집게를 올려요.'},
  {id:'rockskipper',name:'말뚝망둥어',english:'Shuttles hoppfish',tags:['물고기'],x:-3.4,text:'두툼한 가슴지느러미로 젖은 땅을 밀어내며 뿌리 사이를 돌아다녀요.'}
 ]},
 {room:14,id:'islet',name:'산호섬의 해변',en:'Coral island',color:'#76ebde',animals:[
  {id:'island-turtle',name:'산호섬 바다거북',english:'Reef green turtle',tags:['파충류'],x:-1.99,text:'햇살이 비치는 얕은 물에서 넓은 앞지느러미를 천천히 저어요. 등딱지를 덮은 조각들의 무늬를 살펴보세요.'},
  {id:'lagoon-ray',name:'푸른점가오리',english:'Bluespotted ribbontail ray',tags:['물고기'],x:0.21,text:'황금빛 눈 바로 뒤의 숨구멍이 열리고 닫혀요. 모래 위로 내려앉아 배 쪽의 입으로 작은 새우나 조개를 찾아 먹어요.'},
  {id:'hermit',name:'소라게',english:'Hermit crab',tags:['무척추동물'],x:-3.18,text:'빈 고둥 껍데기를 등에 지고 하얀 모래 위를 걸어요. 껍데기 입구에서 나오는 더듬이를 찾아보세요.'},
  {id:'reef-pup',name:'어린 흑기흉상어',english:'Juvenile blacktip reef shark',tags:['물고기'],x:1.92,text:'얕은 산호초를 지나는 어린 상어예요. 물 위에서 보면 검은 등지느러미 끝이 특히 잘 보여요.'}
 ]},
 {room:16,id:'cretaceous',name:'백악기의 바다',en:'Cretaceous sea',color:'#72cbff',animals:[
  {id:'mosa-pass',name:'모사사우루스 유영',english:'Mosasaurus',tags:['파충류','고대 생물'],x:-0.45,text:'가상 복원한 백악기 바다의 대형 해양 파충류예요. 굵은 꼬리를 좌우로 움직여 바위 협곡을 가로질러요.'},
  {id:'elasmo',name:'엘라스모사우루스',english:'Elasmosaurus',tags:['파충류','고대 생물'],x:1.65,text:'몸통보다 긴 목과 작은 머리가 특징인 수장룡이에요. 네 지느러미의 움직임을 따라가 보세요. 가상 복원 전시예요.'},
  {id:'archelon',name:'아르켈론',english:'Archelon',tags:['파충류','고대 생물'],x:-2.49,text:'백악기의 거대한 바다거북을 가상 복원했어요. 넓은 앞지느러미와 휘어진 부리를 살펴보세요.'}
 ]},
 {room:17,id:'aurora',name:'북극의 바다',en:'Arctic ocean',color:'#b8b5ff',animals:[
  {id:'beluga',name:'벨루가',english:'Beluga whale',tags:['포유류'],x:-1.39,text:'둥근 이마와 등지느러미 없이 매끈한 등이 특징이에요. 하얀 벨루가가 입술을 오므릴 때, 공기 고리가 물속으로 퍼져 나가는 모습을 살펴보세요.'},
  {id:'narwhal',name:'일각고래',english:'Narwhal',tags:['포유류'],x:1.48,text:'길게 자라난 엄니를 보세요. 비스듬히 감긴 나선과 등 쪽의 불규칙한 얼룩이 보여요.'},
  {id:'walrus',name:'바다코끼리',english:'Walrus',tags:['포유류'],x:4.03,text:'얼음 위에서 졸던 바다코끼리가 고개를 들면 두 엄니 사이의 수염이 부채처럼 펼쳐져요. 콧구멍과 수염이 함께 움직이는 순간을 찾아보세요.'}
 ]},
 {room:19,id:'koi-pond',name:'황금빛 연못',en:'Golden pond',color:'#ffc88e',animals:[
  {id:'koi',name:'비단잉어',english:'Koi',tags:['물고기','무리'],x:-0.73,text:'벚꽃잎과 함께 먹이가 떨어지면 수면으로 모여들어요. 저마다 다른 주홍빛과 검은 무늬를 비교해 보세요.'},
  {id:'goldfish',name:'금붕어',english:'Goldfish',tags:['물고기','무리'],x:1.49,text:'하늘거리는 꼬리를 흔들며 연못을 누벼요. 긴 꼬리가 몸통보다 조금 늦게 휘어져요.'},
  {id:'softshell',name:'자라',english:'Softshell turtle',tags:['파충류'],x:-2.18,text:'물갈퀴로 모래를 짚으며 연못 바닥을 걸어요. 잠시 멈추면 가느다란 코를 어디로 내미는지 살펴보세요.'}
 ]}
].map((a,index)=>{
 const large=a.room===16
 const span=large?25.6:14.6,height=large?8.98:5.43,depth=large?14.65:8.55
 const west=edge
 edge+=span
 return {...a,index,span,height,depth,west,east:edge,x:west+span/2}
})
export const eastEnd=edge
export const byRoom=new Map(east.map(a=>[a.room,a]))
export const eastAnimals=east.flatMap(a=>a.animals.map(b=>({...b,room:a.room})))
export function eastAt(x,d){
 if(x<=eastGate||d<46.81)return null
 return east.find(a=>x<a.east)??east.at(-1)
}
export function eastNext(room,id){
 const bay=byRoom.get(room)
 const i=bay.animals.findIndex(b=>b.id===id)
 return bay.animals[i+1]||bay
}
const ringView={id:'beluga-ring',name:'벨루가의 공기 고리'}
const sandView={id:'ray-forage',name:'모래 속 먹이 찾기'}
const shelterView={id:'hermit-hide',name:'껍데기 속으로'}
export function eastAction(room,id){
 if(room===14&&id==='lagoon-ray')return sandView
 if(room===14&&id==='ray-forage')return eastNext(room,'lagoon-ray')
 if(room===14&&id==='hermit')return shelterView
 if(room===14&&id===shelterView.id)return eastNext(room,'hermit')
 if(room===17&&id==='beluga')return ringView
 return eastNext(room,id==='beluga-ring'?'beluga':id)
}
export function eastStops(extension){
 const stops={}
 for(const a of east){
  const lift=[.889,1.178,0,.138,.944][a.index]
  stops[a.id]=a.room===16?[a.x,extension+47.57,0,-.048,.777,1.69]:
   [a.x,extension+47.73,0,-.087-lift*.148,1,lift]
  for(const b of a.animals)stops[b.id]=[a.x+b.x,extension+(b.id==='elasmo'?53.32:53.04),0,0,1,
   ({archer:-.222,fiddler:.609,hermit:-.61,'lagoon-ray':.265,softshell:-1.04,
    'mosa-pass':2.34,elasmo:4.94,archelon:.87,narwhal:-.496,beluga:.34,
    walrus:2.031,mudskipper:.731,rockskipper:.785})[b.id]??.004]
 }
 stops['beluga-ring']=stops.beluga.slice()
 stops['ray-forage']=stops['lagoon-ray'].slice()
 stops[shelterView.id]=stops.hermit.slice()
 stops['koi-pattern']=stops.koi.slice()
 return stops
}

// One open aisle links five recessed windows. Slide past door posts
// without allowing a diagonal stride to pass through the side walls.
export function enterEast(p,x,d,offset){
 const mid=offset+48.34,half=.655
 const clamp=(a,b,v)=>Math.max(a,Math.min(b,v))
 const open=Math.abs(d-mid)<=half+1e-8
 if(p.x<=eastGate-.61&&(!open||x<=eastGate-.61))return false
 const hall=eastAt(p.x,mid-offset)
 if(!hall||p.x<hall.west+.61-1e-8||p.x>hall.east-.61+1e-8){
  p.x=x
  p.d=clamp(mid-half,mid+half,d)
 }else{
  p.x=clamp(open?eastGate-.61:hall.west+.61,open?eastEnd-.61:hall.east-.61,x)
  p.d=clamp(offset+47.42,offset+53.4,d)
 }
 return true
}
export const eastWalk=[
 [32.46,48.34,-1.57],[34.8,48.34,-1.57],
 ...east.flatMap(({x,room})=>room===16?[
  [x-11.32,48.34,-1.17],[x-7.42,49.31,-.69],[x-3.3,49.54,-.35],
  [x,49.87,.014],[x+4.62,49.46,.49],[x+8.95,48.76,.72],[x+11.33,48.34,.88]
 ]:[[x-5.87,48.34,-1.17],[x-3.67,49.42,-.63],[x,50.02,.014],[x+3.61,49.53,.63],[x+5.77,48.34,.66]]),
 ...east.slice().reverse().flatMap(({x})=>[[x+3.62,48.02,1.18],[x,48.18,.36],[x-4.9,48.29,1.33]]),
 [35.2,48.34,1.57],[32.64,48.34,1.42]
]
