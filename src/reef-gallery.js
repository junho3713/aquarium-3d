import {first,step,floorY} from './course.js'

// Centre and measured vertical sections of the flank, in atlas pixels.
export const reefOutlines=[
 [323,233,[[27,259,274,1],[67,200,313,37],[153,137,351,59],[268,104,363,65],[373,129,334,51],[465,207,262,20],[503,218,242,4]]],
 [938,237,[[644,279,286,2],[718,274,291,14],[758,244,304,29],[822,148,333,55],[917,84,351,66],[983,110,365,58],[1042,181,342,35],[1086,217,300,24],[1114,229,264,9]]],
 [319,619,[[20,636,659,2],[54,602,678,34],[131,558,700,56],[247,528,711,67],[359,538,690,57],[458,591,650,23],[509,603,648,11]]],
 [936,615,[[635,632,651,2],[700,566,691,47],[801,514,707,58],[905,504,714,55],[1004,544,679,36],[1089,601,619,12],[1121,605,616,5]]],
 [318,1010,[[21,1043,1064,2],[81,968,1110,38],[152,912,1141,61],[266,863,1159,75],[400,872,1118,55],[468,982,1052,16],[503,995,1040,9]]],
 [949,1020,[[655,1065,1081,3],[706,1018,1105,36],[825,886,1160,57],[945,853,1172,68],[1060,888,1129,47],[1126,997,1054,13]]]
]

// Order follows the six UV islands in reef.png, left to right, top to bottom.
// Identify only to family where the atlas lacks diagnostic markings.
export const reefSpecies=[
 {id:'blue-tang',name:'블루탱',size:.288,pane:0,side:-1,height:1.54,
  fact:'파란 몸에 검은 무늬가 물감 팔레트처럼 둘러져 있어요. 몸을 돌릴 때 노란 꼬리와 가슴지느러미의 색을 비교해 보세요.'},
 {id:'copperband',name:'커퍼밴드 나비고기',size:.196,pane:0,side:1,height:2.16,
  fact:'길게 뻗은 주둥이 뒤로 주황색 줄이 지나가요. 등지느러미의 검은 점과 줄 속에 숨은 진짜 눈을 찾아보세요.'},
 {id:'snapper',name:'파란줄퉁돔',size:.342,pane:2,side:-1,height:1.74,
  fact:'노란 몸 옆으로 푸른 줄이 네 개 나란히 뻗어요. 가장 아래쪽 줄은 하얀 배와 맞닿아 있어요.'},
 {id:'trevally',name:'은빛 전갱이류',size:.511,pane:2,side:1,height:1.39,
  fact:'깊게 갈라진 꼬리와 등 쪽으로 솟은 지느러미를 살펴보세요. 몸을 돌릴 때 옆구리가 은빛으로 번쩍여요.'},
 {id:'flame',name:'플레임 엔젤피시',size:.141,pane:-1,side:1,height:1.42,
  fact:'붉은 주황빛 몸에 검은 막대 무늬가 있어요. 등지느러미와 뒷지느러미 끝에는 푸른 줄이 보여요.'},
 {id:'butterfly',name:'노란 나비고기류',size:.218,pane:1,side:-1,height:1.16,
  fact:'눈을 지나는 검은 띠와 몸에 난 가는 사선이 특징이에요. 정면에서 보면 몸이 옆으로 얼마나 납작한지 알 수 있어요.'}
]

// One resident of each shoal patrols the same outcrop whether watched
// from the walkway or followed closely. A continuous oval retains forward
// velocity through the turn and leaves the tentacles in the near lane.
export function reefPortrait(index,loc){
 const {size,side,pane,height}=reefSpecies[index]
 const station=first+(.5+pane)*step
 const phase=1.316*index
 const r=.469+.66*size,w=.228+.225*size
 const rate=.346+.057*Math.sin(1.97*index)
 const gap=3.91+.19*size,level=floorY(station)+height
 const route=time=>{
  const t=time*rate+phase
  const a=t+.137*Math.sin(t*2+phase)+.076*Math.sin(.87*time+phase)
  const arc=station+r*Math.sin(a)+.075*Math.sin(.62*t+phase)
  const lateral=gap+w*Math.cos(a)+.042*Math.sin(.88*t)
  const y=level+.095*Math.sin(2*a+phase)+.066*Math.cos(.28*time+phase)
  return loc(arc,side*lateral,y)
 }
 return {route,station,offset:side*1.68}
}

// Slight iridescence along the bronze or silver flanks. Do not imprint
// the scale pattern on the eyes or the transparent parts of a membrane.
export const reefSkin=`
 vec2 plate=vec2(49.,61.)*(L.xy+vec2(.17*L.y*L.y,.062*L.x*L.x));
 float widthPx=max(fwidth(plate.x),fwidth(plate.y));
 float detail=1.-smoothstep(.26,.85,widthPx);
 float luma=valueOf(base);
 float cobalt=smoothstep(.08,.61,base.b-base.r);
 float warmth=smoothstep(.19,.73,base.r-base.b);
 float silver=1.-max(cobalt,warmth);
 float variation=B.r<.5?B.g:.5;
 vec3 pigment=mix(vec3(luma),base,.88-.074*variation);
 pigment*=mix(vec3(.925,.95,.94),vec3(.91,.93,.852),cobalt);
 pigment+=vec3(.015,.042,.048)*cobalt;
 vec3 wet=reflect(rd,norm);
 float pool=pow(sat(wet.y),4.);
 float ribbon=exp(-25.*(wet.y-.27)*(wet.y-.27));
 float flank=.19+.81*smoothstep(.0,.48,luma);
 vec3 foil=mix(vec3(.059,.131,.173),vec3(.182,.201,.208),silver);
 if(B.r<.5){
  vec2 q=plate;
  q.x+=.5*mod(floor(q.y),2.);
  vec2 tile=fract(q)-.5;
  float line=exp(-119.*pow(abs(tile.x+.69*tile.y*tile.y-.28),2.));
  float scute=ns(floor(q)*3.75).g;
  float curve=sat(.72-abs(tile.y));
  float focus=smoothstep(-.39,-.22,L.x)*(1.-smoothstep(.16,.31,L.x));
  pigment*=1.+detail*curve*focus*(.18*(scute-.5)-.146*line);
  foil*=1.+detail*curve*focus*(.34*line+.4*(scute-.5));
 }else{
  // Fin rays carry less pigment and transmit cool light from behind.
  float spread=B.r>1.5?abs(B.g):B.b;
  pigment=mix(pigment,pigment*vec3(.73,.82,.89)+vec3(.077,.12,.162),spread*.69);
 }
 // The buried edge of the fin shares its adjacent flank's soft light.
 // Keep a glancing highlight at the silhouette, away from the joint.
 float joint=B.r>.5&&B.r<1.5?1.-smoothstep(.0,.41,B.b):0.;
 float dusk=.51+.35*oc+.283*top+.28*facing;
 dusk=mix(dusk,.747+.30*max(0.,sign(L.y)),.41*joint);
 vec3 lit=pigment*vec3(.9,.984,1.033)*dusk*(.965+(.09+.356*facing)*k);
 lit+=foil*(.32*rim+.59*pool+.56*ribbon+.55*shine)*flank;
 lit+=vec3(.015,.038,.049)*(.4+.58*top);
 col=lit;
`
