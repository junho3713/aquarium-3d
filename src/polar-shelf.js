// The lower sea cliff, landing shelf and Adélie ridge are a single skin.
// A flat strip for each colony is preserved inside the rough shoreline.
const {sin,cos,abs,max,min}=Math
const ease=(a,b,t)=>{
 const r=max(0,min(1,(t-a)/(b-a)))
 return r*r*(3-2*r)
}
const centre=-18.95
function headland(z){
 const s=z-centre
 return ease(3.16,4.12,abs(s)+.048*sin(s*8)-.044*sin(s*4.5))
}

// Cut back the outer shoulders and project a few broken shelves into the
// pool. The dive lane, chick and short walk from the ridge stay level.
function edge(s){
 const d=abs(s)
 const ledges=.106*sin(2.83*s)+.078*cos(4.76*s+.42)+.033*sin(9.64*s)
 const spur=ease(2.75,3.27,d)*(1-ease(3.89,4.4,d))
 return ease(.33,1.24,d)*(.036*sin(4.3*s)+min(0,ledges)*.32)
  +ease(3.07,4.18,d)*(min(.076,ledges)-.151-.126*sin(1.26*s))
  +spur*(.215*sin(4.02*s)+.117*cos(2.8*s))
}
export function polarShelf({grid,add,V,roll,tint,blob},slate){
 // More rows on the wet lip and on the second vertical face, where the
 // shape is visible nearly edge-on from the family observation window.
 const rows=[-1,-.94,-.83,-.74,-.66,-.56,-.49,-.42,-.31,-.21,-.14,-.08,-.043,-.019,0,
  .04,.09,.14,.22,.35,.54,.65,.74,.81,.875,.922,.97,1.02,1.08,1.12,1.22,1.29,1.38,
  1.46,1.6,1.79,2.1,2.33,2.55,2.74,2.93,3.22,3.55,3.8,4.35,4.95,5.41,6.04]
 const segments=258
 const stone=grid(segments,rows.length-1,(u,v)=>{
  const z=centre+20*(u-.5),s=z-centre,d=abs(s),a=rows[Math.round(v*(rows.length-1))]
  const tail=headland(z),h=2.14+.12*tail
  const fissure=sin(16*s+cos(4*s+1.29*a))*.025+.011*sin(36*s+a*17)
  const grain=.038*sin(s*5.32+a*3.87)+.025*cos(9*s+a*8.7)+fissure
  const crack=.5+.5*cos(s*13+2.8*a+1.12*sin(s*3.11))
  const lip=edge(s),foot=33.29+1.96*tail
  const shift=.034*sin(4.96*s)+.019*sin(13*s+cos(6.3*s))
  if(a<0){
   const y=h*(1+a)-.081+.048*a*sin(12*s+5*a)
   const r=(.44+.31*sin(9*a+2*s))*grain+shift+.031*sin(a*24+6*s)
   const seam=.037*cos(21*y+1.7*s)+.062*sin(9*y-.82*s)
   const worn=ease(.024,.27,-a)*ease(.44,1.32,d)
   return V(foot+lip+max(-.056,r)+.093*a*tail+seam*worn,y,z)
  }
  const ridge=(1-ease(1.96,2.69,d))*(1-tail)
  const front=1-ease(0,.172,a)
  // Packed snow under the chick's turning foot. Level only the inner
  // row of the lip, retaining the rough face and its irregular outline.
  const packed=ease(.09,.14,a)*(1-ease(.15,.21,abs(z+21.027)))
  const fold=(.106*sin(2.63*s-.63)+.047*cos(7.93*s))*ease(.39,1.3,d)
  const rise=ease(.71,1.17,a+.7*grain+min(.034,fold))
  const upper=rise*ridge
  const cliff=4*rise*(1-rise)*ridge
  const rear=ease(1.84,2.68,a)
  const unoccupied=ease(2.84,3.1,d)*(1-ease(4.03,4.29,d))+ease(7.91,8.94,d)
  const back=rear*(.158*sin(4.7*s+1.3*a)+.142*cos(a*4.11+s)+grain)
  const y=h+upper*.5+front*(1-packed)*(grain*.96-.062)+back
    +(cliff+.51*unoccupied)*(grain-.055*crack**5)+.007*grain
  const x=foot+a+shift*front+(grain+.02*sin(3.8*s))*cliff+lip*(1-ease(0,.94,a))
  return V(min(41.18,x),y,z)
 })
 add(stone,slate,1,(x,y,z)=>{
  const s=z-centre,dx=x-33.29-1.96*headland(z)
  const recess=(1-ease(1.94,2.94,abs(s)))*Math.exp(-((dx-.79)**2)*28)
  const radius=Math.hypot(x-33.68,z+16.67)
  const scrape=1-ease(.17,.32,radius)
  return .99-.69*recess-.26*ease(1.62,2.18,dx)-.49*scrape
 })
 // Round stones break through the snow crust along windrows and the
 // ledge below the ridge. Never place an outcrop in the walking strips.
 for(let i=0;i<88;i++){
  const side=i%2?1:-1
  const z=centre+side*roll(.08,2.21)
  const x=roll(34.033,34.25),r=roll(.028,.16)
  if(abs(z-centre)<.43)continue
  blob(x,2.128,z,.64*r,r*roll(.27,.84),r,tint(slate,roll(.65,1.37)),1,r>.105?1:0)
 }
 for(let i=0;i<81;i++){
  const s=roll(-9.78,9.78),z=centre+s,tail=headland(z)
  if((abs(s)>2.81&&abs(s)<4.26)||abs(s)<.39||abs(s+2.08)<.3||abs(s-2.28)<.34)continue
  if(abs(s-1.84)<.22||abs(s-2.72)<.21)continue
  const r=roll(.017,.057),x=33.29+1.96*tail+roll(.187,.233)+edge(s)*.89
  blob(x,2.133+.12*tail,z,.86*r,r*.52,1.29*r,tint(slate,roll(.67,1.51)),1,0)
 }
 // Flat river-worn stones form a shallow, irregular cup between the
 // pair. Use the same opaque batch as the shelf and leave both feet free.
 const stones=[[.455,.352,.24],[.276,.228,.211],[.56,.58,.556],[.183,.183,.191]]
 for(let i=0;i<92;i++){
  const row=i<32?0:i<59?1:i<80?2:3
  const a=i*2.39996+.094*sin(i*1.3),size=roll(.023,.046)
  const r=row===3?roll(.017,.116):.213-.032*row+roll(-.016,.016)
  const z=-16.67+r*sin(a),x=33.68+1.07*r*cos(a)
  const height=size*roll(.59,.91)
  const mound=row===3?.001:height*(.66-.12*row)*(.85+.15*sin(3*a))
  blob(x,2.14+mound,z,size,height,.81*size,stones[i%4],4,0)
 }
}

// Fractured slabs share the dip of a single bedding plane for a few
// metres, then break in a new direction. Sink the bottom row through
// the uneven shelf. Snow stays on broad shallow tops, not vertical cuts.
export function outcrops({add,grid,V,roll,tint},slate){
 function slab(x,z,w,d,h,lean,bearing,small=false){
  const n=small?8:12,joints=Array.from({length:n},()=>roll(.81,1.1))
  const phase=roll(0,6.28),m=small?4:6
  const ledge=[.014,.92,1,.931,.87,.671,0]
  const top=[1.71,2.13,2.32,2.32+h*.56,2.32+h*.86,2.32+h,2.32+h*1.047]
  const c=cos(bearing),s=sin(bearing)
  const sculpt=q=>Math.sign(q)*Math.pow(abs(q),.693)
  const g=grid(n,m,(u,v)=>{
   const i=Math.round(n*u)%n,j=Math.round(6*v)
   const a=6.283185*i/n,r=ledge[j]*joints[i]*(1+.057*sin(a*3+phase+3*v))
   const dx=w*sculpt(cos(a))*r,dz=d*sculpt(sin(a))*r
   const y=top[j]+r*(.048*sin(3*a+phase)+lean*dz-.137*dx)*ease(.06,.58,v)
   return V(x+c*dx-s*dz+.146*h*v,y,z+s*dx+c*dz)
  })
  add(g,tint(slate,roll(.64,1.14)),1,(x,y)=>.53+.44*ease(2.22,2.33+h*.86,y))
 }
 for(const [z,x,width,rise,slope,bearing,n] of [
  [-8.39,37.53,1.51,.94,.17,-.31,6],
  [-5.59,37.23,1.61,.55,-.28,-.31,4],
  [-3.02,38.23,1.8,.59,-.19,.29,4],
  [-.96,36.93,1.26,.43,.16,.22,3],
  [2.04,37.56,1.27,.32,-.12,-.23,3],
  [4.07,37.66,1.37,.71,-.24,-.38,6],
  [7.57,37.85,2.14,.91,.26,.39,7]
 ]){
  for(let i=0;i<n;i++){
   const u=i/(n-1),s=z+(2*u-1)*width
   const h=rise*(.61+.28*cos(5*u+z)+roll(-.08,.31))
   const off=x+.36*sin(4*u+z)+roll(-.12,.19)
   slab(off,centre+s,roll(.49,1.06),roll(.56,1.14),h,slope,bearing+.17*cos(i))
   if(i%2===0)slab(off-.64,centre+s+.24,.53,.58,h*.46,slope,bearing-.16,true)
  }
 }
}

// Granite fractures are carried continuously around the lip. Keep the
// projected reference frames on all three axes non-degenerate at the edge.
export const polarRock=`
  float shelf=smoothstep(1.907,2.32,L.y);
  vec3 granite=detailAt(vec2(0.,1.),q*.737+.036*g);
  vec3 lichen=detailAt(vec2(0.,1.),L.xz*.702+L.y*vec2(.115,.566));
  vec3 base=mix(granite,lichen,smoothstep(.49,.95,top));
  vec3 frost=detailAt(vec2(1.),L.xz*.684+L.y*.374);
  float blackIce=exp(-abs(L.y-1.85)*6.7);
  float fine=fb(q*vec2(6.28,16.21)+base.g*.261);
  float grain=valueOf(base);
  vec3 normalRock=microNormal(P,norm,.023*grain+.007*fine+.002*stripe);
  float bounce=sat(dot(normalRock,normalize(vec3(.08,.93,.51))));
  float line=sin(92.*(q.y+.206*q.x)+14.*g+2.6*fine);
  vec3 shale=mix(B,base,.71)*(.66+.52*grain+.057*line+.16*fine);
  shale*=.73+.17*stripe+.26*fb(q*1.19)+.119*fleck;
  float ramp=.31*(g-.51)+.18*(fine-.47)+.29*(stripe-.5);
  float crust=smoothstep(.51,.93,.94*top+ramp-.021*line);
  float dust=smoothstep(.29,.67,grain+.123*fine+.17*(g-.59));
  float powder=crust*shelf*mix(.51,1.,dust);
  // Snow collects unevenly above the high-water mark, leaving dark,
  // bare strips on the exposed steps and around the nest.
  float drift=smoothstep(.18,.74,.49+.16*sin(2.12*L.z+L.x)+.12*cos(L.z-1.42*L.x)+.64*(g-.5));
  float highBank=smoothstep(35.64,36.95,L.x)*smoothstep(2.19,2.52,L.y);
  powder=mix(powder,powder*(.51+.71*drift),highBank);
  vec3 snowpack=vec3(.691,.821,.911)*(.262+.83*frost)*(.91+.118*fleck+.08*g);
  col=mix(shale,snowpack,powder)*(.699+.46*bounce)*(.29+.71*U.y);
  // Flooded seams of the shelf pick up a dark violet coralline crust.
  col=mix(col,vec3(.751,.847,.934)*(.67+.37*frost),.91*highBank*drift*smoothstep(.42,.88,top+.24*(g-.5)));
  if(U.x>3.5){
   float edge=smoothstep(2.14,2.188,L.y);
   col=B*(.31+.33*grain+.22*fleck+.27*bounce)*(.57+.49*edge);
  }
  float bands=sin(14.1*L.y+1.8*L.z+.8*L.x+5.*g+.96*fine);
  float flooded=(1.-shelf)*(1.-smoothstep(.29,.74,top));
  shale=mix(vec3(.081,.071,.093),vec3(.411,.259,.265),smoothstep(.25,.73,grain+.21*fleck));
  col=mix(col,shale,.51*flooded*smoothstep(.54,.92,fine+.19*bands));
  col*=1.-.316*blackIce-.32*flooded*smoothstep(.79,.99,bands);
  vec3 refl=reflect(rd,normalRock);
  float spec=pow(sat(dot(refl,normalize(vec3(.5,.82,-.2)))),16.);
  float fresnel=pow(sat(1.+dot(rd,normalRock)),3.);
  col+=vec3(.166,.208,.254)*(.57+.74*blackIce)*(spec+fresnel*.64);
`
