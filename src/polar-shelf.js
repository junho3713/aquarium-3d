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
  const foot=33.29+1.96*tail
  const shift=.034*sin(4.96*s)+.019*sin(13*s+cos(6.3*s))
  if(a<0){
   const y=h*(1+a)-.081+.048*a*sin(12*s+5*a)
   const r=(.44+.31*sin(9*a+2*s))*grain+shift+.031*sin(a*24+6*s)
   return V(foot+max(-.056,r)+.093*a*tail,y,z)
  }
  const ridge=(1-ease(1.96,2.69,d))*(1-tail)
  const front=1-ease(0,.172,a)
  // Packed snow under the chick's turning foot. Level only the inner
  // row of the lip, retaining the rough face and its irregular outline.
  const packed=ease(.09,.14,a)*(1-ease(.15,.21,abs(z+21.027)))
  const rise=ease(.71,1.17,a+.7*grain)
  const upper=rise*ridge
  const cliff=4*rise*(1-rise)*ridge
  const rear=ease(1.84,2.68,a)
  const unoccupied=ease(2.84,3.1,d)*(1-ease(4.03,4.29,d))+ease(7.91,8.94,d)
  const back=rear*(.158*sin(4.7*s+1.3*a)+.142*cos(a*4.11+s)+grain)
  const y=h+upper*.5+front*(1-packed)*(grain*.96-.062)+back
    +(cliff+.51*unoccupied)*(grain-.055*crack**5)+.007*grain
  const x=foot+a+shift*front+(grain+.02*sin(3.8*s))*cliff
  return V(min(41.18,x),y,z)
 })
 add(stone,slate,1,(x,y,z)=>{
  const s=z-centre,dx=x-33.29-1.96*headland(z)
  const recess=(1-ease(1.94,2.94,abs(s)))*Math.exp(-((dx-.79)**2)*28)
  return .99-.69*recess-.26*ease(1.62,2.18,dx)
 })
 // Round stones break through the snow crust along windrows and the
 // ledge below the ridge. Never place an outcrop in the walking strips.
 for(let i=0;i<145;i++){
  const side=i%2?1:-1
  const z=centre+side*roll(.08,2.21)
  const x=roll(34.033,34.25),r=roll(.028,.16)
  if(abs(z-centre)<.43)continue
  blob(x,2.128,z,.64*r,r*roll(.27,.84),r,tint(slate,roll(.65,1.37)),1,r>.105?1:0)
 }
 for(let i=0;i<112;i++){
  const s=roll(-9.78,9.78),z=centre+s,tail=headland(z)
  if((abs(s)>2.92&&abs(s)<4.15)||abs(s)<.33)continue
  const r=roll(.012,.046)
  blob(33.405+1.96*tail,2.13+.12*tail,z,.86*r,r*.47,1.35*r,tint(slate,roll(.67,1.51)),1,0)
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
  vec3 snowpack=vec3(.691,.821,.911)*(.262+.83*frost)*(.91+.118*fleck+.08*g);
  col=mix(shale,snowpack,powder)*(.699+.46*bounce)*(.29+.71*U.y);
  // Flooded seams of the shelf pick up a dark violet coralline crust.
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
