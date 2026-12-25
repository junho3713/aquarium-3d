import {BoxGeometry,PlaneGeometry} from 'three'
import {otterDoor,otterHalf} from './otter-gallery.js'
import {microDisplay} from './micro-display.js'

const {PI,cos,sin}=Math
const axis=18.95,windowX=-17.8,wall=-11.75
const bronze=[.516,.287,.114],teak=[.331,.179,.085],cedar=[.449,.274,.139]
const honey=[1.03,.731,.376],jade=[.491,.921,.703],black=[.071,.063,.047]

// Positive d is measured from the end of the connecting tunnel. The
// eastern return overlaps the tropical structure and steps up above it.
export function riverShell(outer,trim){
 const x=-18.78,w=14.6
 outer(x,-2.798,axis,w,5.537,16.58)
 outer(x,6.36,axis,w,.42,16.58)
 outer(-25.946,3.05,axis,.268,6.25,16.57)
 outer(-11.59,5.59,axis,.24,1.27,16.55)
 for(const side of [-1,1]){
  const d=axis+8.149*side
  const spans=side<0?[[x-w/2,x+w/2]]:[[x-w/2,otterDoor-otterHalf],[otterDoor+otterHalf,x+w/2]]
  for(const [a,b] of spans){
   outer((a+b)/2,3.063,d,b-a,6.24,.27)
   outer((a+b)/2,.19,d+.192*side,b-a,.11,.207,trim)
  }
  if(side>0)outer(otterDoor,4.821,d,2*otterHalf,2.724,.27)
  // Continue the pier spacing, cap and base courses of the existing wing.
  for(let j=0;j<7;j++){
   const at=-25.843+2.335*j
   if(side<0||Math.abs(at-otterDoor)>otterHalf+.094)outer(at,1.26,d+.188*side,.188,9.77,.156,trim)
  }
  for(const y of [4.77,6.145])outer(x,y,d+.192*side,w,.11,.207,trim)
 }
 for(let j=0;j<8;j++)outer(-26.129,1.26,10.989+j*2.273,.172,9.77,.211,trim)
 for(const y of [.19,4.77,6.145])outer(-26.145,y,axis,.193,.11,16.56,trim)
}

// Added alongside the other panes, after the opaque geometry is batched.
export function riverGlass(k){
 const pane=new PlaneGeometry(16,5.75).rotateY(PI/2)
 k.add(pane.translate(windowX,3.033,-axis),[.389,.671,.504],7)
}

// A ruled strip with square ends. The kit batches these with the walls.
// Section normals keep the polished inlay continuous around each bend.
function sweep(k,steps,depth,thick,tint,finish,section){
 const g=new BoxGeometry(1,1,1,steps,1,1),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const u=p.getX(i)+.5,h=p.getY(i)*thick,b=p.getZ(i)*depth
  const [x,y,d]=section(u,h,b)
  p.setXYZ(i,x,y,-d)
 }
 g.computeVertexNormals()
 k.add(g,tint,finish)
}

function approach({k,panel,scene,sign,ink}){
 const nudibranch=microDisplay({k,panel,scene,sign},-1)
 // The foyer floor extends past the jamb; start this slab at its edge.
 const x=-9.725
 panel(-9.92,-.082,axis,3.66,.164,3.19,ink,1)
 panel(x,4.016,axis,4.05,.972,3.17,ink,6)
 panel(-7.91,2.21,20.64,.56,4.42,.28)
 nudibranch(-9.76,2.15,20.63,3.88,4.47,.23)
 panel(-7.964,4.02,axis,.54,.96,3.22)
 for(const side of [-1,1]){
  const d=axis+1.544*side
  const lining=side>0?nudibranch:panel
  lining(x,1.805,d,4.05,3.643,.164,black)
  for(let j=0;j<19;j++){
   const at=-7.785-j*.215
   lining(at,1.753,d-.092*side,.099,3.47,.062,j%4===0?cedar:teak,6)
   if(j%6===0){
    lining(at,1.79,d-.129*side,.065,3.44,.056,bronze,4)
    lining(at,1.79,d-.163*side,.019,3.396,.018,honey,3)
   }
  }
  panel(x,.144,d-.131*side,4.065,.202,.064,bronze,4)
  panel(x,.256,d-.153*side,4.062,.025,.031,jade,3)
  panel(x,3.489,axis+1.08*side,4.045,.081,.143,bronze,4)
  panel(x,3.44,axis+1.08*side,4.043,.031,.069,honey,3)
  // Inlaid guide rails connect the rear of the island to the new bay.
  panel(-8.03,.002,axis+.89*side,10.34,.004,.043,[.768,.653,.33],3)
 }
 for(let j=0;j<13;j++)panel(-7.855-j*.308,3.466,axis,.119,.143,1.971,j%2===0?cedar:teak,6)
 for(const edge of [-7.69,wall]){
  panel(edge,3.092,axis,.167,.831,2.971)
  panel(edge,2.653,axis,.197,.055,2.961,bronze,4)
 }
 sign(scene,-7.597,3.092,axis,2.935,.776,'07  아마존 침수림  ↑','A M A Z O N    F L O O D E D    F O R E S T','#ffda91',PI/2)
 sign(scene,wall-.095,3.092,axis,2.935,.776,'↑  02  열대 바다관','T R O P I C A L    S E A S','#80eddd',-PI/2)
 sign(scene,-5.39,4.03,20.66,3.08,.62,'←  아마존 침수림','A M A Z O N    F L O O D E D    F O R E S T','#ffda91')
}

// Curved laminated rafters return into the wall behind the visitors.
// Let the depth of the timber vary with distance down the room.
function canopy(k,panel){
 for(let j=0;j<53;j++){
  const d=axis+(j-26)*.298
  const drop=.104+.073*sin(.94*d)+.034*sin(1.922*d)
  const lamp=j%8===2
  function arch(u,h,b){
   const t=Math.max(0,1.25*u-.25)
   const a=Math.min(1,u*5)*PI/2
   const x=-12.746+(.793+h)*cos(a)-4.916*t
   const y=4.964+(.793+h)*sin(a)+t*.088-drop*sin(PI*t)
   return [x,y,d+b]
  }
  sweep(k,15,.119,.173,lamp?bronze:j%3===1?cedar:teak,lamp?4:6,arch)
  if(lamp)sweep(k,15,.046,.021,honey,3,(u,h,b)=>arch(u,h-.093,b))
  panel(-17.65,5.923,d,.107,.41,.119,bronze,4)
  if(Math.abs(d-axis)>1.6){
   panel(-11.93,2.482,d,.174,5.008,.11,j%3===1?cedar:teak,6)
   panel(-11.935,4.876,d,.217,.077,.129,bronze,4)
  }else panel(-11.941,4.631,d,.161,.691,.11,teak,6)
 }
}

function seating(panel,d){
 // The outermost edge of each seat is still behind the walkable floor.
 for(const side of [-1,1]){
  const at=d+1.323*side
  panel(-12.082,.224,at,.339,.425,.074,bronze,4)
  panel(-12.125,.041,at,.341,.078,.154,black)
 }
 panel(-12.019,.292,d,.117,.149,3.46,black)
 panel(-12.088,.24,d,.038,.03,3.426,honey,3)
 for(let j=0;j<4;j++)panel(-11.981-j*.094,.441,d,.087,.064,3.761,j%2?cedar:teak,6)
 for(let j=0;j<3;j++)panel(-12.031+j*.016,.618+j*.111,d,.056,.096,3.761,j%2?teak:cedar,6)
}

function endWall(k,panel,side){
 const d=axis+side*8,x=(windowX+wall)/2
 panel(x,3.015,d+side*.055,6.112,6.21,.195,black)
 // Set bronze contours into the timber as a single flowing line that
 // branches and rejoins across each end wall. Keep the glass clear.
 for(let j=0;j<36;j++)panel(x+(j-17.5)*.165,3,d-.081*side,.137,6.05,.093,j%5===3?cedar:teak,6)
 for(let j=-3;j<=3;j++){
  const main=j===0
  sweep(k,30,.036,main?.031:.019,main?jade:bronze,main?3:4,(t,h,b)=>{
   const wave=sin(PI*t)
   const flow=.469*sin(2*PI*t+.53*side)-.142*sin(4*PI*t)
   const height=2.48+wave*(flow+j*(.159+.089*sin(3*PI*t-.17)))
   return [-17.531+5.534*t,height+h,d-side*(main?.16:.149)+b]
  })
 }
 for(const y of [.168,5.321]){
  panel(x,y,d-.155*side,5.938,.112,.061,bronze,4)
  panel(x,y+.029,d-.191*side,5.935,.021,.019,honey,3)
 }
}

export function riverHall({k,panel,scene,sign,metal,ink,light}){
 approach({k,panel,scene,sign,ink})
 const mid=(windowX+wall)/2
 panel(mid,-.082,axis,6.05,.164,16.024,ink,1)
 panel(mid,6.081,axis,6.07,.171,16.086,black,6)
 panel(wall,4.763,axis,.231,2.649,3.152)
 panel(-11.909,4.271,axis,.216,.097,3.257,bronze,4)
 for(const side of [-1,1]){
  const d=axis+side*4.755
  panel(wall,3.01,d,.222,6.182,6.544)
  panel(-11.987,.104,d,.126,.219,6.413,black)
  panel(-12.056,.157,d,.037,.027,6.398,jade,3)
  seating(panel,d)
  // otterHall supplies the opposite wall and the timber door surround.
  if(side<0)endWall(k,panel,side)
 }
 canopy(k,panel)

 // Uninterrupted acrylic between two narrow stanchions. A short gauge
 // marks the water level at the ends, never across the viewing surface.
 panel(windowX,.072,axis,.315,.163,16.029)
 panel(windowX,.161,axis,.338,.038,16.016,bronze,4)
 panel(windowX+.17,.092,axis,.037,.029,15.9,jade,3)
 panel(windowX,5.957,axis,.286,.279,16.064)
 panel(windowX,5.839,axis,.302,.074,16.024,bronze,4)
 panel(windowX+.157,5.86,axis,.032,.029,15.984,honey,3)
 for(const side of [-1,1]){
  const d=axis+side*7.882
  panel(windowX,2.974,d,.311,5.791,.25,metal,4)
  panel(windowX+.161,2.98,d,.061,5.764,.22,bronze,4)
  for(let j=-3;j<=3;j++)panel(windowX+.196,2.48+j*.1,d,.017,.013,j===0?.211:.082,j===0?light:honey,3)
 }
 const labelX=windowX+.409
 for(const side of [-1,1])panel(labelX,5.804,axis+side*1.747,.053,.548,.061,bronze,4)
 panel(labelX,5.139,axis,.108,.878,4.675,bronze,4)
 sign(scene,labelX+.061,5.139,axis,4.618,.828,'07    아마존 침수림','A M A Z O N    F L O O D E D    F O R E S T','#ffda91',PI/2)
}
