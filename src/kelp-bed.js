const {sin,cos,min,max,PI}=Math
const tau=2*PI

// Paint the footprints into the sand's existing shade channel. Limit work
// to the few rows a given stone covers, even for the little loose pebbles.
export function kelpSand({grid,V,add},floor,sand){
 const nx=64,nd=48,dx=8.94/nx,dd=7.1/nd
 const g=add(grid(nx,nd,(u,v)=>{
  const x=11.76+8.94*u,d=24.49+7.1*v
  return V(x,floor(x,d),-d)
 }),sand,1)
 const uv=g.attributes.uv
 return (x,d,w,depth)=>{
  const cx=(x-11.76)/dx,cy=(d-24.49)/dd
  const a=(w*1.35+.082)/dx,b=(depth*1.35+.082)/dd
  const strength=min(.57,w*2.9)
  for(let j=max(0,Math.ceil(cy-b));j<=min(nd,cy+b);j++){
   for(let i=max(0,Math.ceil(cx-a));i<=min(nx,cx+a);i++){
    const r=((i-cx)/a)**2+((j-cy)/b)**2
    if(r>=1)continue
    const ix=j*(nx+1)+i
    uv.setY(ix,min(uv.getY(ix),1-strength*min(1,(1-r)*1.65)))
   }
  }
 }
}

// Small outcrops face the glass. The star's underside follows the very
// same inclined surface as its footing, including the wear on the rock.
export function tidePools(k,bed,shadow){
 const {strip,random}=bed
 for(const [x,d,r,y,tilt,colour] of [
  [14.54,25.1,.249,.317,.39,[1.06,.305,.083]],
  [16.7,26.5,.201,.242,.093,[.988,.548,.11]],
  [18.12,25.58,.28,.311,.249,[.692,.23,.374]]
 ]){
  const phase=k.roll(0,tau),tint=k.tint(colour,k.roll(.95,1.11))
  const w=r*2.06,b=r*1.53
  const surface=(a,z)=>y+tilt*z+.08*a*cos(phase)+.009*sin(16*a+phase)*cos(z*13)
  shadow(x,d,w,b)
  strip(25,6,0,[.41,.383,.338],(u,v)=>{
   const a=u*tau,rho=(.001+v)*(1+.107*sin(3*a+phase)+.058*cos(7*a))
   const X=rho*w*(cos(a)+.16*sin(phase)),D=rho*b*sin(a)
   const skirt=max(0,(v-.73)/.27)
   return [x+X,max(.017,surface(X,D)-.43*skirt**2),-d-D,.96-.48*skirt]
  },true)
  strip(70,6,6,tint,(u,v)=>{
   const a=u*tau,arm=(.5+.5*cos(a*5))**2.35
   const reach=(.339+.651*arm)*(1+.108*cos(3*a+phase))
   const angle=a+phase+.158*sin(2*a+phase)*v*v
   const radius=r*(.001+v)*reach
   const X=radius*cos(angle),D=radius*sin(angle)
   const ridge=(1-v**3)*(.89-.26*v+.26*arm*v)
   return [x+X,surface(X,D)+r*(.293*ridge-.022),-d-D,ridge]
  },true)
  // Weathered fragments collect in the lee of each slab.
  for(let i=0;i<6;i++){
   const a=phase+i*.846
   const X=x+w*(cos(a)+.16*sin(phase)),D=d+b*sin(a)
   const size=r*(.21+.57*random())
   shadow(X,D,size,size)
   strip(10,4,0,[.379,.387,.339],(u,v)=>{
    const a=u*tau,l=size*(1.19-.13*sin(3*a+phase))*(.03+sin(PI*(.31+.69*v)))
    return [X+cos(a)*l,.083+size*v,-D+sin(a)*l*.74,.44+.49*v]
   },true)
  }
 }
 // Plumose anemones cling to the outer rocks. A short, folded column
 // supports a fan of fine tentacles. Only their free ends ride the surge.
 for(const [x,d,h] of [[13.08,24.99,.73],[13.39,25.08,.47],[13.61,25.04,.56],
  [18.85,25.04,.49],[19.15,25.03,.695],[19.41,24.93,.48],[19.63,24.99,.593]]){
  const scale=h-.13,angle=random()*tau
  const dx=.079*cos(angle),dz=.079*sin(angle),y=.15+scale*.73
  const colour=random()<.43?[1.06,.527,.315]:[1.05,.923,.697]
  shadow(x,d,.13,.12)
  strip(12,6,8,colour,(u,v)=>{
   const a=u*tau,r=scale*(.164+.046*cos(7*v)+.021*sin(5*a))*(v===1?.02:1)
   return [x+dx*v+r*cos(a),.077+(y-.077)*v,-d+dz*v+r*sin(a),v*.48]
  },true)
  for(let j=0;j<32;j++){
   const a=angle+j*2.4,spread=.054+.269*random(),curl=random()-.5
   const length=scale*(.367-spread*.51+random()*.081)
   strip(1,5,8,colour,(u,v)=>{
    const b=a+curl*v,rad=scale*(.032+spread*(1.53*v-.53*v*v))
    const w=scale*(.032-.029*v)*(2*u-1)
    return [x+dx+cos(b)*rad-w*sin(b),y-.031+length*v-.036*v**3+.39*w,
     -d+dz+sin(b)*rad+w*cos(b),.48+.52*v]
   })
  }
 }
}

// Lower fans grow out of gaps in the boulder field behind the silver fish.
export function understory({strip,random},shadow){
 for(const [x,d,size] of [[12.68,28.22,.86],[13.17,28.06,.54],[14.36,28.17,.41],
  [16.03,28.53,.42],[17.45,28.38,.77],[18.09,28.02,.47],[19.72,28.18,.82]]){
  const red=random()<.6
  shadow(x,d,.39*size,.28*size)
  for(let j=0;j<11;j++){
   const h=size*(.47+.73*random()),lean=size*(random()-.5)*1.3,phase=random()*tau
   const c=red?[.308+.17*random(),.137,.131]:[.248,.283+.078*random(),.08]
   strip(2,6,5,c,(u,v)=>{
    const edge=u*2-1,w=edge*h*(.019+.105*sin(v*PI))*(.78+.32*sin(v*15+phase))
    return [x+(.16+v)*lean+w+.097*sin(phase+6*v)*v,.065+h*v+.076*sin(v*4)*cos(phase)-.25*w,
     -d+v*.091*cos(phase+v*3)+w*cos(phase+v*7),edge+.25*v]
   })
  }
 }
}
