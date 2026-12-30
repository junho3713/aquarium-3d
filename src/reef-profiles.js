// Each panel number is the centre of a glass window. The first is
// photographed in the guide. Keep the home range separate from the span
// of the group: a pair of rabbitfish can cover a whole reef together.
export const reefProfiles={
 'yellow-tang':{
  name:'옐로탱',english:'Yellow tang',names:['옐로우탱','Zebrasoma flavescens'],
  note:'주둥이 끝으로 바위의 조류를 뜯어 먹어요. 밤에는 노란 몸빛이 어두워지고 옆구리에 흰 줄이 드러나요.',
  length:.186,count:4,width:.85,depth:.36,height:.36,level:1.68,gap:4.16,girth:.344,
  windows:[[1,1],[15,-1],[29,1],[51,-1]],
  swim:{width:1.23,depth:.55,radius:.235,rise:.34,pace:.231,rest:2.7,wait:8}
 },
 foxface:{
  name:'여우독가시치',english:'Foxface rabbitfish',names:['폭스페이스','폭스페이스 래빗피시','Siganus vulpinus'],
  note:'눈을 가로지르는 검은 무늬와 길쭉한 주둥이를 찾아보세요. 다 자라면 보통 두 마리가 짝을 지어 산호 주변을 돌아다녀요.',
  length:.226,count:2,width:.69,depth:.36,height:.31,level:1.83,gap:4.26,girth:.255,
  windows:[[4,-1],[12,1],[20,-1],[33,1],[42,-1],[56,1]],
  swim:{width:1.53,depth:.59,radius:.298,rise:.36,pace:.252,rest:2.4,wait:9}
 },
 'sailfin-tang':{
  name:'세일핀탱',english:'Sailfin tang',names:['세일핀 탱','Zebrasoma velifer','Zebrasoma veliferum'],
  note:'등지느러미와 뒷지느러미를 크게 펼치면 옆모습이 둥근 돛처럼 변해요. 몸의 세로 줄무늬가 지느러미까지 이어져요.',
  length:.332,count:3,width:1.33,depth:.64,height:.63,level:2.24,gap:4.76,girth:.427,
  windows:[[9,1],[26,-1],[46,1]],
  swim:{width:1.62,depth:.69,radius:.404,rise:.45,pace:.274,rest:2.1,wait:11}
 },
 unicornfish:{
  name:'유니콘피시',english:'Bluespine unicornfish',names:['유니콘탱','유니콘피쉬','Naso unicornis'],
  note:'눈 사이에서 뿔이 자라요. 꼬리자루 양옆에는 푸른 돌기가 두 개씩 있고, 꼬리 끝은 실처럼 길게 뻗어요.',
  length:.557,count:3,width:1.85,depth:.78,height:.72,level:2.68,gap:5.21,girth:.227,
  windows:[[13,-1],[32,1],[49,-1]],
  swim:{width:2.22,depth:.88,radius:.585,rise:.5,pace:.428,rest:1.32,wait:13}
 },
 banggai:{
  name:'방가이 카디널피시',english:'Banggai cardinalfish',names:['방가이 카디날','방가이 카디널피쉬','Pterapogon kauderni'],
  note:'세 줄의 검은 띠 사이로 흰 점이 흩어져 있어요. 한 마리씩 따라가 보면 점의 배열도 조금씩 달라요.',
  length:.073,count:10,width:.486,depth:.285,height:.252,level:1.38,gap:3.94,girth:.316,
  windows:[[5,-1],[21,1],[39,-1]],
  swim:{width:.54,depth:.276,radius:.116,rise:.144,pace:.084,rest:4.6,wait:4}
 },
 'neon-damsel':{
  name:'파랑돔',english:'Neon damselfish',names:['네온 담셀','Pomacentrus coelestis'],
  note:'파란 등과 노란 배를 가진 작은 자리돔과 물고기예요. 몸을 돌릴 때 옆구리의 푸른 비늘이 빛나는 걸 살펴보세요.',
  length:.075,count:11,width:.662,depth:.34,height:.37,level:1.59,gap:4.08,girth:.236,
  windows:[[0,-1],[14,1],[36,-1],[58,1]],
  swim:{width:.805,depth:.385,radius:.138,rise:.228,pace:.162,rest:1.72,wait:5}
 }
}
export const reefIds=Object.keys(reefProfiles)
