import * as T from 'three'

const {sin,cos,hypot,max,min,atan2,PI}=Math
const tau=2*PI
const V=(...args)=>new T.Vector3(...args)
const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u)

// Annella-like coenenchyme. Keep the small calyces locked to local
// coordinates through a swell and roll their contrast off before aliasing.
const skin=`
 vec2 q=L.xy+vec2(.353,-.583)*L.z;
 float patchiness=fb(q*9.76);
 float grit=n(373.*q);
 vec2 micro=q*225.+.363*(ns(42.*q).xy-.5);
 float aa=1.-smoothstep(.236,.91,max(fwidth(micro.x),fwidth(micro.y)));
 float pore=length(fract(micro)-.5+.26*(ns(floor(micro)).rg-.5));
 float pit=1.-smoothstep(.041,.218,pore);
 float cup=1.-smoothstep(.071,.216,abs(pore-.243));
 float relief=aa*(.00052*cup-.0007*pit+.0004*grit);
 vec3 nn=microNormal(P,norm,relief+.0011*patchiness);
 float shadow=passingShade(P);
 float sunlit=sat(dot(nn,sun));
 float glancing=pow(1.-sat(-dot(nn,rd)),2.7);
 float tissue=.765+.425*patchiness+.21*(grit-.5)+aa*(.243*cup-.41*pit);
 float warm=smoothstep(.22,.91,patchiness);
 vec3 pigment=B*mix(vec3(.843,.606,.788),vec3(1.071,1.27,1.14),warm);
 if(U.x<.5){
  float encrusted=smoothstep(.41,.69,patchiness+.28*grit-.26*U.y);
  pigment=mix(pigment,vec3(.34,.186,.197),encrusted);
  pigment*=.54+.92*n(q*118.);
 }else if(U.x>2.5){
  pigment=mix(pigment,vec3(.875,.653,.422),.47*U.y);
  tissue=.85+.27*U.y+.16*grit;
 }
 float transmitted=sat(-dot(nn,sun));
 col=pigment*tissue*(.49+.388*sunlit+.233*sat(nn.y)+.212*transmitted);
 col+=sqrt(pigment)*vec3(.197,.141,.106)*(glancing+.33*aa*cup);
 float ca=caustic(P,1.91)*(1.-.94*shadow);
 col*= (.839+.434*ca)*(1.-.326*shadow)*(.678+.322*smoothstep(-1.66,1.31,P.y));
 col=mist(bounceLight(col,nn,rd),rd,d)+rays(rd,d);
`

const current=`
 float travel=max(p.y-.08,0.);
 float flex=travel*travel;
 float phase=t*.873+dot(modelMatrix[3].xz,vec2(.68,.29));
 float surge=phase-1.49*p.y+1.37*p.x;
 float ripple=1.73*phase-4.82*p.y-5.64*p.x;
 float dz=.044*sin(surge)+.012*sin(ripple);
 float dx=.013*cos(surge);
 norm.x-=flex*(.0603*cos(surge)-.0677*cos(ripple))*norm.z;
 norm.y-=(2.*travel*dz-flex*(.0656*cos(surge)+.0578*cos(ripple)))*norm.z+2.*travel*dx*norm.x;
 p.z+=flex*dz;
 p.x+=flex*dx;
`

// Voronoi cells of a jittered grid in growth space. Clipping by just
// the surrounding sites keeps construction linear in the number of holes.
function lace(random,phase,aperture){
 const columns=81,rows=43,sites=[]
 for(let j=0;j<rows;j++)for(let i=0;i<columns;i++){
  sites.push([i+.984*(random()-.5),j+.984*(random()-.5)])
 }
 const x=u=>(u-40)*.0154,y=v=>v*.0281-.042
 for(let j=2;j<rows-2;j++)for(let i=2;i<columns-2;i++){
  const index=j*columns+i,[u,v]=sites[index]
  const a=x(u),b=y(v),h=a/.62,k=(b-.064)/.989
  const r=hypot(h,k),angle=atan2(h,k)
  const notch=(c,w)=>Math.exp(-(((angle-c)/w)**2))
  const ragged=.022*sin(23*angle+phase)+.013*cos(37*angle-1.7*phase)
  const limit=.967+.035*sin(7*angle+phase)+ragged
   -.167*notch(.52,.058)-.092*notch(-.24,.045)-.147*notch(-.89,.085)
   -.32*max(0,Math.abs(angle)-.81)
  if(r>limit||Math.abs(angle)>1.276+.073*sin(15*r+phase))continue
  if(r<.173+.141*Math.abs(angle)+.064*sin(13*angle+phase)+.025*sin(22*angle))continue
  if(hypot((a+.196)*1.74,b-.559)<.042||hypot((a-.377)*1.21,b-.456)<.034)continue
  let cell=[[u-2,v-2],[u+2,v-2],[u+2,v+2],[u-2,v+2]]
  for(let dv=-2;dv<=2;dv++)for(let du=-2;du<=2;du++){
   if(du===0&&dv===0)continue
   const [sx,sy]=sites[index+dv*columns+du]
   const dx=sx-u,dy=sy-v,d2=dx*dx+dy*dy
   if(d2>8)continue
   const next=[]
   let prev=cell.at(-1),last=(prev[0]-u)*dx+(prev[1]-v)*dy-d2*.5
   for(const p of cell){
    const dist=(p[0]-u)*dx+(p[1]-v)*dy-d2*.5
    if((last<0)!==(dist<0)){
     const t=last/(last-dist)
     next.push([prev[0]+(p[0]-prev[0])*t,prev[1]+(p[1]-prev[1])*t])
    }
    if(dist<0)next.push(p)
    prev=p;last=dist
   }
   cell=next
  }
  aperture(a,b,r,cell.map(([p,q])=>[x(p),y(q)]))
 }
}

export function seaFan({k,material},variant=0){
 const amber=variant%2===1,phase=amber?1.74:.43
 let seed=amber?53607:98631
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const shadow=amber?[.451,.129,.035]:[.419,.059,.088]
 const tip=amber?[.992,.584,.136]:[.963,.27,.266]
 const pos=[],colours=[],kinds=[],weights=[],front=[],back=[]
 function vertex(p,c,kind,weight=1){
  pos.push(p.x,p.y,p.z)
  colours.push(c);kinds.push(kind);weights.push(weight)
  return colours.length-1
 }
 // Every vein and junction uses this folded surface, including at the
 // two levels of detail. The two colonies unfurl in opposite directions.
 function point(x,y){
  const f=min(1,hypot(x,y)*1.7)
  const xx=x*(.805+.508*y)+f*(.0177*sin(11*y+phase+4*x)+.0059*cos(27*x+11*y)+.0031*sin(47*y-17*x))
  const yy=.977*y+f*(.014*cos(12*x+phase+3*y)+.006*sin(29*x-14*y))
  const zz=f*(.117*sin(11*x+2.93*y+phase)+.065*cos(7.43*y-3.1*x)+.014*sin(26*x-6*y+phase))+.096*x
  return V(amber?-xx:xx,yy,zz)
 }
 function join(first,sides){
  for(let i=0;i<sides;i++){
   const a=first+i,b=first+(i+1)%sides
   front.push(a-sides,b-sides,b,a-sides,b,a)
  }
 }
 // The basal disc spreads over the rock, then narrows into the first axis.
 const root=point(0,.069)
 const rings=[[0,.092],[.011,.088],[.023,.061],[.039,.039],[.058,.029],[root.y,.025]]
 const sides=44
 for(const [j,[height,r]] of rings.entries()){
  const t=j/(rings.length-1)
  for(let i=0;i<sides;i++){
   const a=tau*i/sides
   const corrugation=.172*cos(7*a+phase)+.147*sin(3*a+.8)+.092*cos(13*a)
   const radius=r*(1+(1-t)*corrugation)
   const p=V(radius*cos(a),height*(1+1.13*corrugation*(1-t)),-radius*.821*sin(a))
   p.x+=t*root.x;p.z+=t*root.z
   vertex(p,mix([.267,.109,.102],shadow,t),0,t)
  }
  if(j)join(j*sides,sides)
 }
 function lid(first,n,flip){
  for(let i=1;i<n-1;i++)front.push(first,first+i+Number(flip),first+i+Number(!flip))
 }
 const foot=vertex(V(),shadow,0,0),crown=vertex(root,shadow,0),row=(rings.length-1)*sides
 for(let i=0;i<sides;i++){
  const next=(i+1)%sides
  front.push(foot,next,i,crown,row+i,row+next)
 }
 // Sweep tapering axes through shared fork locations, without rigid,
 // straight cylinders peeking out at the bends.
 function vein(...knots){
  const curve=new T.CatmullRomCurve3(knots.map(p=>V(...p)))
  const n=Math.ceil(curve.getLength()/.021),sides=knots[0][2]>.012?8:5
  const points=curve.getSpacedPoints(n),centres=points.map(p=>point(p.x,p.y))
  for(let j=0;j<=n;j++){
   const tangent=centres[min(n,j+1)].clone().sub(centres[max(0,j-1)]).normalize()
   const u=V(0,0,1).cross(tangent).normalize(),v=tangent.clone().cross(u)
   const r=max(.0006,points[j].z)*(.936+.118*random())
   const hue=mix(shadow,tip,.031+.624*Math.exp(-r*95)+.112*random())
   const first=colours.length
   for(let i=0;i<sides;i++){
    const a=tau*i/sides
    const p=centres[j].clone().addScaledVector(u,r*cos(a)).addScaledVector(v,r*sin(a))
    vertex(p,hue,1,r)
   }
   if(j)join(first,sides)
   if(!j||j===n)lid(first,sides,j===0)
  }
  return knots
 }
 const stem=vein([0,.058,.025],[.004,.113,.022],[-.018,.189,.0165],[-.007,.276,.013],
  [-.06,.394,.01],[-.046,.501,.008],[-.114,.636,.006],[-.129,.752,.004],[-.196,.929,.001])
 const west=vein(stem[1],[-.095,.208,.015],[-.177,.284,.011],[-.264,.336,.009],
  [-.312,.425,.007],[-.379,.54,.004],[-.409,.628,.001])
 vein(west[2],[-.259,.277,.008],[-.413,.352,.0046],[-.484,.369,.001])
 vein(west[4],[-.34,.542,.005],[-.289,.673,.003],[-.316,.812,.001])
 const spur=vein(west[2],[-.166,.412,.008],[-.242,.585,.006],[-.247,.743,.003],[-.272,.848,.001])
 vein(spur[1],[-.124,.489,.004],[-.157,.626,.001])
 vein(stem[6],[-.099,.765,.003],[-.022,.977,.001])
 const east=vein(stem[2],[.077,.225,.014],[.145,.321,.011],[.251,.43,.008],
  [.263,.561,.007],[.378,.701,.004],[.391,.799,.001])
 const lower=vein(east[1],[.196,.269,.011],[.306,.344,.008],[.441,.404,.005],[.516,.511,.001])
 vein(lower[2],[.362,.428,.005],[.407,.57,.003],[.501,.64,.001])
 const upper=vein(stem[3],[.057,.396,.009],[.072,.567,.007],[.137,.731,.005],[.171,.952,.001])
 vein(upper[2],[.005,.689,.004],[.049,.841,.003],[.061,.972,.001])
 vein(east[2],[.133,.455,.007],[.185,.545,.005],[.207,.678,.002],[.298,.824,.001])
 vein(east[4],[.283,.653,.004],[.238,.778,.002],[.228,.84,.001])
 vein([-.264,.336,.004],[-.359,.372,.003],[-.487,.52,.001])
 vein([-.114,.636,.004],[-.053,.69,.003],[-.034,.763,.001])
 vein([-.06,.394,.004],[-.124,.386,.003],[-.161,.48,.001])
 vein([.251,.43,.004],[.294,.526,.003],[.36,.625,.001])
 vein([.057,.396,.004],[.014,.484,.003],[.006,.596,.001])
 vein([.137,.731,.003],[.088,.852,.002],[.118,.956,.001])

 // Every neighbouring cell shares its ridge, front and back. The inner
 // loop is at mid-depth, rounding the branch towards the inside of a hole.
 const ridges=new Map(),boundary=new Map()
 function ridge(x,y,r){
  const key=Math.round(x*1e7)*2e7+Math.round(y*1e7)
  if(ridges.has(key))return ridges.get(key)
  const p=point(x,y),radius=.00189+.00105*random()
  const tint=mix(shadow,tip,.424+.38*r+.187*random())
  const a=vertex(V(p.x,p.y,p.z+radius),tint,2,r)
  vertex(V(p.x,p.y,p.z-radius),tint,2,r)
  ridges.set(key,a)
  return a
 }
 lace(random,phase,(x,y,r,polygon)=>{
  const open=.644+.198*random()+.042*r
  const tint=mix(shadow,tip,.267+.34*r+.116*random())
  const edge=polygon.map(([u,v])=>{
   const i=ridge(u,v,r)
   const j=vertex(point(x+open*(u-x),y+open*(v-y)),tint,2,r)
   return [i,j]
  })
  for(let i=0;i<edge.length;i++){
   const [a,c]=edge[i],[b,d]=edge[(i+1)%edge.length]
   front.push(a,b,d,a,d,c)
   back.push(a+1,d,b+1,a+1,c,d)
   const key=min(a,b)*65536+max(a,b)
   if(boundary.has(key))boundary.delete(key)
   else boundary.set(key,[a,b])
  }
 })
 // Small new shoots continue past the last fully fused cross-links.
 for(const [a,b] of boundary.values()){
  back.push(a,b+1,b)
  colours[a]=colours[a+1]=mix(colours[a],tip,.61)
  const p=V().fromArray(pos,3*a),edge=V().fromArray(pos,3*b).sub(p)
  if(weights[a]<.677||random()>.407||edge.lengthSq()<.000042||edge.lengthSq()>.00074){
   back.push(a,a+1,b+1)
   continue
  }
  edge.normalize()
  const axis=V(edge.y,-edge.x,0).normalize().multiplyScalar(amber?-1:1)
  const length=.005+random()*.014
  const bend=(random()-.5)*length*.65
  const start=colours.length
  for(let j=0;j<2;j++){
   const center=p.clone().addScaledVector(axis,length*(.44+.56*j)).addScaledVector(edge,bend*(.32+.68*j))
   const width=.00171-j*.00086
   for(let i=0;i<3;i++){
    const t=-tau*i/3
    const q=center.clone().addScaledVector(edge,width*sin(t))
    q.z+=width*cos(t)-.002
    vertex(q,mix(tip,[1,.683,.413],.25*j),2,1)
   }
  }
  const base=[a,a+1,b+1]
  for(let i=0;i<3;i++){
   const j=(i+1)%3,x=start+i,y=start+j
   back.push(base[i],base[j],y,base[i],y,x,x,y,y+3,x,y+3,x+3)
  }
  back.push(start+3,start+4,start+5)
 }

 // Emerging eight-armed polyps sit on a shared surface vertex. The light
 // tips, darker calyx and tiny clefts remain visible in profile.
 for(const a of ridges.values()){
  if(random()>.058)continue
  const base=V().fromArray(pos,a*3)
  const s=.0027+.0014*random(),heading=tau*random()
  const first=colours.length
  const tissue=mix(colours[a],tip,.34)
  for(let i=0;i<8;i++){
   const t=tau*i/8+heading
   vertex(V(base.x+.39*s*cos(t),base.y+.39*s*sin(t),base.z+.33*s),tissue,3,.26)
   const size=s*(.853+.3*random())
   vertex(V(base.x+size*cos(t+.39),base.y+size*sin(t+.39),base.z+s*(.72+.35*random())),tissue,3,1)
   const b=first+i*2,c=first+(i+1)%8*2
   back.push(a,b,c,b,b+1,c)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setIndex(front.concat(back))
 g.computeVertexNormals()
 k.add(g,(x,y,z,i)=>colours[i],0,(x,y,z,i)=>weights[i])
 const uv=g.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setX(i,kinds[i])
 const o=k.flush(null,false,material(skin,current))
 // Keep the edge in the frustum during the full range of the swell.
 o.geometry.computeBoundingSphere()
 o.geometry.boundingSphere.radius+=.06
 o.userData.farCount=front.length
 return o
}
