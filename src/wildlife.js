import {nettle} from './nettle.js'
import {buildDolphin} from './dolphin-detail.js'
import {buildWhaleShark} from './whale-shark.js'
import {buildMosasaur} from './mosasaur.js'
import {buildMoray} from './moray.js'
import {buildGiantSquid} from './giant-squid.js'

// Each section is [x,centre height,vertical radius,lateral radius].
// Fins have closed, tapered airfoil sections, with independent trailing edges.
export function wildLife({grid,paint,material,ellip,tube,atlas}){
 function line(rows,u){
  const t=u*(rows.length-1),k=Math.min(Math.floor(t),rows.length-2),a=t-k
  const p=rows[Math.max(0,k-1)],q=rows[k],r=rows[k+1],s=rows[Math.min(rows.length-1,k+2)]
  return q.map((x,i)=>x+a*(.5*(r[i]-p[i])+a*(p[i]-2.5*x+2*r[i]-.5*s[i]+a*(1.5*(x-r[i])+.5*(s[i]-p[i])))))
 }
 const whaleShark=()=>buildWhaleShark({grid,paint,material,atlas,line,common,lateral})
 const dolphin=()=>buildDolphin({grid,paint,material,line})
 const moray=()=>buildMoray({grid,paint,material,atlas})
 return {whaleShark:whaleShark(),dolphin:dolphin(),mosa:buildMosasaur({grid,paint,material,ellip,tube,atlas}),squid:buildGiantSquid({paint,material}),jelly:nettle({grid,material}),moray:moray()}
}
const common=`
 vec2 uv=L.xy*vec2(1.,1.3)+vec2(.01,.73)*abs(L.z);
 float grain=fb(uv*213.);
 float blotch=fb(uv*36.)-.5;
 float stripe=1.-smoothstep(-.043,-.011,L.y+blotch*.018);
 float limb=step(.5,B.x);
`
const lateral=`
 float u=max(.0,.33-p.x);
 float a=t*1.42-.16*sin(t*.57)-u*6.;
 a+=swimMotion.x;
 float swing=.151*swimMotion.y*u*u*sin(a);
 p.z+=swing;
 norm.x+=norm.z*.151*swimMotion.y*u*(2.*sin(a)-u*6.*cos(a));
 p.x+=.23*u*swing*swing;
`
