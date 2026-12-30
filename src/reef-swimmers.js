import {contours} from './reef-contours.js'
import {schoolMesh,refine} from './school-mesh.js'
import {schoolFace,schoolFaceMotion} from './school-face.js'
import {schoolLight} from './reef-schools.js'

const {sin,cos,PI}=Math
function unicorn(mesh,skin,detail){
 // The wide end of the horn is sunk into the forehead on both sides.
 mesh.patch(detail?21:6,detail?16:8,(u,v)=>{
  const a=2*PI*v,r=.039*(1-u)**1.6+.009*sin(PI*u)+.001
  return [.296+.193*u+r*.23*cos(a),.096+.05*u+.006*sin(PI*u)+r*cos(a),r*.84*sin(a),9+.72*u,v]
 })
 for(const side of [-1,1])for(const x0 of [-.24,-.283]){
  mesh.disc(detail?5:2,detail?20:8,(j,u)=>{
   const r=j/(detail?5:2),a=u*2*PI
   const x=x0+.02*r*cos(a),y=.005+.012*r*sin(a)
   return [x,y,side*(skin(x,y)+.014*(1-r*r)-.002),10+.76*u,r]
  })
 }
}

export function reefSwimmer(id,detail=false){
 const mesh=schoolMesh(),c=contours[id],n=detail?4:1
 const end=c.body.at(-1)
 const skin=mesh.trunk(refine(c.body,n),[id==='unicornfish'?.49:.5,c.mouth,0],
  [end[0]-.025,.002,0],detail?32:10)
 if(detail)schoolFace(mesh,skin,{eye:c.eye,plate:c.cheek.map((v,i)=>i===2?v*.67:v),
   lips:[id==='unicornfish'?.484:.496,c.mouth,id==='banggai'?.095:.056,.014,.011]})
 if(id==='unicornfish')unicorn(mesh,skin,detail)
 function web(rows,tag){
  if(!rows)return
  const rays=refine(rows,n).map(([x,y,tip,edge],i)=>{
   const u=i/(n*(rows.length-1))
   const tooth=detail&&tag===1&&id==='foxface'&&u<.71?.014*Math.sin(PI*10*u)**2:0
   return [x,y,0,tip,edge-tooth,.004*sin(u*PI)]
  })
  mesh.fin(tag,rays,1,1,detail?7:2,tag===3?.009:.006)
 }
 web(c.dorsal,1);web(c.anal,2);web(c.tail,3);web(c.crest,6)
 const [x,y,width,span]=c.paddle,[px,py,tx,ty]=c.pelvic
 const banggai=id==='banggai'
 for(const side of [-1,1]){
  // Shoulder sockets track the flank rather than floating beside it.
  const fan=[[0,-.22,.48,.11],[.016,-.09,.86,.28],[.036,.055,1,.13],
   [.05,.18,.97,-.39],[.064,.31,.83,-.77],[.07,.42,.54,-.85]]
  const rows=fan.map(([dx,dy,reach,lift])=>{
   const hx=x-width*dx,hy=y-span*dy,depth=skin(hx,hy)
   return [hx,hy,depth-.012,x-reach*width,y+lift*span,.083+.081*reach]
  })
  mesh.fin(4,rows,side,detail?3:1,detail?7:2,.018)
  mesh.fin(5,[[px,py,.018,tx+.029,ty+.017,.046],
   [px-.019,py,.019,tx,ty,.051],[px-.039,py,.014,tx-.006,ty+(banggai?.047:.024),.04],
   [px-.058,py,.008,tx+.007,ty+(banggai?.102:.053),.027]],side,n,detail?5:1,.006)
 }
 return mesh.finish()
}

function action(id){
 const fan=id==='sailfin-tang',hover=id==='banggai'
 return schoolFaceMotion+`
 if(fin==1.||fin==2.||fin==6.){
  float edge=U.y;
  float lag=t*${hover?'4.21':'2.79'}+B.x+L.x*6.2-edge*1.6;
  float flap=sin(lag);
  p.z+=edge*edge*flap*${fan?'.019':hover?'.021':'.008'};
  norm.y+=edge*.08*flap*norm.z;
  ${fan?`
  float fold=(.113+.095*sin(t*1.32+B.x)+.054*stroke.y)*edge;
  p.y-=L.y*fold;
  p.x-=.082*fold;
  `:''}
 }
 ${hover?`if(fin==5.)p.z+=sign(p.z)*.023*U.y*sin(t*2.76+B.x+3.5*L.y);`:''}
 ${id==='unicornfish'?`if(fin==3.)p.z+=.037*smoothstep(.12,.21,abs(L.y))*sin(t*4.4+B.x+L.x*13.);`:''}
 `
}

// Patterns live in body space so bending, banking and instance-buffer
// compaction never slide markings across an eye or fin.
const pattern={
 'yellow-tang':`
   vec3 skin=mix(vec3(.996,.66,.036),vec3(.995,.876,.064),smoothstep(-.19,.062,y));
   skin=mix(skin,vec3(1.,.924,.316),.53*(1.-smoothstep(-.21,-.087,y)));
   skin*=.969+.031*cos(26.*x+6.*y+.4*grain.x);
   if(fin==3.||fin==4.)skin=mix(skin,vec3(1.,.957,.398),.21+.22*U.y);
   if(fin==1.||fin==2.)skin=mix(skin,vec3(.948,.646,.034),.34*U.y);
   float blade=length((L.xy-vec2(-.275,.007))*vec2(18.,85.));
   skin=mix(skin,vec3(.97,.972,.861),1.-smoothstep(.71,1.13,blade));
   skin*=1.-.56*mood.y;
   skin+=vec3(.48,.49,.37)*mood.y*(1.-smoothstep(.005,.016,abs(y-.011-.016*sin(8.*x))))*(1.-smoothstep(.17,.25,x));
 `,
 foxface:`
   vec3 saffron=mix(vec3(.943,.53,.036),vec3(1.,.834,.093),smoothstep(-.158,.096,y));
   vec3 white=vec3(.863,.886,.802);
   vec3 ink=vec3(.041,.051,.065);
   vec3 skin=mix(saffron,white,smoothstep(.115,.146,x-.11*y+.64*y*y));
   float mask=1.-smoothstep(.04,.057,abs(x-.328+.86*y));
   mask=max(mask,smoothstep(.389,.46,x));
   float chest=(1.-smoothstep(.045,.054,abs(x-.202+.31*y)))*(1.-smoothstep(-.04,.025,y));
   skin=mix(skin,ink,max(mask,chest));
   if(fin==4.)skin=mix(white,saffron,.36+.64*U.y);
   if(fin==3.)skin=mix(saffron,vec3(.867,.803,.426),.34*U.y);
   if(fin==1.||fin==2.)skin=mix(saffron,vec3(.984,.475,.051),.52*U.y);
 `,
 'sailfin-tang':`
   float coord=x+.76*y*y+.038*sin(7.2*x+1.55*y)+.002*grain.y;
   float bar=cos(32.*coord+1.91);
   float lightBand=smoothstep(-.14,.21,bar);
   float filament=.5+.5*cos(161.*coord+3.1);
   vec3 chestnut=mix(vec3(.116,.086,.071),vec3(.448,.263,.099),.62*filament+.22*grain.x);
   vec3 shell=mix(vec3(.665,.562,.315),vec3(.988,.935,.733),filament*.43+.48);
   vec3 skin=mix(chestnut,shell,lightBand);
   if(x>.17){
    skin=mix(skin,vec3(.95,.834,.503),smoothstep(.28,.39,x));
    skin*=1.-.76*(1.-smoothstep(.031,.049,abs(x-.286+.22*y)));
    skin+=vec3(.253,.162,.039)*smoothstep(.67,.91,cos(232.*y)*cos(221.*x))*detail;
   }
   if(fin==1.||fin==2.){
    float stripe=.5+.5*cos(116.*(y-1.34*x*x*sign(y)));
    skin=mix(skin,mix(vec3(.135,.109,.09),vec3(.642,.412,.118),stripe),smoothstep(.22,.96,U.y)*.89);
    skin+=vec3(.45,.32,.112)*smoothstep(.93,.986,U.y);
   }
   if(fin==3.)skin=mix(vec3(.984,.637,.079),vec3(.969,.834,.482),smoothstep(.17,.92,U.y));
   if(fin==4.)skin=mix(skin,vec3(.601,.49,.284),.41+.42*U.y);
   skin*=.99-.78*(1.-smoothstep(.016,.027,length(L.xy-vec2(-.277,.004))));
 `,
 unicornfish:`
   vec3 skin=mix(vec3(.799,.853,.752),vec3(.318,.468,.452),smoothstep(-.135,.115,y));
   skin+=vec3(.041,.082,.082)*cos(14.*y+5.*x);
   skin*=1.-.25*smoothstep(.033,.156,y);
   if(fin==9.)skin*=.97+.11*U.y;
   if(fin==10.)skin=mix(vec3(.082,.302,.771),vec3(.073,.711,.852),1.-U.y);
   if(fin==1.||fin==2.){
    skin=mix(vec3(.624,.578,.247),vec3(.294,.396,.271),.47+.46*cos(61.*U.y));
    skin=mix(skin,vec3(.096,.467,.796),smoothstep(.87,.95,U.y));
   }
   if(fin==3.)skin=mix(vec3(.334,.391,.31),vec3(.125,.327,.456),smoothstep(.78,.96,U.y));
   if(fin==4.)skin=vec3(.49,.528,.356);
   skin+=vec3(.019,.169,.269)*(1.-smoothstep(.001,.008,abs(y-.015-.12*(x-.25))))*smoothstep(.24,.37,x);
 `,
 banggai:`
   vec3 ink=vec3(.029,.027,.037);
   vec3 skin=mix(vec3(.842,.846,.834),vec3(.457,.452,.396),smoothstep(-.129,.197,y));
   float band=min(abs(x-.309+.14*y)-.042,min(abs(x-.13-.28*y)-.043,abs(x+.069-.32*y)-.046));
   skin=mix(skin,ink,1.-smoothstep(-.003,.005,band));
   if(fin==1.||fin==2.||fin==3.||fin==6.||fin==5.){
    float ray=fract(U.x)*1.25;
    float edge=min(ray,1.-ray);
    float stripe=max(1.-smoothstep(.057,.132,edge),1.-smoothstep(.11,.159,abs(ray-.5)));
    skin=mix(vec3(.516,.556,.557),ink,stripe);
    if(fin==6.||fin==5.)skin=ink;
   }
   if(fin==4.)skin=vec3(.425,.433,.413);
   if(fin!=6.&&fin!=4.&&fin<7.){
    vec2 q=vec2(17.5*x,20.*y)+.29*B.x;
    q.x+=.5*mod(floor(q.y),2.);
    vec2 jitter=.46*(ns(floor(q)+B.x).xy-.5);
    float dotSize=length(fract(q)-.5-jitter);
    float pearl=1.-smoothstep(.135,.215,dotSize);
    if(fin==0.)pearl*=smoothstep(.0,.014,band)*(1.-smoothstep(.225,.34,x));
    skin=mix(skin,vec3(1.07,1.06,1.034),pearl*detail);
   }
 `,
 'neon-damsel':`
   float glow=.5+.5*cos(37.*y+4.*x+grain.y);
   vec3 blue=mix(vec3(.044,.123,.593),vec3(.037,.487,1.06),glow*.65+.21);
   blue+=vec3(.021,.215,.259)*exp(-34.*abs(y-.074+.29*x*x));
   float lemon=1.-smoothstep(-.032,.005,y+.091+.34*x+.12*x*x+.009*grain.x);
   if(fin==2.||fin==3.||fin==5.)lemon=1.;
   if(fin==1.)blue*=.58+.39*U.y;
   vec3 skin=mix(blue,vec3(.986,.731,.061),lemon);
   if(fin==4.)skin=vec3(.187,.49,.791);
   skin+=vec3(.034,.338,.512)*(1.-smoothstep(.002,.014,abs(y-.117+.26*(x-.21))))*smoothstep(.06,.27,x);
 `
}

const gl=x=>x.toFixed(5)
function pigment(id){
 const {eye,cheek,mouth}=contours[id]
 const [ex,ey,r]=eye,[gx,gy,h,bend]=cheek
 return `
  float x=L.x,y=L.y;
  float detail=1.-smoothstep(.005,.031,fwidth(x)+fwidth(y));
  vec2 lens=(L.xy-vec2(${gl(ex)},${gl(ey)}))/${gl(r)};
  vec3 irisTint=${id==='neon-damsel'?'vec3(.153,.562,.886)':id==='banggai'?'vec3(.574,.368,.239)':'vec3(.736,.628,.293)'};
  vec2 grain=ns(vec2(118.,147.)*L.xy+B.x).rg-.5;
  ${pattern[id]}
  skin*=.983+.029*sin(B.x*3.1);
  vec3 lipTint=mix(skin,vec3(.44,.294,.194),.25);
  if(fin==0.){
   // Concentric scale edges follow the curve of the lateral line.
   vec2 tile=vec2(64.,82.)*vec2(x+.39*y*y,y+.209*x*x+.072*x);
   tile.x+=.5*mod(floor(tile.y),2.);
   vec2 st=fract(tile)-.5;
   float crest=exp(-88.*pow(abs(st.x+.18-.81*st.y*st.y),2.));
   float flank=1.-smoothstep(.115,.236,x);
   float flake=ns(floor(tile)*2.13+B.x).g;
   skin*=1.+flank*detail*(.137*(flake-.5)-.122*crest);
   skin+=vec3(.072,.091,.115)*flank*detail*(.72*crest*flake+.44*grain.x);
   float a=y-(${gl(gy)}),edge=x-${gl(gx)}-${gl(bend)}*a*a;
   float plate=1.-smoothstep(${gl(h*.54)},${gl(h*.93)},abs(a));
   skin*=1.-.31*(1.-smoothstep(.0006,.007,abs(edge)))*plate;
   skin+=vec3(.065,.066,.05)*plate*(1.-smoothstep(.001,.009,abs(edge-.007)));
   float line=y-.042-.054*cos(8.*x-.41);
   skin+=vec3(.071,.076,.063)*flank*detail*(1.-smoothstep(.0005,.004,abs(line)));
   float jaw=y-(${gl(mouth)})+.236*(.5-x);
   skin*=1.-.76*smoothstep(.423,.483,x)*(1.-smoothstep(.001,.005,abs(jaw)));
  }
  // Thin membranes transmit more of the cool water colour at the tips.
  if(fin==4.||fin==3.){
   skin=mix(skin,vec3(.62,.819,.898),U.y*U.y*(fin==4.?.235:.098));
  }
  ${schoolLight}
 `
}

export function reefModel(id){
 return {body:detail=>reefSwimmer(id,detail),skin:pigment(id),motion:action(id)}
}
