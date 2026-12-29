import {BufferGeometry,Float32BufferAttribute,Vector3} from 'three'
import {gridNormals} from './mesh-build.js'

const {sin,cos,PI,min,max,abs,exp}=Math
const tau=PI*2
const V=(x,y,z)=>new Vector3(x,y,z)

// Independent streams keep the fish, the existing canopy and the flecks
// downstream of the forest on exactly their previous random sequences.
function stream(seed){
 return (a,b)=>a+(b-a)*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}

// The ends of each folded blade meet in a single point. Sharing those
// vertices saves four faces per blade and leaves room for riverbank plants
// in the existing foliage draw. U.x is signed distance from the midrib.
export function leafBatch(k){
 const xyz=[],colors=[],uv=[],faces=[]
 function blade(rows,point,color,tag=0){
  for(let row=0;row<=rows;row++){
   const at=xyz.length/3,v=row/rows,edge=row&&row<rows?1:0
   for(let side=-edge;side<=edge;side++){
    const p=point(side,v)
    xyz.push(p.x,p.y,p.z)
    uv.push(tag+side,v)
    colors.push(color)
   }
   if(row===1)faces.push(at-1,at+1,at,at-1,at+2,at+1)
   else if(row===rows)faces.push(at-3,at-2,at,at-2,at-1,at)
   else if(row)for(let a=at-3;a<at-1;a++)faces.push(a,a+1,a+4,a,a+4,a+3)
  }
 }
 function finish(){
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(xyz,3)).setIndex(faces)
  gridNormals(g)
  k.add(g,(_x,_y,_z,i)=>colors[i])
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 }
 return {blade,finish}
}

// Strata exposed by the river. A recessed band below the shelf casts a
// deep shadow. The low central saddle leaves the fallen crown in view.
const strata=[
 // fraction of depth, height, ambient exposure
 [0,0,.34],[.106,.161,.8],[.239,.274,.92],[.283,.375,.61],
 [.438,.592,.28],[.359,.696,.62],[.405,.823,.89],[.654,.979,1.12],[1,1,.82]
]
const foot=x=>-5.818-.135*sin(x*1.81)-.081*sin(x*4.27+.14)
const hill=(x,centre,r)=>exp(-(((x-centre)/r)**2))

export function riverCut(k,shade){
 const {grid,add}=k
 for(const side of [0,-1,1]){
  const columns=side?24:89
  const colour=side?[.429,.307,.192]:[.486,.325,.191]
  const g=grid(columns,strata.length-1,(u,v)=>{
   const i=Math.round(v*(strata.length-1)),[d,y]=strata[i]
   const edge=side?-7.49+7.282*u:15.964*u-7.982
   const wobble=.074*sin(9.17*edge+1.87*i)+.026*sin(24.1*edge-3.62*i)
   const height=side?(1-.93*u**9)*(.77+.29*sin(edge*1.56+side)+.11*sin(edge*5.67)):
    .378+1.37*hill(edge,-5.87,1.749)+.53*hill(edge,-2.96,1.02)+
    .39*hill(edge,3.92,1.01)+1.04*hill(edge,6.43,1.48)+.124*cos(3.11*edge)
   const lip=side?-7.093-.103*cos(edge*3.16):foot(edge)
   const face=lip+(-7.982-lip)*d+wobble*4*d*(1-d)
   const h=.087+height*y*(1+.044*sin(6.29*edge)+.053*sin(edge*2.46+i)+.31*wobble)
   if(i===0)shade(side?-side*face:edge,side?edge:face,.47,.427,.848)
   return side?V(-side*face,h,edge):V(edge,h,face)
  })
  add(g,colour,2,(_x,_y,_z,i)=>strata[Math.floor(i/(columns+1))][2])
 }
}

// The cut's height and exposure are baked into U.y. Bark fragments,
// horizontal silt layers and soft banks of liverwort keep the relief
// legible underwater as well as through the side panes.
export const cutSkin=`
 if(U.x>1.5){
  float bankAxis=L.x+.83*L.z;
  vec2 plane=vec2(bankAxis,L.y);
  float fold=.58*n(plane*4.8)+.28*n(plane*14.3)+.14*n(plane*51.);
  float layers=sin(38.*L.y-.82*bankAxis+4.7*fold+.25*grain);
  float fines=n(plane*vec2(13.,71.)+.54*fold);
  float pocket=smoothstep(.52,.84,.54*fines+.43*fold+.24*grit);
  float groove=1.-smoothstep(.097,.316,abs(layers));
  float moss=smoothstep(.5,.84,fold+.291*top-.164*pocket);
  vec3 loam=B*(.462+.458*grit+.309*fines+.146*grain-.261*groove-.381*pocket);
  vec3 soil=mix(loam,vec3(.248,.337,.105)*(.319+.904*grit),.88*moss);
  vec3 relief=microNormal(P,norm,.013*fold+.005*fines-.008*pocket-.0027*groove);
  float lit=sat(dot(relief,forestLight));
  col=soil*U.y*(shade+.27*top+.83*warm*lit+.77*beam);
 }
`

export function snags(limb,trunks,log){
 const roll=stream(377534)
 const grow=(path,r,end,tone,slices,sides=5,flare=0)=>
  limb(path,r,end,tone,slices,sides,flare,roll)
 const bark=[.277,.169,.098],heartwood=[.517,.343,.187],root=[.323,.202,.117]
 // A snag has rolled onto the exposed left bank. Its crown is partly
 // buried at both ends. Short splinters project from the dry heartwood.
 const snag=grow([V(-6.817,.124,-6.08),V(-6.051,.697,-5.81),V(-5.272,1.257,-5.869),
  V(-4.614,1.123,-5.727),V(-3.492,.519,-5.667),V(-2.373,.104,-5.691)],
  .184,.035,bark,19,9,.25)
 for(let j=0;j<6;j++){
  const p=snag.getPoint(.189+j*.109),dx=j%2===0?1:-1
  const q=V(p.x+dx*roll(.24,.57),p.y+roll(.11,.417),p.z+roll(-.036,.117))
  const r=V(q.x+dx*roll(.221,.541),q.y+roll(-.097,.412),q.z-.111)
  const branch=grow([p,q,r],.068,.005,j%2?heartwood:root,6,6)
  const node=branch.getPoint(.623)
  grow([node,V(q.x+.05,q.y+.16,q.z-.043),V(q.x+dx*.104,q.y+.337,q.z-.14)],.023,.0018,heartwood,4)
 }
 // Two much lower driftwood snags collect litter in the sand. Every
 // offshoot starts on the wood and ends below the swimming plane.
 for(const [x,z,length,slope] of [[-5.812,-1.384,2.116,-.426],[2.74,-3.58,2.924,.31]]){
  const wood=grow([V(x,.105,z),V(x+.142*length,.219,z+.093),
   V(x+.46*length,.192,z+length*slope*.51),V(x+.68*length,.226,z+.561*length*slope),
   V(x+length,.113,z+length*slope)],.091,.026,bark,16,7,.29)
  for(let i=0;i<7;i++){
   const p=wood.getPoint(.216+.096*i)
   const q=V(p.x+roll(-.223,.183),.235+roll(-.041,.018),p.z+(i%2?-.34:.18))
   const r=V(q.x+roll(-.289,.336),i%3===0?.279:.146,q.z+roll(-.313,.291))
   grow([p,q,r],.044,.006,i%3===0?heartwood:root,5)
  }
 }
 // Live aerial roots sweep out from the existing wood. Fine rootlets
 // descend from their knees like wet cords caught in the current.
 for(const [i,dir,reach] of [[2,1,1.317],[3,-1,1.02],[4,-1,1.73],[6,1,1.39],[7,-1,1.643]]){
  const p=trunks[i].getPoint(roll(.429,.56))
  const knee=V(p.x+.56*dir*reach,p.y*.733,-5.973+roll(-.127,.162))
  const toe=V(p.x+dir*reach,.509,-5.711)
  const arc=grow([p,p.clone().lerp(knee,.537).add(V(-.16*dir,.12,.07)),knee,
   toe,V(toe.x+.136*dir,.106,toe.z-.161)],.099,.032,root,11,7,.32)
  for(let j=0;j<5;j++){
   const a=arc.getPoint(.236+j*.067),phase=roll(0,tau),bend=roll(-.21,.24)
   const h=a.y-(j%3?.132:roll(.521,1.23))
   const cord=Array.from({length:6},(_,index)=>{
    const s=index/5
    return V(a.x+s*(bend+.086*sin(7*s+phase)),a.y-s*h,a.z+s*(.102+.056*sin(11*s+phase)))
   })
   grow(cord,.021,.0027,j%2?root:heartwood,6,4)
  }
 }
 // On the lower trunks a small clump of aerial roots hangs just across
 // the wet line. The same socket will support its broad leaves later.
 const sockets=[]
 for(const [i,offset,depth,at] of [
  [2,.165,.154,.404],[3,-.061,.079,.367],[4,-.123,.064,.44],
  [6,.123,.186,.381],[7,-.013,.142,.442]
 ]){
  const p=trunks[i].getPoint(at).add(V(offset,0,depth))
  sockets.push(p)
  for(let j=0;j<3;j++){
   const drop=roll(.571,1.452),phase=roll(0,tau),drift=roll(-.24,.24)
   const points=Array.from({length:7},(_,a)=>{
    const t=a/6
    return V(p.x+drift*t+.059*sin(12*t+phase),p.y-drop*t,
     p.z+.346*t*(1.86-.92*t)+.062*sin(6*t+phase))
   })
   grow(points,.017,.0029,j===0?root:heartwood,6,4)
  }
 }
 const fork=log.getPoint(.981)
 for(const side of [-1,1]){
  grow([fork,V(-1.92,1.829+.049*side,-6.05),V(-2.06+.032*side,1.859+.146*side,-6.023)],
   .039,.011,heartwood,4)
 }
 return sockets
}

export function riverPlants(leaves,bed,shade,sockets){
 const roll=stream(55293)
 const herb=[[.212,.386,.086],[.341,.479,.102],[.124,.369,.164],[.107,.315,.134],[.294,.41,.136]]
 const litter=[[.386,.241,.093],[.624,.354,.151],[.339,.156,.049],[.527,.391,.168]]
 const tint=(color,light)=>color.map(c=>c*light)
 // Curve the outer growth away from the fish lane. A hard clamp here
 // would turn the ends of the splayed leaves into a single flat wall.
 const turn=(x,cap,r)=>x<cap-r?x:cap-r+r*Math.tanh((x-cap+r)/r)
 // Taller leaves rise at the heart of each plant. Older ones spiral out
 // of the current, curling back at their ends and twisting on the midrib.
 function rosette(p,size,count,hue,kind){
  const phase=roll(0,tau),air=kind==='epiphyte',small=kind==='shoal'
  for(let j=0;j<count;j++){
   const age=(j+.5)/count
   const a=j*2.39996+phase+roll(-.231,.231)
   const dx=cos(a),dz=sin(a),dir=roll(-.36,.36)
   const len=size*roll(.697,1.141),height=len*(.97-.918*age)
   const reach=len*(.14+.91*age)
   const width=len*(air?.19:small?.072:.11)*roll(.57,1.184)
   const twist=roll(-.78,.78)
   const deep=j%5===1?[.341,.366,.092]:age>.74?[.318,.316,.093]:hue
   const colour=tint(deep,roll(.64,1.16)*(1.16-.29*age))
   leaves.blade(air?6:small?3:size>.76?5:4,(side,u)=>{
    const broad=air?1.3-.82*u:.633+.67*u+.16*sin(u*7.9+a)
    const spread=width*broad*sin(PI*u)**.71
    const wall=side*spread*(1+.09*sin(u*14+phase+side))
    const across=wall+dir*reach*u*u+.096*len*u*sin(5*u+a)
    const fold=spread*(side*twist*(1.46*u-.605)+side*side*.313)
    const arch=(air?.244:.192)*len*age*sin(PI*u)
    const x=p.x+dx*reach*u-dz*across,y=p.y+height*u+arch+fold,z=p.z+dz*reach*u+dx*across
    // Hold the wet leaves outside the shoaling channel and leave a
    // little more clearance for their tips in the current.
    if(kind==='bank')return V(x,y,turn(z,-5.528,.09))
    if(kind==='side')return V(-Math.sign(x)*turn(-abs(x),-7.028,.102),y,z)
    if(small)return V(x,turn(y,.361,.067),z)
    return V(x,y,turn(z,-5.661,.139))
   },colour,5)
  }
  if(!air)shade(p.x,p.z,.56*size,.316*size,.841)
 }
 for(const [x,size,n,color] of [
  [-6.314,.806,11,0],[-5.777,.447,8,3],[-4.439,.742,13,2],[-3.91,1.063,14,3],
  [-2.019,.503,11,4],[-1.67,.348,7,1],[.867,.792,12,0],[1.257,.501,10,2],
  [3.232,.655,11,3],[4.557,.928,15,1],[5.119,.624,9,2],[6.608,.788,9,4]
 ])rosette(V(x,.126,foot(x)+.069),size,n,herb[color],'bank')
 for(const sign of [-1,1])for(const [z,size,index] of [[-.95,.68,1],[-2.571,.971,2],[-3.981,.512,3]]){
  rosette(V(sign*7.131,.127,z+.172*sign),size,10,herb[index],'side')
 }
 // Drift leaves and narrow rosettes collect in small eddies, leaving
 // the open sand lane free for the moving shadows of the arapaimas.
 for(const [x,z,d] of [
  [-6.34,-1.27,.232],[-5.633,-1.151,.17],[-5.48,-1.589,.208],[-4.032,-2.029,.21],
  [-3.856,-2.182,.15],[-2.338,-4.416,.234],[-2.462,-4.71,.154],[1.39,-4.227,.211],
  [3.068,-3.27,.203],[3.376,-3.25,.232],[4.833,-2.748,.184],[5.587,-1.082,.209],[5.741,-.974,.174]
 ]){
  rosette(V(x,bed(x,z)-.029,z),d,11,herb[Math.floor(roll(0,5))],'shoal')
  for(let i=0;i<5;i++){
   const px=x+roll(-.39,.436),pz=z+roll(-.27,.261)
   const a=roll(-1.47,1.328),len=roll(.09,.288),tip=roll(.004,.035)
   leaves.blade(3,(s,t)=>{
    const offset=.238*s*len*sin(PI*t)
    const X=px+len*t*cos(a)-offset*sin(a),Z=pz+len*t*sin(a)+offset*cos(a)
    return V(X,bed(X,Z)+.003+tip*t*t+.24*abs(offset),Z)
   },litter[i%4],8)
   shade(px+len*.49*cos(a),pz+len*.49*sin(a),len*.873,len*.611,.73)
  }
 }
 for(const [i,socket] of sockets.entries()){
  rosette(socket,[.885,.637,.619,.857,.82][i],12,herb[(i+2)%5],'epiphyte')
 }
 // Ribbon grass spreads by runners along the shallows. Blades on the
 // same runner trail together, then curl at slightly different heights.
 for(const [x,z,reach,count,sign,tone] of [
  [-6.11,-5.714,.774,17,1,2],[-5.798,-5.637,.432,8,1,1],
  [-4.303,-5.668,.87,14,-1,3],[-3.498,-5.761,1.253,16,-1,0],
  [-2.214,-5.71,.411,8,1,2],[.982,-5.814,.77,13,1,3],
  [2.824,-5.7,.567,9,1,0],[4.815,-5.699,1.18,18,-1,2],
  [5.431,-5.768,.84,13,-1,0],[6.227,-5.701,1.14,11,1,3],
  [-5.129,-1.425,.177,13,1,4],[-4.254,-1.756,.192,12,1,0],
  [3.491,-3.622,.185,16,-1,4],[5.371,-2.857,.224,12,-1,0]
 ]){
  const low=z>-5.5
  shade(x,z,.631,.219,.719)
  for(let j=0;j<count;j++){
   const px=x+roll(-.269,.292),pz=z+roll(-.069,.073),py=bed(px,pz)-.023
   const h=reach*roll(.484,1.124),lean=roll(.123,.54)*sign,wave=roll(0,tau)
   const color=tint(herb[tone],roll(.719,1.236))
   leaves.blade(low?3:4,(side,u)=>{
    const span=sin(PI*u)**.53*h*(low?.056:.038)*side
    const curl=sin(wave+u*6.28)
    const bend=lean*u*u+.096*curl*u
    const X=px+h*bend+span*cos(2.73*u+wave)
    const Y=py+h*u*(1.08-.8*abs(lean)*u*u)+.136*abs(span)
    const Z=pz+.058*h*u*curl+span*sin(2.73*u+wave)
    return V(X,low?turn(Y,.359,.047):Y,low?Z:turn(Z,-5.521,.062))
   },color,5)
  }
 }
}
