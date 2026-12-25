import {CatmullRomCurve3} from 'three'

const {sin,cos,PI,abs,min,max,floor}=Math

// Grow a single uninterrupted axis through the coil. Every offshoot
// starts at an actual ring of its parent, including the smallest polyps.
export function holdfast(k,i,[x,y,depth,h,yaw]){
 const {V,grid,add}=k
 let seed=(i+17)*30977
 const roll=(a,b)=>{
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return a+(b-a)*seed/4294967296
 }
 const side=i%2?1:-1,grip=V(x,y,-depth),r=h*.035
 const forward=V(sin(yaw),0,cos(yaw)).multiplyScalar(Math.sign(cos(yaw)))
 const along=d=>grip.clone().addScaledVector(forward,d)
 const at=(u,v,w)=>V(x+side*u,v,-depth+w)
 const root=at(.10,.022,-.085)
 const bark=[[.526,.257,.133],[.501,.299,.16],[.563,.203,.116]][i%3]
 const flesh=[[.889,.515,.292],[.852,.626,.346],[.928,.457,.331]][i%3]

 // Transport a frame along the curved skeleton and close the free end
 // over a rounded dome. The grip itself has a smooth circular section.
 function tube(rows,sides,order){
  const phase=roll(0,6.28)
  const first=rows[0],tip=rows.at(-1)
  const low=first.p.clone().sub(rows[1].p).normalize()
  const axis=tip.p.clone().sub(rows.at(-2).p).normalize()
  rows=[
   {p:first.p.clone().addScaledVector(low,.31*first.r),r:0},...rows,
   {p:tip.p.clone().addScaledVector(axis,.71*tip.r),r:.75*tip.r},
   {p:tip.p.clone().addScaledVector(axis,1.04*tip.r),r:0}
  ]
  const n=rows.length-1
  let up=V(1,0,0)
  for(let j=0;j<=n;j++){
   const row=rows[j]
   const dir=(rows[j+1]||row).p.clone().sub((rows[j-1]||row).p).normalize()
   if(abs(up.dot(dir))>.997)up=V(0,0,1)
   row.b=V().crossVectors(dir,up).normalize()
   row.a=up=V().crossVectors(row.b,dir).normalize()
   row.locked=order===0&&row.p.distanceToSquared(grip)<(h*.081)**2
   const age=min(1,.174*order+.202*j/n+.29*(j/n)**4+.086*sin(phase+1.68*j))
   row.color=bark.map((v,c)=>v+(flesh[c]-v)*age)
   row.light=(order===0?.39+.61*min(1,row.p.y/.18):.71+.29*min(1,j/3))
  }
  const g=grid(n,sides,(u,v)=>{
   const j=Math.round(u*n),row=rows[j],a=v*2*PI
   const width=row.locked?r:row.r*(1+.091*sin(3*a+phase+.92*j)+.051*cos(5*a-1.76*j))
   return row.p.clone().addScaledVector(row.a,width*cos(a)).addScaledVector(row.b,width*sin(a))
  })
  const norm=g.attributes.normal,average=V()
  for(let j=1;j<n;j++){
   const end=j+sides*(n+1)
   average.fromBufferAttribute(norm,j).add(V().fromBufferAttribute(norm,end)).normalize()
   norm.setXYZ(j,...average)
   norm.setXYZ(end,...average)
  }
  for(let j=0;j<=sides;j++){
   norm.setXYZ(j*(n+1),...low)
   norm.setXYZ(j*(n+1)+n,...axis)
  }
  add(g,(_x,_y,_z,j)=>rows[j%(n+1)].color,4,(_x,_y,_z,j)=>rows[j%(n+1)].light)
 }

 function branch(path,radii,order){
  const curve=new CatmullRomCurve3(path)
  const n=(path.length-1)*(order<2?3:2)
  const rows=Array.from({length:n+1},(_,j)=>{
   const t=j/n,d=t*(path.length-1),a=min(path.length-2,floor(d))
   return {p:curve.getPoint(t),r:radii[a]+(radii[a+1]-radii[a])*(d-a)}
  })
  tube(rows,[10,7,6][order],order)
  return rows
 }

 // Thread the strand from behind and bend the emerging tip down and
 // out to the side. Keep the straight portion clear of projecting buds.
 const stem=branch([
  root,at(.113,.057,-.078),at(.137,y*.25+.041,-.089),
  at(.129+.029*sin(1.9*i),y*.51+.026,-.127),
  at(.102+.023*cos(1.4*i),y*.73+.013,-.109),
  at(.087,y-.043,-.093),at(.04,y-.014,-.068),
  along(-.044),along(-.029),along(-.016),grip,
  along(.016),along(.023),along(.032),
  at(.013,y-.016,.048),at(.042,y-.034,.061),
  at(.072,y-.017,.048),at(.089,y+.012,.051),
  at(.083+.016*cos(i),y+.04+.014*sin(i),.045)
 ],[2.64,2.27,1.86,1.79,1.46,1.28,1.16,1.04,1,1,1,1,.81,.66,.55,.49,.42,.36,.251].map(q=>r*q),0)

 // Small swollen extensions from the living tissue of each branchlet.
 function bud(row,index){
  const a=index*2.39996+roll(-.35,.35)
  const dir=V(cos(a),roll(.23,.95),sin(a)).normalize()
  const size=roll(.00128,.00246)
  const span=row.r+size*roll(1.16,2.45)
  const step=(u,w)=>({p:row.p.clone().addScaledVector(dir,span*u),r:size*w})
  tube([step(0,.71),step(1,1.14)],4,3)
 }

 function sprig(parent,dir,length){
  const radius=parent.r*roll(.44,.68)
  const reach=dir.clone().setLength(length)
  const bend=roll(-.008,.008)
  const pts=[parent.p,...[.37,.76,1].map(t=>parent.p.clone().addScaledVector(reach,t)
   .add(V(bend*sin(4.2*t),.019*t*t,.007*sin(3.77*t))))]
  const stemlet=branch(pts,[radius,.81*radius,.58*radius,.52*radius],2)
  for(let j=4;j<=6;j++)bud(stemlet[j],j)
 }

 // Offset forks grow in a loose fan on the outer side of each animal.
 // The tallest branches remain behind the snout and dorsal fin.
 for(let j=0;j<4;j++){
  const base=stem[[7,11,14,16][j]]
  const p=base.p
  const width=[.083,.112,.041,.123][j]*roll(.79,1.19)
  const height=[.162,.197,.225,.096][j]*roll(.74,1.25)
  const fan=roll(-.081,.052)
  const path=[p,...[.21,.44,.65,.85,1].map(t=>p.clone()
   .add(V(side*width*(1.49*t-.49*t*t)+.011*sin((6.4+j)*t),
    height*t,fan*t+.013*sin(9*t+j)*t)))]
  const rad=base.r*roll(.52,.73)
  const axis=branch(path,[rad,.81*rad,.64*rad,.49*rad,.37*rad,.299*rad],1)
  for(let f=0;f<3;f++){
   const across=f===1?-.49:1
   const dir=V(across*side,roll(.38,1.23),roll(-.76,.65))
   sprig(axis[4+4*f],dir,roll(.034,.069))
  }
  for(let f=12;f<=15;f++)bud(axis[f],f+j)
 }
 for(const j of [47,50]){
  sprig(stem[j],V(.92*side,roll(-.54,.75),-.23),roll(.035,.047))
 }
 for(let j=45;j<55;j++)bud(stem[j],j)
 return root
}
