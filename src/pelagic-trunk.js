import {Vector3} from 'three'
import {smoothLoft} from './gallery-normals.js'

const {PI,cos,sin,abs,min,max,exp,sign}=Math
const bell=x=>exp(-x*x)
const ease=x=>{const u=min(1,max(0,x));return u*u*(3-2*u)}

// Work in atlas pixels. Each side of the mouth runs back along the cheek,
// so the first station has a different longitude at every meridian.
function lip(c,s){
 const side=s*s
 return [41.6+1.2*c+75.4*side,656+18*side-8.4*c,52*s]
}

export function pelagicTrunk({part,line,halfWidth,bill,ex,ey,er}){
 const n=bill?140:128,m=52
 // Join the new snout to the original loft at the first full eye section.
 const join=5/17,front=27
 function trunk(u,v){
  const c=cos(2*PI*v),s=v===1?0:sin(2*PI*v)
  const step=u*n
  let at=bill?u:join+(1-join)*(step-front)/(n-front)
  let rim,blend,center
  if(!bill&&step<front){
   rim=lip(c,s)
   const f=step/front,x=rim[0]+(167-rim[0])*f
   let a=0,b=join
   for(let i=0;i<13;i++){
    const t=(a+b)*.5
    if(line.getPoint(t).x<x)a=t
    else b=t
   }
   at=(a+b)*.5
   rim[0]=x
   blend=(1-f)**5
   center=1-ease(f*f)
  }
  const row=line.getPoint(at)
  const hi=row.y,lo=row.z
  let x=row.x,y=(hi+lo+(hi-lo)*c)*.5,z=halfWidth.getPoint(at).x*s
  if(rim){
   x=rim[0]
   // The jaw hinge sits below the eye. Let the height of the hinge
   // relax more slowly than the opening so the cheek cannot fold over.
   y+=(rim[1]-y)*blend+(rim[1]+8.4*c-(hi+lo)*.5)*(center-blend)
   z+=(rim[2]-z)*blend
  }
  const r2=((x-ex)**2+(y-ey)**2)/(er*er)
  const eye=er*(.237*exp(-r2*1.56)-.063*bell((r2-1.08)*1.84))
  const fold=bill?x-389+.009*(y-250)**2:x-351+.0036*(y-679)**2
  const plate=(bill?1.91:3.8)*(bell((fold+9)/11)-.55*bell(fold/5.6))
  z+=sign(s)*ease(abs(s)*2.7)*(eye+plate)
  const tx=bill?max(20,x):x+13*(1-ease((x-40)/54))
  const inset=min((lo-hi)*.27,bill&&x<212?1.7:bill?6:8)
  let ty=y+inset*c*abs(c)
  if(!bill&&x<118){
   // The opening in the atlas is white. Map the upper and lower lip
   // onto their own strips, leaving the dark inner lining to the fold.
   const a=1-ease((x-94)/24)
   const edge=c>=0?min(ty,644+.36*(tx-56)):max(ty,671+.19*(tx-56))
   ty+=(edge-ty)*a
  }
  return [x,y,z,tx,ty]
 }
 const body=part(0,n,m,trunk)
 smoothLoft(body,n,m)
 if(bill)return
 // Roll the lip inwards, then draw the lining to a closed fold. Keep
 // 140 stations in total and 46 on the coarse pass, including the jaw.
 const mouth=part(5,12,m,(u,v)=>{
  const [x,y,z]=trunk(0,v)
  const c=cos(2*PI*v),angle=PI*.5*min(1,u*4),q=max(0,(u*4-1)/3)
  const bend=1-cos(angle)
  return [x-4*c*c*sin(angle)+q*(34-17*(z/52)**2-1.2*c),
   y+c*(3*bend+5.4*q*q)+q*3,z*(1-.028*bend-.22*q),75,676]
 })
 smoothLoft(mouth,12,m,'mouth')
 const a=body.attributes.normal,b=mouth.attributes.normal,p=new Vector3(),q=new Vector3()
 for(let j=0;j<=m;j++){
  const i=(n+1)*j,k=13*j
  // The two grids run in opposite directions from the same edge.
  p.fromBufferAttribute(a,i).sub(q.fromBufferAttribute(b,k)).normalize()
  a.setXYZ(i,...p)
  b.setXYZ(k,...p.negate())
 }
}

// Keep the corner anchored as water passes through the mouth. Geometry
// and lining share the same local coordinates along their common rim.
export const tunaJaw=`
 hidePhase=fract(scale*13.71);
 if(B.x<.5||B.x>4.5){
  float vent=.5+.5*sin(3.04*t+scale*31.+.13*sin(cycle));
  float jaw=smoothstep(.391,.49,L.x)*(1.-smoothstep(-.018,-.011,L.y));
  p.y-=.0037*jaw*vent;
  float lip=abs(L.x-.24-4.33*(L.y+.0316)*(L.y+.0316));
  p.z+=.0026*sign(L.z)*vent*(1.-smoothstep(.0,.017,lip))*smoothstep(.032,.076,abs(L.z));
 }
`
