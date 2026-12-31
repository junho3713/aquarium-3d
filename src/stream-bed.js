import * as T from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {marineGLSL} from './coastal-surface.js'
import {falls as outlets} from './stream-water.js'
import {cropStream} from './stream-crop.js'
import {streamGravel} from './stream-gravel.js'

const {PI,cos,sin,min,max,floor,abs}=Math
const width=16.5,depth=8.55,bed=.41
const falls=outlets.map(([x,y,d,,w])=>[x,y,d,.5*w])
export const basking=[[-2.10,-1.23,-.67,1],[2.56,-1.23,PI+.56,.815]]
function ramp(a,b,x){
 const s=min(1,max(0,(x-a)/(b-a)))
 return s*s*(3-2*s)
}

function texture(pixels,w,h,format){
 const map=new T.DataTexture(pixels,w,h,format)
 map.generateMipmaps=true
 map.magFilter=T.LinearFilter
 map.minFilter=T.LinearMipmapLinearFilter
 map.needsUpdate=true
 return map
}

// A seamless bed of tiny stones below the scale of the modelled cobbles.
// Store convex height as alpha so individual grains take the same light as
// the larger stones, but keep both salamanders on perfectly level ground.
function shingle(rand){
 const size=512,mask=size-1,bytes=new Uint8Array(size*size*4)
 for(let i=0;i<bytes.length;i+=4){
  const c=58+51*rand()
  bytes[i]=c*1.04;bytes[i+1]=c;bytes[i+2]=c*.924;bytes[i+3]=c*.13
 }
 for(let n=0;n<4750;n++){
  const x=size*rand(),y=size*rand(),angle=PI*rand(),c=cos(angle),s=sin(angle)
  const r=1.69+8.06*rand()**2,b=r*(.491+.474*rand())
  const hue=rand(),light=81+112*rand()
  const red=light*(.91+.29*hue),blue=light*(1.12-.43*hue)
  const skew=rand()*.52-.26,facet=rand()*.43-.17
  const left=-.48*c+.21*s,front=.48*s+.21*c
  const height=r*(16+6*rand())
  for(let j=floor(y-r-2);j<=y+r+2;j++)for(let i=floor(x-r-2);i<=x+r+2;i++){
   const u=((i-x)*c+(j-y)*s)/r,v=((j-y)*c-(i-x)*s)/b
   if(abs(u)>=1)continue
   const q=1-u*u-v*v*(1+skew*u-facet*u*u)
   if(q<=0)continue
   const id=4*((i&mask)+size*(j&mask))
   const dome=Math.sqrt(q),z=17+height*dome
   // Retain the upper envelope. A tiny grain deposited last cannot
   // stamp a flat disc through the crown of a larger pebble.
   if(z<bytes[id+3])continue
   const tone=.57+.435*max(0,.86*dome+left*u+front*v)+.053*dome
   bytes[id]=min(255,red*tone);bytes[id+1]=min(255,light*tone);bytes[id+2]=min(255,blue*tone)
   bytes[id+3]=z
  }
 }
 // Bake a short cast shadow to the right of each protruding stone.
 // Wrap both taps across the tile and keep the height channel intact
 // for the moving caustic light. No neighbour reads in the shader.
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const id=4*(y*size+x),h=bytes[id+3]
  const near=bytes[4*(((y+1)&mask)*size+((x-2)&mask))+3]
  const far=bytes[4*(((y+2)&mask)*size+((x-4)&mask))+3]
  const shade=1-.31*ramp(9,126,max(near-21,far-53)-h)
  bytes[id]*=shade;bytes[id+1]*=shade;bytes[id+2]*=shade
 }
 const map=texture(bytes,size,size,T.RGBAFormat)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.anisotropy=2
 return map
}

// Bake contact occlusion at the two resting poses. The live gallery
// separates this layer from the gravel so each shadow can travel.
function contacts(){
 const w=1024,h=512,data=new Uint8Array(w*h).fill(255)
 function shadow(x,d,rx,rz,strength){
  const a=(.5+x/width)*w-.5,b=d*h/depth-.5
  const u=max(1.35,rx*w/width),v=max(1.35,rz*h/depth)
  for(let j=max(0,floor(b-v));j<=min(h-1,b+v);j++){
   const row=1-((j-b)/v)**2
   for(let i=max(0,floor(a-u));i<=min(w-1,a+u);i++){
    const q=row-((i-a)/u)**2
    if(q>0)data[j*w+i]*=1-strength*q*q
   }
  }
 }
 for(const [x,z,yaw,scale] of basking){
  const c=cos(yaw),s=sin(yaw)
  // Sample the animal in its own frame. A softer faint end to the
  // shadow allows the paddle tip to flex slightly from side to side.
  const im=(.5+x/width)*w-.5,jm=-z*h/depth-.5
  const rx=scale*w/width,rz=scale*h/depth
  for(let j=floor(jm-rz);j<=jm+rz;j++)for(let i=floor(im-rx);i<=im+rx;i++){
   const dx=(i-im)/rx,dz=(jm-j)/rz
   const u=c*dx-s*dz,v=s*dx+c*dz
   if(u< -1.066||u>.731||abs(v)>.337)continue
   const tail=ramp(-.31,-.902,u),head=ramp(.239,.38,u)
   const girth=.016+.093*ramp(-.81,-.09,u)-.023*ramp(.05,.21,u)+.024*head
   const bend=.012*ramp(-.184,-.514,u)-.061*ramp(-.542,-.839,u)
   const reach=max(0,u-.399,-.854-u)
   const lateral=Math.hypot(v-bend,reach)
   const contact=1-ramp(.37*girth,girth+.071,lateral)
   // Pool light falls from the upper left. Offset its diffuse shadow
   // slightly downstream, especially beneath the raised lower jaw.
   const cast=.038+.021*head
   const projected=u-cast*(c+.438*s)
   const across=v-cast*(s-.438*c)-bend
   const radius=Math.hypot(across,max(0,projected-.399,-.854-projected))
   const diffuse=1-ramp(.21*girth,girth+.126,radius)
   const strength=.543*contact+.299*diffuse
   data[j*w+i]*=1-strength*(1-.68*tail-.22*head)
  }
  for(const side of [-1,1])for(const front of [true,false]){
   const palm=front?.229+.011*side:-.309+.014*side
   for(const [u,v,r,alpha] of [[front?.173:-.245,.128,.084,.46],[palm,.163,.082,.22]]){
    shadow(x+scale*(u*c+v*side*s),-z+scale*(u*s-v*side*c),r*scale,r*scale,alpha)
   }
  }
 }
 return {shadow,map:texture(data,w,h,T.RedFormat)}
}

function bankHeight(x,d){
 const wave=.273*cos(2.26*x+.83*d)+.149*sin(4.4*x-1.72*d)+.19*cos(1.12*x)
 let h=bed+(2.45+wave)*ramp(4.75,7.91,d)
 // Scour below the wider drop, a low bar in the centre and a gravel
 // fan downstream. The foreground walking beds stay at their old level.
 if(d<4.75){
  const pool=((x+4.33)/1.88)**2+((d-4.04)/1.53)**2
  const bar=((x-.67*d+2.34)/2.14)**2+((d-3.41)/.91)**2
  return h+(.149*Math.exp(-bar)-.237*Math.exp(-pool))*ramp(2.31,2.94,d)*ramp(4.75,4.36,d)
 }
 h+=1.01*ramp(5.25,7.03,d)*ramp(-1.6,-4.28,x)
 for(const [cx,y,lip] of falls){
  const width=.98+.48*ramp(lip,5,d)
  const channel=1-ramp(.26,width,abs(x-cx))
  const floor=bed+(y-bed+.08)*ramp(5.04,lip+1.09,d)
  h+=(floor-h)*channel
 }
 return h
}

function terrain(k){
 const cut=[0,2.31,2.68,3.05,3.42,3.73,4.04,4.36,4.61,4.75,5.02,5.22,5.42,5.62,5.82,6.02,6.22,6.42,6.62,6.82,7.02,7.22,7.42,7.62,7.82,8.05,8.28,depth]
 const g=k.grid(92,cut.length-1,(u,v)=>{
  const x=width*(u-.5),d=cut[Math.round(v*(cut.length-1))]
  return k.V(x,bankHeight(x,d),-d)
 })
 g.computeVertexNormals()
 k.add(g,[.31,.287,.246],0)
 k.add(k.grid(1,1,(u,v)=>k.V(width*(u-.5),bed*v,.003*(v-1))),[.31,.287,.246],1,(_x,y)=>.42+.58*y/bed)

 // A projecting bedrock lip runs back into the stream channel. Keep its
 // central crest level with the first strand of each curtain of water.
 for(const [cx,y,d,w] of falls){
  const rows=[[.21,1.314],[.125,.739],[.156,.457],[.083,.236],[.015,.091],
   [-.008,.028],[0,.012],[.118,.006],[.256,-.012],[.53,-.027],[.912,-.074],[1.286,-.053]]
  const shelf=k.grid(22,rows.length-1,(u,v)=>{
   const [back,drop]=rows[Math.round(v*(rows.length-1))]
   const dx=(u-.5)*1.61,edge=ramp(w,w+.427,abs(dx))
   const a=cos(13*dx+7*back+cx),b=sin(20*dx-2*drop)
   // Outlets are eroded into ledges and narrow vertical flutes. Leave
   // the crest alone so each spout still starts flush against the lip.
   const face=ramp(.05,.67,drop)
   const slot=ramp(-.79,.96,b+.47*a)
   const erosion=face*(.183*slot+.077*a+.051*cos(12*drop+dx*4))
   return k.V(cx+dx+.051*face*a,y-drop+edge*(.116+.054*a)+min(.075,.003+drop*.099+.019*back)*b,
    -d-back-.018*edge*a-erosion)
  })
  shelf.computeVertexNormals()
  k.add(shelf,[.234,.238,.225],2,(_x,h,z)=>(.43+.57*ramp(y-1.2,y,h))*(1-.49*ramp(.13,.397,-z-d)))
 }
}

// Avoid even partially covering the resting areas or a fall. The extra
// margin includes the skew and polished lobes of the individual stones.
function protectedArea(x,d,w,b){
 if(d<2.3+b&&d>.298-b&&(x> -3.81-w&&x<-.79+w||x>1-w&&x<3.71+w))return true
 for(const [cx,,,r] of falls)if(d+b>4.45&&abs(x-cx)<r+.29+w)return true
 return false
}

function rocks(k,rand,shadow){
 const forms=[0,1,2,3,4].map(level=>{
  const ico=new T.IcosahedronGeometry(1,level)
  ico.deleteAttribute('uv')
  ico.deleteAttribute('normal')
  return mergeVertices(ico)
 })
 const xyz=[],dye=[],occlusion=[],indices=[],outcrops=[]
 function stone(x,d,w,h,b,y,level){
  const template=forms[level],p=template.attributes.position,base=dye.length
  const seed=rand()*PI*2,c=cos(seed),s=sin(seed)
  const tone=.191+.197*rand()+(level<2?.292*rand():0),mineral=rand()-.45
  const color=[tone*(1+.276*mineral),tone,tone*(1-.417*mineral)]
  const flat=level<2?.914:.657+.23*rand()
  const rounded=t=>Math.sign(t)*abs(t)**flat
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getY(i),z=p.getZ(i)
   const a=rounded(c*u+s*z),q=rounded(c*z-s*u),j=rounded(v)
   const ridge=sin(3.36*u+2.79*v+seed)*cos(3.63*z-1.61*v)
   const dent=sin(5.74*z-4.21*u+seed)*cos(7.16*v+1.24*u-seed)
   const r=.925+.084*ridge+.043*dent
   const dx=r*a+.126*j*s,dz=r*q+.109*j*c
   const rise=j*r+.149*(c*dx-.76*s*dz)+.017*dent
   xyz.push(x+w*dx,y+rise*(rise<0?min(h,.82*y):h),-d+b*dz)
   dye.push(color)
   occlusion.push(.511+.467*ramp(-.39,.72,rise)+.071*ridge)
  }
  for(const i of template.index.array)indices.push(base+i)
  if(level>=2)outcrops.push({x,d,w,h,b,y,base,end:dye.length})
  if(y<1.82){
   shadow(x,d,1.52*w,1.53*b,.841)
   shadow(x+.37*h,d+.17*h,1.93*w,1.72*b,.49)
  }
 }
 // The upper stones overlap the bank and frame the two points of issue.
 // Arguments are centre x, positive depth, radii x/y/z, centre height.
 const crown=[
  [-7.26,7.58,.846,1.42,.808,2.528],[-6.42,6.86,1.088,.958,.881,2.29],
  [-5.46,7.34,.712,1.017,.946,2.71],[-3.32,7.18,.641,.924,.953,2.724],
  [-2.56,6.81,.782,.892,.743,2.16],[-.92,7.63,1.338,1.136,.763,2.68],
  [.443,7.06,1.176,.864,.936,2.263],[1.65,7.28,1.03,1.174,1.01,2.529],
  [2.574,6.89,.38,.98,.804,2.313],[4.41,7.07,.756,.936,.881,2.31],
  [5.463,7.65,1.166,.733,.754,2.527],[6.65,7.46,1.241,1.339,.861,2.65],
  [7.48,6.75,.637,.843,.908,2.134]
 ]
 const slope=[
  [-7.34,5.89,.784,1.194,.949,1.548],[-6.21,5.698,1.252,.86,.923,1.399],
  [-5.37,6.244,.573,.926,.753,1.964],[-3.335,6.13,.633,1.127,.839,1.966],
  [-2.454,5.802,1.04,.847,.84,1.38],[-1.486,6.352,1.136,.748,.878,1.833],
  [-.42,5.659,1.011,.882,.973,1.161],[.483,6.274,.694,.801,.918,1.57],
  [1.83,5.93,1.015,.984,.898,1.53],[2.53,6.065,.419,.889,.671,1.978],
  [4.192,5.903,.537,.901,.815,1.665],[5.288,6.227,1.116,.972,.789,1.825],
  [6.307,5.718,1.25,.684,.881,1.265],[7.492,5.648,.622,.91,.921,1.233]
 ]
 for(const args of crown){
  if(args[0]<-3)args[3]+=.76
  stone(...args,4)
 }
 for(const args of slope)stone(...args,4)
 // Partially submerged river stones at the foot of the escarpment.
 for(let i=0;i<32;i++){
  const x=-7.77+.498*i+.156*rand(),d=4.984+.461*rand()
  const w=.34+.39*rand(),b=.383+.147*rand()
  if(protectedArea(x,d,w,b))continue
  stone(x,d,w,.267+.485*rand(),b,bankHeight(x,d)+.077,2)
 }
 for(const side of [-1,1]){
  for(let i=0;i<7;i++){
   const d=.694+.656*i
   const h=(d>1.78&&d<4.678?.216:.491)+.126*rand()
   stone(side*(7.435+.126*rand()),d,.541,h,.543,bed+.07,3)
  }
 }
 // Broad framing stones close to the viewing pane, lower through the
 // middle so the near-side salamanders remain visible from either end.
 for(const [x,d,w,h,b] of [
  [-6.234,.771,.96,.761,.584],[-5.796,1.532,.686,.357,.551],
  [-4.792,1.061,.633,.489,.661],[-4.212,.502,.337,.237,.353],
  [-.279,1.598,.435,.241,.406],[.456,1.341,.423,.343,.411],
  [.754,.811,.201,.121,.237],[4.073,1.133,.305,.312,.346],
  [4.878,1.543,.726,.483,.563],[5.708,.566,.69,.281,.421],
  [6.337,1.173,.666,.697,.766]
 ])stone(x,d,w,h,b,bed+.034,3)
 for(let i=0;i<119;i++){
  const x=15.531*(rand()-.5),d=.386+4.373*rand()
  const w=.111+.193*rand(),b=w*(.673+.214*rand())
  if(protectedArea(x,d,w*1.22,b*1.22))continue
  stone(x,d,w,(.317+.492*rand())*w,b,Math.min(.54,bankHeight(x,d))+.018,1)
 }
 for(let i=0;i<637;i++){
  const x=16.12*(rand()-.5),d=.148+4.526*rand()
  const w=.024+.09*rand()**2,b=w*(.531+.428*rand())
  if(protectedArea(x,d,w*1.22,b*1.22))continue
  stone(x,d,w,(.261+.402*rand())*w,b,bankHeight(x,d),0)
 }
 // Broken ledges frame the falls. Keep these out of the random
 // sequence shared by the gravel, the scree and the two resting beds.
 let fractureSeed=4092
 rand=()=>((fractureSeed=(Math.imul(fractureSeed,1664525)+1013904223)>>>0)/4294967296)
 for(const [cx,y,d,r] of falls){
  for(const side of [-1,1]){
   const sideX=cx+side*(r+.456)
   stone(sideX,d-.69,.318,.233,.26,1.745,2)
   stone(sideX+side*.327,d-.96,.422,.227,.33,1.58,2)
   stone(sideX-side*.126,d-.91,.131,.169,.205,1.624,1)
   stone(sideX+.115,d-.363,.287,.249,.228,2.062,2)
   if(cx<0)stone(sideX,d-.191,.415,.83,.372,3.073,3)
   stone(cx+side*(r+.241),d+.026,.197,side>0?.131:.179,.297,y+.026,2)
  }
 }
 // Dark, recessed rock behind the curtain, clear of the water sheet.
 stone(-4.35,6.564,.817,.921,.304,2.712,3)
 // A low overhang and two piers shelter the right side of the pool.
 stone(5.75,4.93,1.27,.263,.48,1.03,3)
 stone(4.87,4.914,.344,.372,.51,.617,2)
 stone(6.391,4.937,.458,.476,.552,.634,2)
 // Neighbouring angular shoulders darken the seams between boulders.
 for(const rock of outcrops){
  for(let i=0;i<dye.length;i++){
   if(i>=rock.base&&i<rock.end)continue
   const x=abs(xyz[3*i]-rock.x)/rock.w
   if(x>1.37)continue
   const q=x*x+((xyz[3*i+1]-rock.y)/rock.h)**2+((xyz[3*i+2]+rock.d)/rock.b)**2
   if(q<1.86)occlusion[i]=max(.209,occlusion[i]*(.447+.553*ramp(.838,1.86,q)))
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 k.add(g,(_x,_y,_z,i)=>dye[i],2,(_x,_y,_z,i)=>occlusion[i])
}

const axes='varying vec3 streamAxis,streamKey;'
const lighting=marineGLSL+axes+`
 uniform sampler2D shingleMap,contactMap;
 #ifdef BROOK_WALK
 uniform sampler2D footMap;
 uniform vec4 prints[2];
 #endif
`
const streamSkin=`
 vec2 q=L.xz+L.y*vec2(.52,-.83);
 float cloud=fb(q*1.43);
 float grain=n(q*217.);
 float immersion=1.-smoothstep(1.62,1.683,L.y);
 float wet=1.-smoothstep(1.71,2.34,L.y-.371*cloud);
 float soaked=streamSky.z*(1.-treeSeason.w);
 wet=mix(wet,1.,soaked*.87);
 float ae=U.y;
 float relief=0.,moss=0.;
 float bank=U.x<.5?smoothstep(4.746,5.67,-L.z):step(1.5,U.x);
 if(bank<1.){
  vec2 sand=L.xz;
  if(U.x>.5)sand.y=.41-L.y;
  vec2 fine=sand*1.84+.146*cloud;
  vec3 grit=marineTex(vec2(0.),fine);
  // Both footprints face the same light. Fine gravel fills the low
  // spaces between larger crowns instead of showing through them.
  vec4 grains=texture(shingleMap,1.031*sand+.036*cloud);
  vec4 fines=texture(shingleMap,3.417*sand+vec2(.33,.74)-.02*cloud);
  float bar=n(sand*vec2(1.46,4.91)+.87*cloud);
  float fill=.064+.132*bar+.259*fines.a;
  float exposed=smoothstep(-.069,.053,grains.a-fill);
  vec3 pebbles=mix(fines.rgb*(.84+.16*grains.a),grains.rgb,exposed);
  // Fade tiny mineral facets before they shrink below a pixel.
  float micro=1.-smoothstep(.00039,.00158,max(fwidth(sand.x),fwidth(sand.y)));
  vec2 gritNoise=ns(sand*1227.).rg;
  float chips=micro*(1.-.81*exposed);
  float mica=chips*smoothstep(.813,.977,gritNoise.r)*smoothstep(.45,.89,gritNoise.g);
  float contact=texture(contactMap,L.xz/vec2(16.5,-8.55)+vec2(.5,0.)).r;
  #ifdef BROOK_WALK
 if(L.y<.476&&L.z> -2.56&&abs(L.x)<4.02){
  vec4 pose=L.x<0.?prints[0]:prints[1];
  vec2 pivot=L.x<0.?vec2(-2.10,-1.23):vec2(2.56,-1.23);
  vec2 q=pivot+mat2(pose.z,pose.w,-pose.w,pose.z)*(L.xz-pose.xy);
  contact*=texture(footMap,q/vec2(16.5,-8.55)+vec2(.5,0.)).r;
 }
 #endif
 ae*=.208+.792*contact;
  col=(pebbles*(.62+.418*grit)+.131*grit)*(.773+.288*cloud+.16*grain+.31*chips*(gritNoise.r-.5));
  col+=vec3(.211,.203,.164)*mica;
  relief=.0087*max(grains.a,fill)+.0018*valueOf(grit)+.00091*grain+.00049*chips*(gritNoise.r-.5);
 }else col=B;
 if(U.x>2.5){
  bank=0.;
  float motes=n(L.xz*741.+57.*L.y);
  if(U.x<3.5){
   col=B*(.711+.26*grain+.31*motes);
   relief=.00053*grain+.00029*motes;
  }else if(U.x<4.5){
   float vein=1.-smoothstep(.018,.107,abs(B.y));
   float stain=smoothstep(.25,.7,.7*grain+.3*motes);
   col=mix(vec3(.201,.141,.063),vec3(.443,.318,.139),B.z);
   col*=.71+.27*stain+.31*vein+.21*treeSeason.z;
   relief=.00046*vein+.00025*stain;
  }else{
   col=mix(vec3(.131,.217,.092),vec3(.346,.412,.156),B.z)*(.764+.34*motes);
   col*=1.-.31*treeSeason.w;
  }
 }else if(bank>0.){
  vec3 axis=normalize(streamAxis);
  vec2 fault=L.xy+vec2(-.53,.31)*L.z;
  float stain=fb(3.31*fault+.79*cloud);
  float pores=fb(18.9*fault+.231*stain);
  vec3 stone=surfaceScan(vec2(0.),.918*L+.074*cloud,axis);
  vec3 mineral=surfaceScan(vec2(1.,0.),1.649*L+.046*stain,axis);
  float silica=valueOf(stone);
  float slate=valueOf(mineral);
  float seam=sin(13.31*(.31*L.x+L.y-.413*L.z)+3.79*stain+1.27*pores);
  float quartz=smoothstep(.947,.991,seam)*smoothstep(.471,.696,slate+.537*stain);
  float split=sin(dot(L,vec3(2.16,9.1,-3.49))+1.92*stain+.61*pores);
  float fracture=(1.-smoothstep(.017,.074,abs(split)))*smoothstep(.339,.69,cloud+.32*pores);
  vec3 stoneTone=B*(.341+.685*silica+.56*slate+.154*grain);
  stoneTone+=vec3(.146,.144,.127)*quartz;
  stoneTone*=1.-.211*wet;
  vec3 growth=surfaceScan(vec2(1.),1.871*L+.117*cloud,axis);
  float film=smoothstep(.451,.707,.623*cloud+.516*stain+.139*top-.141);
  float patina=.53*stain+.333*cloud+.243*pores+.274*top+.12*growth.g;
  moss=smoothstep(.621,.906,patina)*smoothstep(1.68,2.16,L.y+.213*pores);
  stoneTone=mix(stoneTone,vec3(.139,.182,.075)*(.351+.983*growth),.462*film);
  vec3 mat=vec3(.037,.097,.018)+growth*vec3(.591,.946,.491);
  mat*=.743+.452*cloud+.211*grain;
  col=mix(col,mix(stoneTone,mat,moss),bank);
  col*=1.-.391*fracture*(1.-moss);
  relief=mix(relief,.016*silica+.0071*slate+.0026*quartz+.008*pores+.017*moss*growth.g,bank);
  relief-=.0051*fracture*bank;
 }
 // Film on wet sandstone softens the finest relief. Keep dry fracture
 // lines, but don't let each grain catch a separate point of sunlight.
 vec3 face=normalize(mix(microNormal(P,norm,relief),norm,bank*(.16+.38*wet)));
 vec3 key=normalize(streamKey);
 float direct=sat(dot(face,key));
 vec2 canopy=L.xz+L.y*vec2(.558,-.244);
 float leafShade=fb(1.83*canopy+.041*vec2(sin(.64*t),cos(.77*t)));
 float spot=smoothstep(.357,.68,leafShade+.171*(cloud-.53));
 float pool=caustic(P,1.6)*immersion;
 float glint=pow(sat(dot(face,normalize(key-rd))),23.);
 float fresnel=pow(1.-sat(-dot(face,rd)),3.);
 vec3 sky=vec3(.186,.241,.298)+vec3(.194,.232,.267)*top;
 vec3 sunflecks=vec3(.987,.943,.793)*direct*(.329+.66*spot+.334*pool);
 float snow=treeSeason.w*bank*smoothstep(1.724,1.97,L.y+.081*grain)
   *smoothstep(.27,.644,top+.21*(cloud-.5)+.174*(grain-.5));
 // The spray keeps snow off the inner face of each wet chute.
 float chute=1.-smoothstep(.35,.74,min(abs(L.x+4.35),abs(L.x-3.36)));
 snow*=1.-chute*smoothstep(5.12,5.61,-L.z);
 col*=1.-moss*vec3(.03,.22,.03)*treeSeason.z;
 col+=vec3(.073,.128,.015)*moss*treeSeason.x;
 col=mix(col,vec3(.728,.842,.948)*(.896+.149*grain+.094*cloud),snow);
 float cloudCover=streamSky.x;
 float breakLight=streamSky.y*(1.-mood.y);
 sky=mix(sky,sky*vec3(1.29,1.17,1.18),treeSeason.w);
 sunflecks*=1.-.809*cloudCover;
 sunflecks+=vec3(1.,.811,.48)*direct*breakLight*(.111+.85*spot);
 col*=ae*(sky+sunflecks);
 // Diffuse shadow of the crest keeps the wall behind the falling sheet
 // from turning into a flat bright rectangle in the close portrait.
 vec2 hollow=vec2(min(abs(L.x+4.35),abs(L.x-3.36)),L.y-2.41);
 float shade=exp(-dot(hollow*hollow,vec2(3.1,.71)))*smoothstep(5.24,6.34,-L.z);
 col=mix(col,vec3(.054,.074,.071)*(.62+.76*grain),.87*shade);
 col+=vec3(.912,.829,.621)*glint*wet*soaked*(.041+.224*breakLight)*bank*ae*(1.-.84*moss);
 col+=vec3(.611,.802,.906)*ae*bank*wet*(1.-.91*moss)*(.098*fresnel+.221*glint*(.43+.57*spot));
 float deep=smoothstep(.16,7.47,-L.z);
 vec3 river=col*vec3(.827,1.042,1.067)*(.91+.24*pool)+vec3(.012,.044,.048);
 float shelfLight=1.-smoothstep(.66,4.93,abs(L.x+1.17));
 river*=mix(vec3(.82,.94,1.04),vec3(1.19,1.12,1.04),shelfLight);
 river=mix(river,vec3(.023,.277,.269),.54*deep);
 col=mix(col,river,immersion);
`

export function streamBed({k,material,brook}){
 // Changing the density of the gravel must not reseed plants or fish.
 let seed=3189
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const contact=contacts()
 const opts={},walking={}
 if(brook){
  const pixels=contact.map.image.data
  opts.defines={BROOK_WALK:1}
  walking.footMap={value:texture(pixels.slice(),1024,512,T.RedFormat)}
  pixels.fill(255)
  walking.prints={value:basking.map(([x,z])=>new T.Vector4(x,z,1,0))}
 }
 terrain(k)
 rocks(k,rand,contact.shadow)
 streamGravel(k,bed,basking,contact.shadow)
 const uniforms={shingleMap:{value:shingle(rand)},contactMap:{value:contact.map},...walking}
 const vertex='streamAxis=normal;streamKey=mat3(modelMatrix)*vec3(-.48,.86,.21);'
 const ground=k.flush(null,false,material(streamSkin,vertex,opts,uniforms,lighting,axes))
 cropStream(ground,{sort:true})
 return ground
}
