import {contours} from './reef-contours.js'
import {schoolMesh,refine} from './school-mesh.js'
import {schoolFace,schoolFaceMotion} from './school-face.js'

const {PI,sin,cos,max,min}=Math
// Radius and offset above the cheek, relative to the study eye radius.
// The damsel's iris sits almost flush, without a raised outer rim.
const damselCornea=[[0,.134],[.32,.121],[.57,.089],[.74,.056],[.89,.024],[1.04,-.045]]
// Model space is in body lengths with +X forward. The same reference
// landmarks drive both levels of detail and the undeformed pigment map.
export function reefSwimmer(id,detail=false){
 const c=contours[id],mesh=schoolMesh()
 const [left,right,line]=c.bounds,length=right-left,mid=(right+left)/2
 const X=x=>(mid-x)/length,Y=y=>(line-y)/length
 const n=detail?3:1,m=detail?6:2
 const sections=c.body.map(([x,u,l,w])=>[X(x),Y(u),Y(l),w/length])
 const end=sections.at(-1)
 const skin=mesh.trunk(refine(sections,n),[X(c.nose[0]),Y(c.nose[1]),0],
  [end[0]-.012,(end[1]+end[2])*.5,0],detail?32:10)
 const bang=id==='banggai',fox=id==='foxface',blue=id==='neon-damsel'
 const [ex,ey,r]=c.eye,[gx,gy,h,k]=c.gill
 if(detail)schoolFace(mesh,skin,{
  eyeProfile:blue?damselCornea:undefined,
  eye:[X(ex),Y(ey),r/length],plate:[X(gx),Y(gy),h/length,k*length],
  lips:[X(c.nose[0]+2),Y(c.nose[1]),bang?.054:.046,blue||bang?.031:-.014,.012]
 })

 // Each web starts inside the trunk. A few millimetres of camber give
 // the two faces different reflections as they bend in the current.
 function rays(tag,rows){
  if(!rows)return
  const web=refine(rows,n).map(([x,y,to,edge],i)=>{
   const u=i/(n*(rows.length-1))
   const tooth=detail&&tag===1&&fox&&u<.71?12*Math.sin(PI*12*u)**2:0
   return [X(x),Y(y),0,X(to),Y(edge+tooth),.004*sin(u*PI)]
  })
  mesh.fin(tag,web,1,1,m,.006)
 }
 rays(1,c.dorsal);rays(2,c.anal);rays(6,c.crest)
 // Vary ribbon thickness through the curve, rather than terminating
 // the membrane at an alpha cut. Both caudal lobes move with the tail.
 function ribbon(tag,rows,notch=0){
  const curve=refine(rows,n)
  const layers=notch?(detail?12:4):detail?m:1
  mesh.patch(curve.length-1,layers,(u,v,i)=>{
   const [col,high,low]=curve[i]
   const arc=4*v*(1-v)
   const soft=blue||fox
   const notchDepth=soft?arc**1.35:arc
   const x=col-notch*notchDepth*u**1.65
   const y=high+max(.68,low-high)*v
   const z=.005*arc*sin(u*PI)
   const reach=tag===3?min(1,max(0,(x-c.tail[0][0])/(right-c.tail[0][0]))):u
   return [X(x),Y(y),z,tag+.8*v,reach]
  })
 }
 ribbon(3,c.tail,fox?25:blue?36:id==='unicornfish'?18:0)
 if(c.streamers)for(const row of c.streamers)ribbon(3,row)
 if(c.streamer)ribbon(1,c.streamer)

 const [a,b,tx,ty,size]=c.paddle
 for(const side of [-1,1]){
  // The filaments radiate out from a short shoulder joint, not the
  // midline. The backs of the first rays are embedded in the cheek.
  const fan=[[0,.65,-.45],[.12,.89,-.42],[.34,1,-.28],[.61,.97,.06],[.84,.81,.4],[1,.48,.58]]
  const rows=fan.map(([u,span,dy])=>{
   const x=X(a+9*u),y=Y(b+(u-.5)*size*.32)
   return [x,y,skin(x,y)-.009,X(a+(tx-a)*span),Y(b+(ty-b)*span+dy*size),.085+.074*span]
  })
  mesh.fin(4,rows,side,n,m,.008)
  const [px,py,bx,by,width]=c.pelvic
  const vane=bang?[[0,0,.21,.59],[.12,.21,.38,.83],[.28,.51,.67,.96],[.45,.69,.86,1],
   [.67,.83,.94,.79],[.88,.96,.93,.47],[1,1,.9,.22]]:[[0,0,.24,.46],[.34,.29,.61,.79],[.61,.62,1,1],[1,1,.84,.53]]
  const vent=vane.map(([u,v,lift,span])=>[X(px+width*u*.73),Y(py-7*v),.014,
    X(px+(bx-px)*lift),Y(py+(by-py)*span),.038+.024*sin(PI*u)])
  mesh.fin(5,vent,side,n,detail?4:1,.005)
 }
 if(id==='unicornfish'){
  // A rostrum with an elliptical base that blends into the brow.
  mesh.patch(detail?18:4,detail?16:6,(u,v)=>{
   const angle=2*PI*v
   const r=23*(1-u)**2+3*sin(PI*u)+.93
   return [X(693-118*u-r*.44*cos(angle)),Y(546-8*u+r*cos(angle)),r*.91*sin(angle)/length,9+.72*u,v]
  })
  for(const side of [-1,1])for(const x0 of [1060,1080]){
   mesh.disc(detail?4:2,detail?18:7,(i,u)=>{
    const t=i/(detail?4:2),a=u*2*PI
    const x=X(x0+11*t*cos(a)),y=Y(594+6*t*sin(a))
    return [x,y,side*(skin(x,y)+.013*(1-t*t)-.002),10+.76*u,t]
   })
  }
 }
 return mesh.finish()
}

function action(id){
 const fan=id==='sailfin-tang',hover=id==='banggai'
 return schoolFaceMotion+`
 if(fin==1.||fin==2.||fin==6.){
  float edge=U.y;
  float lag=t*${hover?'3.85':'2.79'}+B.x+L.x*6.2-edge*1.6;
  float flap=sin(lag);
  p.z+=edge*edge*flap*${fan?'.019':hover?'.028':'.008'};
  norm.y+=edge*.08*flap*norm.z;
  ${fan?`
  float fold=(.091+.083*sin(t*1.32+B.x)+.036*stroke.y)*edge;
  p.y-=L.y*fold;
  p.x-=.074*fold;
  `:''}
 }
 ${hover?`if(fin==5.)p.z+=sign(p.z)*.023*U.y*sin(t*2.76+B.x+3.5*L.y);`:''}
 ${id==='unicornfish'?`if(fin==3.)p.z+=.037*smoothstep(.12,.21,abs(L.y))*sin(t*4.4+B.x+L.x*13.);`:''}
 `
}

// Blend the study's painted eye into the stripe on the cheek. Share the
// same iris footprint with the low detail body, which has no cornea mesh.
const damselEye=`
 if((fin==0.||fin==7.)&&dot(lens,lens)<3.25){
  vec2 q=vec2(lens.x-.23*lens.y,lens.y+.23*lens.x);
  float radius=length(q);
  float mask=(1.-smoothstep(.97,1.78,radius))*smoothstep(.012,.032,abs(L.z));
  float blur=min(.31,pixel*.024);
  float band=1.-smoothstep(.07,.36,abs(q.y));
  vec3 blue=mix(vec3(.043,.412,.911),vec3(.034,.192,.486),band);
  blue+=vec3(.019,.147,.166)*(1.-smoothstep(.02,.23,abs(abs(q.y)-.69)));
  blue+=grain.x*detail*vec3(.03,.098,.124);
  vec3 iris=mix(vec3(.038,.373,.615),vec3(.042,.588,.887),sat(.42-q.y));
  iris*=1.-.37*band;
  float pupil=length(q*vec2(1.,1.38));
  vec3 eye=mix(vec3(.009,.036,.074),iris,smoothstep(.508-blur,.614+blur,pupil));
  eye+=vec3(.019,.05,.088)*sat(-q.y*1.7);
  eye+=vec3(.27,.35,.442)*detail*(1.-smoothstep(.01,.129,length(q-vec2(-.148+.21*norm.x,-.158))));
  // The lower crescent is visible in profile, without a dark circular bezel.
  float rim=length(q*vec2(1.,1.106));
  eye*=1.-.48*detail*smoothstep(-.21,.55,q.y)*(1.-smoothstep(.028,.116,abs(rim-.767)));
  eye=mix(eye,blue,smoothstep(.78-blur,.986+blur,rim));
  skin=mix(skin,eye,mask);
  wet=-.153*mask;
 }
`

// Sample in rest coordinates before any change of heading or flex.
// Restrict coarse mip levels to this fish even when seen nearly head-on.
function pigment(id){
 const c=contours[id]
 const [start,end,axis]=c.bounds,length=end-start
 const [ex,ey,r]=c.eye,[ax,ay,tx,ty,span]=c.paddle
 const [gx,gy,h,k]=c.gill
 const sea=id==='unicornfish',bang=id==='banggai',blue=id==='neon-damsel'
 const gl=x=>x.toFixed(6)
 const point=(x,y)=>'vec2('+gl(x)+','+gl(y)+')'
 return `
 vec2 px=${point((start+end)/2,axis)}-L.xy*${gl(length)};
 vec2 uv=px/1254.;
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 float pixel=1254.*max(length(dx),length(dy));
 float detail=1.-smoothstep(2.2,9.5,pixel);
 float limit=min(1.,12./max(.001,pixel));
 dx*=limit;
 dy*=limit;
 vec3 skin=textureGrad(reefStudy,uv,dx,dy).rgb;
 vec2 lens=(px-${point(ex,ey)})/${gl(r)};
 float individual=fract(B.x*.736);
 vec2 grain=ns(L.xy*vec2(161.,181.)+B.x).rg-.5;
 float sideSheen=1.-abs(dot(rd,norm));
 float wet=0.;
 float center=1.-smoothstep(.006,.032,abs(L.z));
 vec3 tissue=${{
  'yellow-tang':'vec3(.954,.743,.094)',foxface:'vec3(.716,.705,.649)',
  'sailfin-tang':'vec3(.719,.615,.489)',unicornfish:'vec3(.589,.597,.569)',
  banggai:'vec3(.46,.462,.479)','neon-damsel':'vec3(.377,.551,.714)'
 }[id]};
 if(fin==0.){
  // The scale pattern wraps around both sides of the head. Restore
  // the bridge and chin that are out of view in a lateral study.
  float bridge=center*(1.-smoothstep(${gl(ex+2)},${gl(gx+5)},px.x));
  vec3 brow=${{
  'yellow-tang':'mix(tissue,vec3(.99,.896,.044),smoothstep(-.138,.012,L.y))',
  foxface:'mix(tissue,vec3(.065,.069,.078),smoothstep(-.06,-.029,L.y))',
  'sailfin-tang':'mix(tissue,skin,.52)',
  unicornfish:'mix(vec3(.648,.67,.643),vec3(.274,.388,.433),smoothstep(-.07,.052,L.y))',
  banggai:'mix(tissue,skin,.71)',
  'neon-damsel':'mix(tissue,vec3(.047,.382,.873),smoothstep(-.05,.011,L.y))'
 }[id]};
  skin=mix(skin,brow*(1.+.079*grain.r*detail),bridge);
  // Replace the folded fin on the flank with adjacent scales. Only
  // the paired, articulated fins carry the radiating ray pattern.
  vec2 q=px-${point(ax,ay)};
  float along=q.x/${gl(tx-ax)};
  float across=(q.y-along*${gl(ty-ay)})/${gl(span)};
  float mask=smoothstep(-.095,.14,along)*(1.-smoothstep(.89,1.16,along));
  mask*=1.-smoothstep(.29,.59,abs(across)/(.62+.38*sat(along*2.)));
  vec2 under=uv-vec2(0.,${gl((bang?44:blue?77:sea?56:74)/1254)});
  ${blue?`
  // Leave the pale ventral scales under the clear pectoral vane.
  vec3 flakeColor=textureGrad(reefStudy,uv+vec2(.095,-.01),dx,dy).rgb;
  skin=mix(skin,flakeColor,.65*mask*(1.-smoothstep(.01,.088,-L.y)));
  `:id==='sailfin-tang'?`
  // Extend each fine stripe through the pectoral socket.
  vec3 stripe=textureGrad(reefStudy,under+vec2(.012,0.),dx,dy).rgb;
  skin=mix(skin,stripe,mask*.36);
  `:`
  skin=mix(skin,textureGrad(reefStudy,under,dx,dy).rgb,mask*.90);
  `}

  float gy=(px.y-${gl(gy)});
  float bevel=px.x-${gl(gx)}+${gl(k)}*gy*gy;
  float cover=1.-smoothstep(.61,1.,abs(gy)/${gl(h)});
  skin*=1.-.19*(1.-smoothstep(.25,3.6,abs(bevel)))*cover;
  skin+=vec3(.043,.06,.069)*cover*(1.-smoothstep(.35,4.,abs(bevel+3.)));
  // Subtle crescent-shaped scale relief rotates with the flank.
  vec2 arc=vec2(L.x+.44*L.y*L.y,L.y+.23*L.x*L.x+.039*L.x)*${blue?'vec2(34.,28.)':'vec2(83.,93.)'};
  arc.x+=.5*mod(floor(arc.y),2.);
  vec2 cell=fract(arc)-.5;
  float ridge=exp(-130.*pow(abs(cell.x+.18-.94*cell.y*cell.y),2.));
  float flake=ns(floor(arc)*2.13+B.x).g;
  float flank=detail*(1.-smoothstep(.08,.24,L.x));
  skin*=1.+flank*(.075*(flake-.5)-.056*ridge);
  skin+=vec3(.084,.114,.151)*flank*(.33+sideSheen)*ridge*flake;
  ${blue?`
  float azure=(1.-smoothstep(.032,.132,-L.y))*(1.-smoothstep(.19,.34,-L.x));
  float cheek=smoothstep(700.,774.,px.x);
  skin=mix(skin,vec3(.031,.565,1.02),azure*(.13+.43*cheek));
  skin+=vec3(.022,.027,.16)*cheek*azure*grain.x*detail;
  skin.b+=.055*detail;
  skin=mix(skin,vec3(.899,.798,.354),.38*smoothstep(.074,.166,-L.y)*cheek);
  `:''}
  ${bang?`
  // The reflections of the smaller pearls vary between individuals.
  float bead=1.-smoothstep(.10,.21,length(cell));
  skin+=vec3(.18,.21,.22)*flank*bead*smoothstep(.81,.96,flake)*smoothstep(.17,.42,skin.r);
  `:''}
 }
 if(fin==1.||fin==2.||fin==3.||fin==6.){
  float web=U.y;
  float ray=(U.x-fin)*1.25*(fin==3.?21.:23.)+.064*sin(4.*web);
  float thread=detail*(1.-smoothstep(.025,.13+min(.16,fwidth(ray)),abs(fract(ray+.5)-.5)));
  wet+=thread*.09;
  ${blue?`
   if(fin==3.||fin==2.)skin=mix(skin,vec3(.923,.762,.269),.36*web);
   if(fin==1.)skin=mix(skin,vec3(.056,.359,.802),.33);
  `:''}
  skin+=vec3(.02,.032,.038)*thread;
  ${bang?`
   if(fin!=6.){
    float veil=smoothstep(.14,.214,skin.r)*(1.-smoothstep(.36,.57,skin.r));
    alpha=1.-.61*veil;
    skin=mix(skin,vec3(.223,.365,.395),.42*veil);
   }
  `:''}
  ${sea?`
   if(fin==3.)skin+=vec3(.035,.24,.29)*smoothstep(.77,.998,web);
  `:''}
 }
 if(fin==4.||fin==5.){
  float v=(U.x-fin)*1.25;
  float ray=(fin==4.?13.:7.)*v+.19*U.y;
  float fibre=detail*(1.-smoothstep(.02,.15+min(.15,fwidth(ray)),abs(fract(ray+.5)-.5)));
  if(fin==4.){
   vec2 fan=${point(ax,ay)}+U.y*vec2(${gl(tx-ax)}*(1.-.83*(v-.44)*(v-.44)),${gl(ty-ay)}+(v-.47)*${gl(span)});
   skin=textureGrad(reefStudy,fan/1254.,dx,dy).rgb;
   skin=mix(skin,vec3(.56,.746,.775),.145*U.y);
   alpha=1.-${bang||blue?'.51':'.305'}*smoothstep(.07,.64,U.y)*(1.-.48*fibre);
   ${id==='sailfin-tang'?'skin=mix(skin,vec3(.632,.519,.339),.73);':''}
   ${blue?'skin=mix(skin,vec3(.298,.558,.731),.41);':''}
   ${id==='foxface'?'skin=mix(skin,vec3(.919,.913,.775),.54);':''}
  }else{
   ${!bang?'skin=mix(skin,tissue,.54);':''}
  }
  skin*=.93+.11*fibre;
  wet=.08*fibre;
 }
 ${sea?`
 if(fin==0.)skin+=vec3(.164,.182,.169)*(1.-smoothstep(-.107,.039,L.y))*(1.-smoothstep(.15,.27,abs(L.x)));
 if(fin==9.)skin=mix(vec3(.259,.367,.418),vec3(.467,.545,.54),sat(.41+norm.y*.58+.11*grain.x));
 if(fin==10.)skin=mix(vec3(.067,.217,.738),vec3(.032,.714,.946),1.-U.y);
 `:''}
 ${id==='yellow-tang'?`
 if(fin<7.){
  skin*=1.-.54*mood.y;
  float line=1.-smoothstep(.005,.018,abs(L.y-.012-.016*sin(8.*L.x)));
  skin+=vec3(.49,.5,.39)*mood.y*line*(1.-smoothstep(.17,.25,L.x));
 }
 `:''}
 ${blue?damselEye:`
 if(fin==7.){
  // The corneal glint moves with the bank, independent of the iris.
  float pupil=1.-smoothstep(.494,.67,length(lens));
  skin=mix(skin,vec3(.013,.022,.037),.66*pupil);
  vec2 glint=lens-vec2(-.195+.28*norm.x,-.29+.17*norm.y);
  skin+=vec3(.68,.84,.95)*(1.-smoothstep(.02,.147,length(glint)));
  skin+=vec3(.056,.109,.145)*sat(-lens.y);
  wet=.44;
 }
 `}
 if(fin==8.){
  float lip=abs(U.y*2.-1.);
  skin=mix(skin,tissue,.87-.28*smoothstep(.17,.74,U.x-8.));
  skin*=.934+.076*sin(3.14*lip);
  skin=mix(tissue*.35,skin,smoothstep(.014,.131,lip));
 }
 skin*=.982+.043*individual+.058*grain.x*detail;
 vec3 reflectDir=reflect(rd,norm);
 float lobe=sat(dot(reflectDir,normalize(vec3(-.36,1.,.18))));
 float gloss=pow(lobe,20.)*(.204+wet);
 float sheen=pow(sideSheen,3.55);
 float sky=smoothstep(.2,.86,reflectDir.y);
 float lightLevel=.684+.212*top+.182*facing+.254*caustic(P,2.52);
 col=skin*lightLevel;
 col+=vec3(.636,.882,.997)*(gloss+.116*sheen+.079*sky+.044*B.y);
 col=mist(mix(col,bounceLight(col,norm,rd),.39),rd,max(.0,d-1.58));
 `
}

export function reefModel(id){
 return {body:detail=>reefSwimmer(id,detail),skin:pigment(id),motion:action(id),membranes:true,declaration:'uniform sampler2D reefStudy;'}
}
