import {eastAt,eastStart,eastStops,eastWalk} from './east-route.js'
import {R,first,step,distance,floorY} from './course.js'
import {shoreD} from './shore-cases.js'
import {bloom,bloomNames,bloomSite,bloomStops,inBloom,crossHall} from './bloom-route.js'

import {spiral,spiralName,spiralStops} from './spiral-route.js'
import {bay,bayStops,bayWalk,inBay,reflect,stream,streamStops} from './meadow-route.js'

// Local x, depth and eye height, looking back towards the glass at d=13.35.
export const crabStops={
 'spider-crab':[16.94,15.31,1.227],
 'crab-feed':[16.635,14.276,.873]
}

// d increases away from the ring centre. The branch leaves a single
// outer bay four spans past the wreck, between regular ring ribs.
export const entrance=first+13.5*step,threshold=1.87,extension=10
export const radius=1.96,clearWidth=1.47,foyer=extension+5.97
export const centre=extension+13.4,tankRadius=2.62
export const heading=Math.PI/2-.026
const {cos,sin,abs,atan2,min,max,hypot}=Math
const limit=(l,h,x)=>max(l,min(h,x))
export function fromRing(s,offset){
 const a=distance(s,entrance)/R
 return {x:(R-offset)*sin(a),d:(R-offset)*cos(a)-R}
}
export function toRing(x,d){
 return {s:entrance+R*atan2(x,R+d),offset:R-hypot(x,R+d)}
}
// Walking along the outer rail should never pull a visitor into the
// branch. The handover is a little beyond the normal walking width.
export function inMouth(s,offset){
 return abs(distance(s,entrance))<2&&abs(fromRing(s,offset).x)<=clearWidth+1e-8
}
// Follow the ring grade across the entire junction, then ease to a level
// floor. The deck, acrylic and camera all use this surface.
export function deckY(x,d){
 const u=limit(0,1,(d-2.7)/4)
 const y=floorY(entrance)
 return y+(floorY(toRing(x,d).s)-y)*(1-u*u*(3-2*u))
}
export const stops={
 ...bloomStops(extension),
 ...spiralStops(extension),
 ...bayStops(extension),
 ...streamStops(extension),
 ...eastStops(extension),
 gallery:[0,extension+5.98,0],
 'jelly-hall':[-4.48,extension+11.88,1.571,-.082],
 'moon-jelly':[-6.94,extension+11.88,1.571,-.056,1.94],
 'reef-hall':[4.37,extension+12.9,-1.65],
 'lagoon-hall':[0,extension+17.94,0],
 'eagle-ray':[0,extension+19.64,0,-.423,1.54,1.65],
 seahorses:[9.68,extension+18.18,0,-.127],
 seahorse:[9.592,extension+19.85,0,-.271],
 'seahorse-strike':[9.876,extension+19.85,0,-.17],
 'sponge-reef':[-9.68,extension+18.18,0,-.127],
 nudibranch:[-9.68,extension+19.88,0,-.517],
 'river-entry':[-3.64,extension+18.95,Math.PI/2,.008],
 amazon:[-13.77,extension+18.95,Math.PI/2,-.055],
 pirarucu:[-15.87,extension+18.95,Math.PI/2,-.116,1.49,.39],
 arowana:[-15.36,extension+18.95,Math.PI/2,-.077,4.82,.22],
 piranha:[-16.72,extension+18.95,Math.PI/2,-.323,3.76,0],
 discus:[-16.8,extension+18.95,Math.PI/2,-.352,4.92,-.32],
 'discus-fry':[-16.89,extension+18.95,Math.PI/2,-.18,6.6,-.35],
 otters:[-18.4,extension+33.36,0,-.287,1,.284],
 'otter-close':[-18.4,extension+35.54,0,-.27,2.12,.192],
 'otter-paws':[-18.4,extension+35.62,0,-.46,3.73,.67],
 'kelp-entry':[4.73,extension+18.95,-Math.PI/2],
 kelp:[16.22,extension+19.22,0,.016],
 trench:[16.22,extension+17.41,Math.PI,-.207],
 ...Object.fromEntries(Object.entries(crabStops).map(([id,[x,d,y]])=>[id,[x,extension+d,Math.PI,-.26,1,y-1.58]])),
 'cuttle-reef':[18.055,extension+shoreD.cuttlefish,-Math.PI/2,-.126],
 cuttlefish:[19.935,extension+shoreD.cuttlefish,-Math.PI/2,-.41],
 'cuttle-strike':[19.935,extension+shoreD.cuttlefish-.221,-Math.PI/2,-.41],
 'eel-garden':[18.055,extension+shoreD['garden-eel'],-Math.PI/2,-.126],
 'garden-eel':[19.935,extension+shoreD['garden-eel'],-Math.PI/2,-.55],
 penguins:[26.45,extension+18.96,-Math.PI/2,-.056],
 'penguin-close':[28.38,extension+18.96,-Math.PI/2,-.194],
 'penguin-swim':[28.52,extension+18.95,-Math.PI/2,-.17,1.24,-.559],
 'king-family':[29.06,extension+21.04,-Math.PI/2,-.102,3.68,.72],
 'gentoo-pair':[29.04,extension+16.67,-Math.PI/2,-.122,3.17,.72],
 adelie:[29.35,extension+17.96,-Math.PI/2,-.262,4.57,1.92],
 seals:[28.76,extension+33.32,0,-.148,1,.621],
 'seal-close':[28.36,extension+35.72,0,-.17,2.05,.605]
}
// The observation rooms open onto one continuous east-west walk.
// Walking boundaries are inset from the glass and the door jambs.
export const walkways={
 riverGlass:-17.13,river:-12.37,riverFront:extension+11.57,riverBack:extension+26.33,
 coastLeft:-15.79,coastRight:-13.95,otterFront:extension+32.12,otterBack:extension+35.88,
 otterLeft:-23.78,otterRight:-13.02,
 hall:7.16,kelp:12.22,kelpEnd:20.14,penguins:23.94,glass:29.68,
 front:extension+13.91,back:extension+23.85,
 polarFront:extension+10.04,polarBack:extension+27.86,
 near:extension+17.97,far:extension+19.94,
 iceLeft:25.93,iceRight:27.72,arcticFront:extension+33.08,arcticBack:extension+36.64,
 arcticLeft:22.33,arcticRight:35.19
}
export function section({x,d}){
 const exhibit=eastAt(x,d-extension)
 if(exhibit)return exhibit.room
 if(inBay(reflect(x),d-extension,spiral.right))return 12
 if(inBay(x,d-extension,spiral.right))return 11
 if(inBloom(x,d-extension))return d>extension+bloom.back?10:9
 if(x< -12.3&&d>=extension+26.95)return 8
 if(x< -7.7)return 7
 if(d>=extension+29.08&&x>21.6)return 5
 return x>20.68?4:x>7.7?3:2
}
export function areaName({x,d}){
 const exhibit=eastAt(x,d-extension)
 if(exhibit)return x<eastStart?'동쪽 관람로':['밀물과 썰물','산호 여울','고대 해협','오로라 해안','벚꽃 정원'][exhibit.index]
 if(inBay(reflect(x),d-extension,spiral.right))return x>stream.right?'계곡길':'산골 개울'
 if(inBay(x,d-extension,spiral.right))return x<bay.left?'해초길':'듀공 수조'
 if(d>extension+bloom.back)return spiralName(x,d-extension)
 const jellyCase=bloomSite(x,d-extension)
 if(jellyCase>=0){
  const across=Math.abs(x-bloom.x)<1.84
  return x<bloom.west||x>bloom.east||!across&&d-extension<35?'해파리 회랑':bloomNames[jellyCase]
 }
 if(x< -12.3&&d>=extension+26.95)return d<walkways.otterFront?'해안 통로':'해달 수조'
 if(x< -7.7)return x< -11.75?'피라루쿠 수조':'강숲길'
 if(x>21.6&&d>walkways.polarBack)return d<walkways.arcticFront?'빙하 통로':'고리무늬물범 수조'
 if(x>23.4)return '펭귄 수조'
 if(x>20.68)return '극지 통로'
 if(x>11.7)return d<extension+17.9?'일본거미게 수조':'해중림 수조'
 if(x>7.7)return '숲길'
 if(d<extension+8.6||(abs(x)<1.95&&d<centre))return d<extension+5.3?'연결 통로':'중앙 수조'
 if(d>extension+17.1||abs(x)<1.95)return '가오리관'
 return x<0?'해파리관':'산호초관'
}
export function advance(p,turn,forward,right){
 const dx=cos(turn)*right-sin(turn)*forward,dd=sin(turn)*right+cos(turn)*forward
 // Substep large strides and slide along both jambs and curved acrylic.
 const n=max(1,Math.ceil(hypot(dx,dd)/.085))
 for(let i=0;i<n;i++){
  const d=p.d+dd/n
  let x=p.x+dx/n
  if(p.d<foyer)x=limit(-clearWidth,clearWidth,x)
  const w=walkways
  if(crossHall(p,x,d,w,extension))continue
  if(p.x<=w.river&&p.d>w.riverBack){
   const inRoom=p.d>=w.otterFront
   p.x=inRoom?limit(w.otterLeft,w.otterRight,x):limit(w.coastLeft,w.coastRight,x)
   const aligned=p.x>=w.coastLeft&&p.x<=w.coastRight
   p.d=limit(aligned?w.riverFront:w.otterFront,w.otterBack,d)
   continue
  }
  if(p.x>21.6&&p.d>w.polarBack){
   const inRoom=p.d>=w.arcticFront
   p.x=inRoom?limit(w.arcticLeft,w.arcticRight,x):limit(w.iceLeft,w.iceRight,x)
   const aligned=p.x>=w.iceLeft&&p.x<=w.iceRight
   p.d=limit(aligned?w.polarFront:w.arcticFront,w.arcticBack,d)
   continue
  }
  if(p.d>=w.near&&p.d<=w.far)p.x=limit(w.riverGlass,w.glass,x)
  else if(p.x<=w.river)p.x=limit(w.riverGlass,w.river,x)
  else if(p.x>=w.penguins)p.x=limit(w.penguins,w.glass,x)
  else if(p.x>=w.kelp)p.x=limit(w.kelp,w.kelpEnd,x)
  else p.x=limit(-w.hall,w.hall,x)
  if(abs(p.x)>w.hall){
   if(p.x<=w.river)p.d=limit(w.riverFront,p.x>=w.coastLeft&&p.x<=w.coastRight?w.otterBack:w.riverBack,d)
   else if(p.x>=w.penguins)p.d=limit(w.polarFront,p.x>=w.iceLeft&&p.x<=w.iceRight?w.arcticBack:w.polarBack,d)
   else if(p.x>=w.kelp&&p.x<=w.kelpEnd)p.d=limit(w.front,w.back,d)
   else p.d=limit(w.near,w.far,d)
   continue
  }
  p.d=limit(abs(p.x)>clearWidth?foyer:0,extension+20.22,d)
  const r=hypot(p.x,p.d-centre),clear=tankRadius+.59
  if(r<clear){
   p.x*=clear/r
   p.d=centre+(p.d-centre)*clear/r
  }
  if(p.d<threshold)return true
 }
 return false
}

// A closed centreline for the optional walking tour, with the same fork
// and rear connection as the paths in the floor and visitor map.
export const circuit=[[0,7.46],[-2.89,8.11],[-4.78,9.91],[-5.25,12.42],
 [-5.25,14.48],[-4.57,16.81],
 // Sweep across the long river window and continue to the coast.
 [-5.64,18.71,1.21],[-9.68,18.71,.015],[-13.13,18.71,1.86],
 [-14.52,16.32,2.09],[-15.58,16.86,1.21],[-15.77,19.05,1.42],
 // Turn along the glass, then take in the bay beside the bench.
 [-15.42,22.14,1.17],[-15.09,25.19,.223],[-15.09,29.13,0],[-15.09,33.04,.61],
 [-16.42,34.22,.64],[-18.43,34.54,.033],[-20.76,34.68,-.45],[-22.18,34.14,-.86],
 [-21.17,32.97,-.59],[-18.4,32.5,0],[-15.59,33.53,-.46],
 // Walk the full north link. Pass the near side of the cylinder and
 // circle it once before approaching the combs in the east window.
 [-13.49,34.55,-1.42],[-11.23,34.55,-1.57],[-8.94,34.55,-.96],
 [-6.29,36.18,-.361],[-5.36,38.38,-.246],[-4.32,40.13,0],
 [-2.63,39.18,.6],[-.39,36.5,-1.16],[2.37,35.204,-.721],
 [4.56,35.13,0],[6.25,35.84,.731],[7.25,37.73,1.57],
 [6.41,39.68,2.375],[4.56,40.37,3.14],[2.69,39.58,-2.39],
 [1.86,37.73,-1.57],[2.69,35.87,-.746],[4.56,34.68,-.46],
 // Enter the west opening, return through the east by the comb jellies.
 [2.23,34.33,.69],[.073,35.23,.316],[0,38.54,0],[0,40.86,0],
 [0,43.07,0],[0,45.15,-.074],[.37,47.24,-.04],[.74,49.12,.108],
 ...bayWalk.map(([x,d,yaw])=>[reflect(x),d,-yaw]),
 [2.39,48.04,.49],[4.56,46.14,0],[6.73,48.04,-.49],
 [8.45,49.11,-.09],...bayWalk.slice(0,11),...eastWalk,...bayWalk.slice(11),[9.12,47.34,2.54],[9.12,45.12,2.84],
 [9.12,42.89,3.017],[9.12,40.72,3.18],[9.15,38.23,3.91],
 [10.01,36.58,4.71],[11.73,36.24,-.39],[13.44,39.92,0],
 [14.98,38.35,.44],[16.95,35.32,-.54],[18.67,34.55,-1.36],
 [20.66,34.55,-1.57],[22.97,34.55,-1.27],[25.47,34.95,-.83],
 [28.87,34.66,0],[31.67,34.32,.391],[30.14,33.94,.927],
 [27.68,33.89,1.73],[26.77,33.67,2.56],[26.825,30.56,3.14],
 [26.825,27.27,3.14],[27.47,23.11,-2.11],[27.47,19.82,-1.47],[27.45,17.47,-1.78],
 [25.73,17.4,-2.03],[24.29,18.94,1.58],[22,18.95,1.57],[19.88,18.95,1.57],
 [19.26,20.02,-1.91],[18.97,21.72,-1.64],[18.31,22.53,-1.54],
 [17.26,21.78,-.51],[16.36,20.16,0],[17.98,19.32,1.74],
 [18.65,18.34,2.53],[18.17,16.15,3.51],[18.56,15.39,4.62],
 [17.46,15.96,4.21],[16.69,17.02,3.24],[15.22,17.24,3.27],[13.6,18.13,2.56],[12.52,18.95,1.61],
 [9.68,18.95,.015],[5.72,18.95,1.57],[2.58,18.32],[0,18.78],[2.58,18.32],
 [4.57,16.81],[5.25,14.48],[5.25,12.42],[4.78,9.91],[2.89,8.11]].map(([x,d,look])=>[x,d+extension,look])
// Rejoin along an unobstructed line, including at the back of the
// cylinder. Use the actual stride and jamb constraints on first entry only.
export function nextStop(p){
 if(p.d<extension+6.8)return 0
 let best=Infinity,index=0
 for(let i=0;i<circuit.length;i++){
  const [x,d]=circuit[i],r=hypot(p.x-x,p.d-d)
  if(r>=best)continue
  const test={x:p.x,d:p.d}
  advance(test,0,d-p.d,x-p.x)
  if(hypot(x-test.x,d-test.d)>1e-6)continue
  best=r;index=i
 }
 return best<.34?(index+1)%circuit.length:index
}
export function tour(p,dt){
 let [x,d]=circuit[p.next]
 if(hypot(p.x-x,p.d-d)<.36){
  p.next=(p.next+1)%circuit.length
  ;[x,d]=circuit[p.next]
 }
 const angle=atan2(p.x-x,d-p.d)
 advance(p,angle,dt*1.22,0)
 if(circuit[p.next][2]!=null)return circuit[p.next][2]
 // Look obliquely into each outer habitat while keeping the route in view.
 const outward=atan2(-p.x,p.d-centre)
 const delta=atan2(sin(outward-angle),cos(outward-angle))
 return angle+limit(0,1,(p.d-extension-7.65)/1.2)*.56*delta
}
