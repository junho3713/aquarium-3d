import {BoxGeometry,PlaneGeometry,TorusGeometry} from 'three'
import {cutSide} from './bloom-route.js'

// Coordinates are measured from the end of the tunnel, with d going
// north. Keep the opening shared by both rooms and their exterior walls.
export const otterDoor=-14.87,otterHalf=1.50
const center=-18.4,door=otterDoor,half=otterHalf
const near=31.5,pane=36.5,bay=(near+pane)/2
const {PI,sin,cos}=Math
const piling=[.237,.139,.079],cedar=[.411,.253,.129],oak=[.478,.336,.215]
const bronze=[.516,.351,.177],rope=[.536,.429,.282],dark=[.063,.059,.047]
const glow=[1.046,.769,.493],foam=[.549,.889,.881]

export function otterShell(outer,trim){
 // The low passage overlaps the foundations of both buildings. Only its
 // two cheeks extend to the floor, the back wall has a real door cut.
 outer(door,-2.786,29.21,3.54,5.507,4.8)
 outer(door,3.692,29.21,3.54,.444,4.8)
 for(const side of [-1,1]){
  outer(door+side*1.631,1.732,29.21,.262,3.59,4.792)
  for(const h of [.18,3.46])outer(door+side*1.805,h,29.21,.118,.109,4.56,trim)
 }
 outer(center,-2.795,38.25,12.58,5.532,14.1)
 outer(center,6.096,38.25,12.58,.408,14.1)
 outer(center,2.946,45.149,12.58,6.029,.267)
 for(const side of [-1,1]){
  const end=center+side*6.15
  if(side>0){
   cutSide(outer,end,.27,31.19,45.31,5.96)
   continue
  }
  outer(end,2.932,38.25,.27,6.034,14.096)
  for(let j=0;j<7;j++)outer(center+side*6.335,1.204,31.477+2.26*j,.165,9.65,.197,trim)
  for(const h of [.18,4.46,5.899])outer(center+side*6.35,h,38.25,.158,.111,14.08,trim)
 }
 for(let j=0;j<6;j++)outer(center+(j-2.5)*2.407,1.204,45.341,.208,9.65,.184,trim)
 for(const h of [.18,4.46,5.899])outer(center,h,45.348,12.58,.111,.184,trim)
 for(const [a,b] of [[center-6.29,door-half],[door+half,center+6.29]]){
  outer((a+b)/2,2.932,31.35,b-a,6.034,.268)
 }
 outer(door,4.706,31.35,3,2.472,.268)
}

export function otterGlass(k){
 k.add(new PlaneGeometry(12,5.52).translate(center,2.92,-pane),[.396,.742,.817],7)
}

// The staggered seams and the subtle changes of grain are fixed to the
// planks. A continuous dark layer directly under the boards closes gaps.
function decking(panel,x,w,start,end,n){
 const pitch=w/n,length=end-start
 panel(x,-.097,(start+end)/2,w,.188,length,dark,2)
 for(let j=0;j<n;j++){
  const at=x+(j+.5)*pitch-w/2
  const joint=start+length*(.5+.265*sin(2.48*j+.7))
  for(const [a,b] of [[start,joint],[joint,end]]){
   const tone=.786+.094*sin(j*9.231)+.053*cos(2.08*a+.816*j)
   panel(at,-.021,(a+b)/2,pitch-.006,.042,b-a-.007,oak.map(c=>c*tone),6)
  }
 }
}

// Two-piece wall with a solid header. The split is shared by the Amazon
// end wall and the south-facing return of the new viewing room.
function reveal(panel,lo,hi,d,side,height){
 for(const [a,b] of [[lo,door-half],[door+half,hi]]){
  const w=b-a
  panel((a+b)/2,height*.5,d-side*.046,w,height+.1,.159,dark)
  const n=Math.round(w/.182)
  for(let i=0;i<n;i++)panel(a+w*(i+.5)/n,height*.5,d+side*.067,w/n-.019,height,.097,i%3===1?cedar:piling,6)
  panel((a+b)/2,.139,d+side*.125,w,.175,.099,bronze,4)
  panel((a+b)/2,.24,d+side*.163,w,.023,.029,glow,3)
 }
 panel(door,(height+3.451)/2,d-side*.046,3.06,height-3.349,.172,dark)
 for(let i=-8;i<=8;i++)panel(door+i*.175,(height+3.528)/2,d+side*.069,.147,height-3.528,.087,cedar,6)
 panel(door,3.088,d+side*.118,3.095,.798,.148,piling,6)
 panel(door,2.676,d+side*.131,3.098,.041,.159,bronze,4)
 for(const sign of [-1,1]){
  panel(door+sign*1.485,1.746,d+side*.113,.155,3.502,.191,bronze,4)
  panel(door+sign*1.39,1.753,d+side*.094,.027,3.378,.063,glow,3)
 }
}

function passage({panel,scene,sign}){
 const start=26.962,d=(start+near)/2,len=near-start
 decking(panel,door,3,start,near,15)
 panel(door,3.483,d,3.09,.163,len+.068,dark)
 for(let j=0;j<12;j++)panel(door,3.329,start+len*(j+.5)/12,3,.158,.111,cedar,6)
 for(const side of [-1,1]){
  const x=door+side*1.515
  panel(x,1.707,d,.098,3.463,len+.037,dark)
  for(let j=0;j<14;j++)panel(x-side*.073,(j+.5)*.242,d,.091,.232,len,j%4===2?cedar:piling,6)
  for(const y of [.151,3.069]){
   panel(x-side*.139,y,d,.118,.089,len,bronze,4)
   panel(x-side*.165,y+.062,d,.047,.034,len,glow,3)
  }
  panel(door+side*1.018,3.236,d,.068,.04,len,glow,3)
 }
 reveal(panel,-17.82,-11.714,26.95,-1,6.067)
 reveal(panel,center-6,center+6,near,1,5.797)
 sign(scene,door,3.088,26.746,2.941,.729,'08  해달 만  ↑','S E A    O T T E R    C O V E','#ffda99')
 sign(scene,door,3.088,near+.204,2.941,.729,'↑  07  아마존 침수림','A M A Z O N    F L O O D E D    F O R E S T','#a6efc8',PI)
}

// Douglas-fir posts with metal shoes, rope collars and knee braces.
function post(k,panel,x,d,direction){
 const {V,add,rod}=k
 rod(V(x,.018,-d),V(x,5.598,-d),.122,piling,6,.109,14)
 rod(V(x,0,-d),V(x,.221,-d),.141,bronze,4,.141,14)
 for(const h of [.927,4.446]){
  for(let j=0;j<4;j++)add(new TorusGeometry(.126,.018,5,16).rotateX(PI/2).translate(x,h+j*.036,-d),rope,6)
 }
 panel(x,5.37,d,.348,.277,.333,cedar,6)
 const brace=new BoxGeometry(1.309,.159,.184).rotateZ(direction*PI/4)
 add(brace.translate(x+direction*.493,4.958,-d),cedar,6)
}

function boardwalk({k,panel,metal}){
 decking(panel,center,12,near,pane,56)
 panel(center,5.812,bay,12.04,.231,5.105,dark,6)
 for(let j=0;j<43;j++){
  const x=center+(j-21)*.276
  panel(x,5.653,bay,.248,.12,5.024,j%5===0?cedar:piling,6)
 }
 for(let j=0;j<5;j++){
  const d=31.966+j*1.017
  panel(center,5.489,d,11.901,.221,.187,oak,6)
  panel(center,5.401,d+.108,11.797,.044,.034,bronze,4)
  if(j%2===0)for(const side of [-1,1])if(side<0||j!==2)post(k,panel,center+side*5.735,d,-side)
 }
 for(const side of [-1,1]){
  const x=center+6*side
  if(side>0){
   cutSide(panel,x,.134,31.48,36.53,5.83,dark)
   for(let j=0;j<22;j++){
    const d=bay+(j-10.5)*.223,h=d>33.1&&d<35.99?3.34:0
    panel(x-.092,2.839+h*.5,d,.091,5.701-h,.207,j%4===1?cedar:piling,6)
   }
   continue
  }
  panel(x,2.864,bay,.134,5.901,5.043,dark)
  for(let j=0;j<22;j++)panel(x-side*.092,2.839,bay+(j-10.5)*.223,.091,5.701,.207,j%4===1?cedar:piling,6)
  for(const y of [.169,4.844]){
   panel(x-side*.223,y,bay,.083,.161,4.965,bronze,4)
   panel(x-side*.227,y+.092,bay,.052,.031,4.957,glow,3)
  }
 }
 for(const d of [32.43,35.52]){
  panel(center,5.579,d,11.467,.069,.232,metal,4)
  panel(center,5.541,d,11.412,.039,.113,glow,3)
 }
 // Recess a long bench into the south wall beyond the clear walkway.
 const x=-20.39
 for(const side of [-1,1]){
  panel(x+side*1.889,.218,31.847,.147,.43,.308,metal,4)
  panel(x+side*1.889,.063,31.847,.193,.127,.372,bronze,4)
 }
 for(let j=0;j<4;j++)panel(x,.446,31.703+j*.099,4.931,.073,.09,cedar,6)
 for(let j=0;j<3;j++)panel(x,.625+j*.106,31.697-.01*j,4.931,.098,.049,oak,6)
 panel(x,.281,31.745,4.821,.042,.028,glow,3)
}

export function otterHall(context){
 const {panel,scene,sign,metal}=context
 passage(context)
 boardwalk(context)
 panel(center,.066,pane,12.063,.149,.285,dark)
 panel(center,.145,pane,12.063,.047,.318,bronze,4)
 panel(center,.091,pane-.151,12,.024,.042,foam,3)
 panel(center,5.71,pane,12.057,.298,.286,piling,6)
 panel(center,5.591,pane,12.068,.082,.324,bronze,4)
 panel(center,5.583,pane-.169,11.988,.036,.039,foam,3)
 for(const side of [-1,1]){
  // A short brass water gauge on the jambs, level with the live surface.
  const x=center+5.904*side
  panel(x,2.871,pane,.196,5.454,.297,metal,4)
  for(let j=-3;j<=3;j++)panel(x,1.273+.1*j,pane-.158,j===0?.183:.074,.014,.024,j===0?foam:glow,3)
  panel(center+side*1.481,5.421,pane-.351,.041,.563,.041,bronze,4)
 }
 panel(center,4.868,pane-.351,3.861,.804,.096,bronze,4)
 sign(scene,center,4.868,pane-.408,3.803,.761,'08    해달 만','S E A    O T T E R    C O V E','#ffda99')
 sign(scene,-20.39,2.189,near+.137,3.686,.725,'←  아마존 침수림  ·  해저 터널','A M A Z O N    /    M A I N    T U N N E L','#a6efc8',PI)
}
