// Centreline coordinates, in metres. Use the same profile for the mesh,
// camera, instruments and the collision envelope around the glass.
export const R=50,C=R*2*Math.PI,panels=60,step=C/panels,first=3.44
export const gateLength=2.2,gateHalf=gateLength/2
export const gates=[7.5,18.5,54.5].map(i=>first+i*step)
export const halls=[23.5,47.5].map(i=>first+i*step)
export const wrap=s=>s-C*Math.floor(s/C)
export const distance=(s,target)=>wrap(s-target+C/2)-C/2
const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
export const zones=[
 {name:'산호 정원',start:gates[2],to:5},
 {name:'상어 터널',start:gates[0],to:56},
 {name:'고대 바다',start:gates[1],to:halls[0]},
 {name:'먼바다',start:166,to:188},
 {name:'고래 해역',start:222,to:halls[1]}
]
export function zoneIndex(s){
 const a=wrap(s)
 if(a>=zones[0].start)return 0
 for(let i=4;i>0;i--)if(a>=zones[i].start)return i
 return 0
}
export function depth01(s){
 const a=wrap(s)
 if(a<122)return ease((a-14)/108)
 if(a<185)return 1-.36*ease((a-131)/54)
 if(a<242)return .64+.36*ease((a-185)/57)
 // Keep both benches level and the final climb below an 8% grade.
 const u=Math.max(0,(a-256)/(C-256)),ramp=.17
 const round=x=>x*x/(2*ramp*(1-ramp))
 if(u<ramp)return 1-round(u)
 if(u>1-ramp)return round(1-u)
 return (1-u-ramp*.5)/(1-ramp)
}
export const floorY=s=>.95-3.72*depth01(s)
export function hall(s){
 const a=wrap(s)
 const d=Math.min(Math.abs(a-halls[0]),Math.abs(a-halls[1]))
 return 1-ease((d-3.6)/8.4)
}
export const expansion=s=>1.42*hall(s)
export const walkHalfWidth=s=>1.78+expansion(s)
export const insideGate=(s,pad=0)=>gates.some(g=>Math.abs(distance(s,g))<gateHalf+pad)
export function openStation(s,pad=1.9){
 for(const g of gates){
  const d=distance(s,g)
  if(Math.abs(d)<gateHalf+pad)return s-d+(d<0?-1:1)*(gateHalf+pad)
 }
 return s
}
