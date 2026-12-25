const {sin,cos,abs,PI,min,max}=Math
const tau=PI*2
const obsidian=[.138,.177,.203],slate=[.185,.216,.231],ash=[.241,.273,.271]
const vein=[.255,.222,.204],soot=[.064,.091,.116]
const sponge=[.816,.241,.056],honey=[.832,.376,.094],crimson=[.742,.157,.086]

// Tangent, vertical and outward distances from the animal's original
// home. The fracture opens obliquely onto the near face of the canyon.
export function basaltDen({grid,add,V,rnd,tint,den}){
 const home=V(2.789,-.758,-5.756)
 const angle=.573,c=cos(angle),s=sin(angle)
 const point=(x,y,d)=>V(home.x+c*x-s*d,home.y+y,home.z+s*x+c*d)
 // Keep the succeeding arch on the same seeded sequence. Surface grain
 // can change independently from the animal's physical clearances.
 const grain=Array.from({length:163},()=>.84+.29*rnd())
 // Wrap around a shared seam and reduce the end rings to single poles.
 // The supporting rock and the encrusting organisms all have solid backs.
 function closed(m,n,sample){
  const g=grid(m,n,sample),p=g.attributes.position,index=g.index.array
  const stride=m+1,alias=new Uint16Array(p.count)
  for(let j=0;j<=n;j++){
   const k=j*stride
   const pole=p.getX(k)===p.getX(k+1)&&p.getY(k)===p.getY(k+1)&&p.getZ(k)===p.getZ(k+1)
   for(let i=0;i<=m;i++)alias[k+i]=pole||i===m?k:k+i
  }
  const triangles=[]
  for(let i=0;i<index.length;i+=3){
   const a=alias[index[i]],b=alias[index[i+1]],c=alias[index[i+2]]
   if(a!==b&&a!==c&&b!==c)triangles.push(a,b,c)
  }
  g.setIndex(triangles)
  g.computeVertexNormals()
  const normal=g.attributes.normal
  for(let i=0;i<p.count;i++)if(i!==alias[i])normal.copyAt(i,normal,alias[i])
  return g
 }
 // Bin the facets in the plane of the opening. The sea star can then
 // follow every chip without scanning the complete cave at each vertex.
 const faces=new Map(),cell=x=>Math.floor(x*8)
 function stone(m,n,shape,color,type,shade){
  const samples=[]
  const g=closed(m,n,(u,v)=>{
   const p=shape(tau*u,Math.round(v*n))
   samples.push(p)
   return point(...p)
  })
  add(g,(_x,_y,_z,i)=>tint(color,grain[i%grain.length]),type,
   (_x,_y,_z,i)=>shade(samples[i],Math.floor(i/(m+1))))
  // Keep the actual facets facing the water for settling the animals.
  const index=g.index.array
  for(let i=0;i<index.length;i+=3){
   const [x,y,d]=samples[index[i]],[a,b,h]=samples[index[i+1]],[u,v,w]=samples[index[i+2]]
   const det=(a-x)*(v-y)-(b-y)*(u-x)
   if(abs(det)<1e-9||max(d,h,w)<-.35)continue
   const f={x,y,d,a:a-x,b:b-y,h:h-d,u:u-x,v:v-y,w:w-d,inv:1/det}
   for(let j=cell(min(y,b,v));j<=cell(max(y,b,v));j++){
    for(let col=cell(min(x,a,u));col<=cell(max(x,a,u));col++){
     const key=128*j+col
     if(!faces.has(key))faces.set(key,[])
     faces.get(key).push(f)
    }
   }
  }
 }
 function wall(x,y){
  let front=-Infinity
  for(const f of faces.get(128*cell(y)+cell(x))??[]){
   const a=((x-f.x)*f.v-(y-f.y)*f.u)*f.inv
   const b=((y-f.y)*f.a-(x-f.x)*f.b)*f.inv
   if(a>=0&&b>=0&&a+b<=1)front=max(front,f.d+f.h*a+f.w*b)
  }
  return front
 }
 // Continuous closed rock behind and around the eel. The throat bends
 // sideways behind the lip to accommodate the curved resting tail.
 // Each section is centre x/y, half width/height, depth and occlusion.
 const cavity=[
  [.47,-.141,0,0,-1.329,.214],[.47,-.141,.321,.208,-1.241,.239],
  [.451,-.12,.368,.243,-.918,.262],[.404,-.113,.401,.263,-.629,.295],
  [.293,-.086,.431,.259,-.361,.331],[.168,-.033,.412,.242,-.149,.371],
  [.045,.022,.441,.256,-.036,.451],[-.044,.042,.489,.285,.087,.633]
 ]
 const bank=[
  cavity.at(-1),[-.062,.048,.553,.334,.142,.691],
  [-.073,.043,.612,.394,.102,.612],[-.026,.017,.684,.451,.163,.81],
  [.031,-.017,.782,.507,.089,.713],[.078,-.124,1.04,.718,-.02,.62],
  [.153,-.314,1.302,.946,-.183,.649],[.318,-.579,1.441,1.354,-.592,.641],
  [.398,-.691,1.471,1.389,-1.194,.621],[.392,-.706,1.229,1.271,-1.743,.616],
  [.398,-.721,0,0,-1.957,.59]
 ]
 function contour(rows,i,a){
  const [x,y,w,h,z]=rows[i],A=cos(a),B=sin(a)
  const strength=min(1,w*2.21)
  const radius=1+.058*cos(3*a+.311*z)+.041*sin(7*a-2.89*z)+.027*cos(13*a+4*z)
  const X=radius*Math.sign(A)*abs(A)**.73,Y=radius*Math.sign(B)*abs(B)**.776
  const rough=.064*sin(3*a+2*z)+.034*cos(9*a+3*z)+.018*sin(19*a-5*z)
  return [x+w*X,y+h*(Y-.178*X+.051*cos(5*a+z)),z+strength*rough]
 }
 for(const rows of [cavity,bank]){
  const dark=rows===cavity
  stone(48,rows.length-1,(a,i)=>contour(rows,i,a),dark?soot:obsidian,dark?.3:0,(_,i)=>rows[i][5])
 }

 // Angular slabs with a split rim, a slanting fracture face and short
 // recessed beds. Their bases enter the continuous rock beneath them.
 let slab=0
 function basalt(x,y,z,w,h,d,tilt,color,chip=false){
  const phase=++slab*2.394,a=cos(tilt),b=sin(tilt),slope=.213*sin(phase)
  const sections=chip?[[0,-1],[.91,-.611],[1,.363],[.763,.818],[0,.868]]:
   [[0,-1.21],[.82,-.964],[.937,-.634],[1,-.17],[.894,.028],
    [.967,.346],[.855,.606],[.708,.819],[.327,.841],[0,.877]]
  const squarish=t=>Math.sign(t)*abs(t)**.613
  stone(chip?10:20,sections.length-1,(angle,j)=>{
   const [r,f]=sections[j]
   const erosion=1+.114*cos(3*angle+phase)+.057*sin(5*angle+phase+f)+.049*sin(8*angle+f*2)
   const X=r*erosion*squarish(cos(angle))+.147*f*sin(phase)
   const Y=r*erosion*squarish(sin(angle))+.067*f*cos(phase)
   const face=f+slope*X-.128*Y+r*(.097*cos(4*angle+phase)+.041*sin(7*angle+phase))
   return [x+w*X*a-h*Y*b,y+w*X*b+h*Y*a,z+d*face]
  },color,0,([,,depth],j)=>.633+.253*min(1,max(-1,(depth-z)/d))+(j===4&&!chip?-.138:0))
 }
 for(const block of [
  [.22,-1.177,-.713,1.227,.893,.617,-.121,obsidian],
  [-.511,-.842,-.235,.85,.467,.525,.126,slate],
  [.943,-.895,-.218,.687,.519,.481,-.21,ash],
  [-.72,.516,-.238,.563,.278,.39,-.17,slate],
  [.402,.58,-.297,.852,.37,.531,-.113,obsidian],
  [.949,.19,-.075,.496,.399,.378,.476,slate],
  [-.622,.03,-.196,.233,.29,.238,-.496,ash],
  [-.386,.484,.031,.694,.137,.283,-.127,ash],
  [.347,.407,.065,.632,.137,.284,-.213,slate],
  [.561,.026,.077,.176,.334,.237,.317,obsidian],
  [-.794,-.327,.061,.497,.184,.223,.179,vein],
  [.529,-.407,.11,.471,.223,.335,.078,slate],
  [-.226,-.482,.149,.669,.198,.262,-.071,ash],
  [.157,-.294,.077,.342,.084,.176,.154,obsidian],
  [.921,-.139,.047,.283,.121,.38,-.362,vein]
 ])basalt(...block)
 // A scattering of broken, partially buried plates at the fracture edges.
 for(const [x,y,w,h,a] of [
  [-.687,.312,.163,.061,-.311],[-.698,.23,.112,.042,-.294],[-.391,.383,.173,.052,.053],
  [.237,.311,.143,.043,-.311],[.347,.262,.174,.041,-.167],[.629,.337,.115,.049,-.673],
  [.527,.179,.119,.053,.292],[.431,.051,.124,.057,1.017],[.473,-.096,.082,.056,.631],
  [-.638,-.234,.153,.061,.587],[-.466,-.189,.134,.071,-.278],[-.339,-.208,.095,.05,-.087],
  [-.127,-.259,.165,.049,.302],[.203,-.238,.123,.038,.07],[.263,-.327,.093,.054,-.384],
  [.622,-.315,.133,.081,-.264],[.757,-.248,.124,.069,.321]
 ]){
  const z=wall(x,y)
  if(Number.isFinite(z))basalt(x,y,z-.024,w,h,.117,a,slab%3?slate:vein,true)
 }

 // Each osculum turns back on itself into a shaded throat. The root
 // passes through the actual facet below, including on the tilted rock.
 function tube(x,y,height,radius,lean,shade,phase){
  const z=wall(x,y),slices=15
  const sections=[
   [-.34,0,.12],[-.15,.894,.19],[.047,.988,.34],[.317,.832,.53],
   [.598,.861,.68],[.874,.984,.87],[.988,.934,.965],[1,.784,1],
   [.939,.632,.49],[.67,.54,.187],[.481,0,.036]
  ]
  function sample(u,v){
   const [h,r]=sections[Math.round(v*10)],a=tau*u
   const rib=.937+.054*sin(7*a+phase)+.081*cos(3*a+phase+h*2)+.056*cos(5*h-2*a+phase)
   const dx=r*radius*(.95+.136*cos(5*h+phase))*rib*cos(a),dy=r*radius*rib*sin(a)
   const rise=height*h+.087*r*radius*sin(3*a+phase)
   return point(x+dx+lean*rise+.033*height*sin(PI*h),y+.741*rise+.672*dy,
    z+.672*rise-.741*dy)
  }
  const row=i=>Math.floor(i/(slices+1))
  add(closed(slices,10,sample),(_x,_y,_z,i)=>{
   const j=row(i),color=j>=8?[.271,.077,.037]:j===7?[.876,.399,.157]:shade
   return tint(color,1+.128*cos((i%(slices+1))/slices*tau*6+phase))
  },2.22,(_x,_y,_z,i)=>sections[row(i)][2])
 }
 for(const [i,args] of [
  [.374,-.361,.241,.047,-.411,honey],[.432,-.305,.322,.059,-.167,sponge],
  [.525,-.327,.269,.052,.186,sponge],[.59,-.363,.193,.039,.42,crimson],
  [.441,-.395,.173,.041,.037,crimson],[.538,-.418,.138,.029,.199,honey],
  [-.726,.283,.174,.039,-.36,crimson],[-.644,.271,.204,.043,-.126,sponge],
  [-.57,.266,.109,.024,.026,honey]
 ].entries())tube(...args,i*3.71)

 // Small encrusting calcareous shells. Their rough aperture, lower
 // plate and inner recess all use the same closed section.
 function crust(x,y,z,r,color){
  const levels=[[-1.09,0,.25],[-.13,1,.41],[.52,.798,.79],
   [.746,.487,1],[.51,.334,.591],[.377,0,.187]]
  add(closed(8,5,(u,v)=>{
   const [h,R]=levels[Math.round(v*5)],a=u*tau
   const size=r*R*(1+.115*sin(3*a+19*x)+.081*cos(4*a))
   return point(x+size*cos(a),y+size*sin(a),z+r*(h+.067*R*sin(2*a)))
  }),color,2.37,(_x,_y,_z,i)=>levels[Math.floor(i/9)][2])
 }
 for(const [x,y,angle] of [[.32,.244,1.2],[-.564,-.219,3.4],[.608,.044,.3],[-.129,.401,1.67]]){
  for(let i=0;i<6;i++){
   const a=angle+2.41*i,r=.029*Math.sqrt(i)
   const u=x+r*cos(a),v=y+r*sin(a)*.691
   crust(u,v,wall(u,v),.018+.006*cos(5.21*a),[.48,.406,.318])
  }
 }

 // One sea star lies over the lower sill. The central disc, five curling
 // rays and below-rock skirt share a continuous surface and raised spines.
 const levels=[[0,-.022,.21],[.59,-.018,.34],[.918,-.011,.46],[1,.002,.68],
  [.956,.013,.831],[.829,.021,.883],[.676,.026,.956],[.504,.03,1],
  [.323,.032,.97],[.145,.034,.941],[0,.035,.971]]
 function star(i,j){
  const [r,h]=levels[j],arm=Math.round(i/16)%5
  const q=(i+8)%16/8-1,span=.163+.837/Math.sqrt(1+59*q*q)
  const w=span*r*(.986+.108*sin(2.18*arm))
  const a=.51+tau*i/80+.177*sin(1.71*arm+1.92*w)*w
  const x=-.326+.139*w*cos(a),y=-.378+.139*w*sin(a)
  const top=wall(x,y)+h*(1-.447*w)
  return [x,y,top]
 }
 add(closed(80,10,(u,v)=>point(...star(Math.round(80*u),Math.round(10*v)))),
  (_x,_y,_z,i)=>tint(crimson,.843+.15*cos(i*1.784)+.142*sin(i*.81)),2.37,
  (_x,_y,_z,i)=>levels[Math.floor(i/81)][2])
 for(let i=0;i<5;i++)for(let j=4;j<=9;j++){
  const [x,y,z]=star(i*16,j)
  const r=.0045+.0011*cos(i+j*2.361)
  add(closed(6,3,(u,v)=>{
   const width=r*sin(PI*v)
   return point(x+width*cos(tau*u),y+width*sin(tau*u),z-r*cos(PI*v))
  }),[.862,.608,.387],2.37,(_x,_y,_z,k)=>.5+.16*Math.floor(k/7))
 }

 den(home,-2.37,.046,1.92,-5.82)
}
