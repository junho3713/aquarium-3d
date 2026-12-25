import {arcticShell,arcticHall} from './arctic-gallery.js'
import {microDisplay} from './micro-display.js'
import {shoreCase} from './shore-cases.js'
// In this file d is the positive distance into the building, measured
// from the end of the glass walk. Kelp and trench windows face each other.
const {PI}=Math
export function exterior(outer,trim){
 // Watertight return around the kelp tank, then the long polar pool.
 for(const [x,d,w,l] of [[17.39,18.94,11.88,11.87],[16.23,28.38,9.58,7.14]]){
  outer(x,-2.79,d,w,5.52,l)
  outer(x,6.08,d,w,.42,l)
 }
 outer(11.58,5.45,22.44,.26,1.58,19)
 // The trench tank projects south from the gallery. Drop to its lower
 // roof above the glass and close the return beside the polar aisle.
 outer(16.22,-2.79,9.66,9.56,5.52,6.91)
 outer(16.22,4.82,9.66,9.56,.46,6.91)
 outer(16.22,2.32,6.36,9.56,4.78,.25)
 for(const x of [11.58,20.86])outer(x,2.32,9.75,.24,4.78,6.99)
 outer(16.22,5.39,13.11,9.56,1.23,.23)
 outer(22.03,2.93,13.11,2.46,6.03,.23)
 for(let i=0;i<5;i++)outer(11.76+i*2.23,1.07,6.18,.208,7.84,.218,trim)
 for(const y of [.19,3.98,4.77])outer(16.22,y,6.154,9.53,.104,.21,trim)
 outer(22.03,2.93,24.75,2.42,6.03,.23)
 outer(20.9,2.93,28.32,.24,6.03,7.2)
 outer(16.22,2.93,31.82,9.5,6.03,.24)
 for(const x of [20.99,22.99])outer(x,1.58,12.96,.22,8.91,.23,trim)
 for(const y of [.19,4.77])outer(22.06,y,12.926,2.4,.104,.21,trim)
 outer(17.35,5.84,12.926,11.8,.104,.21,trim)
 // The high roof returns down to the lower ceiling above the existing
 // inter-gallery aisle, without a wall across its entrance.
 outer(32.31,-2.79,18.95,18.54,5.52,20.8)
 outer(32.31,7.39,18.95,18.54,.46,20.8)
 outer(41.43,3.6,18.95,.26,7.27,20.76)
 outer(23.19,6.68,18.95,.27,1.08,20.76)
 for(const side of [-1,1]){
  const d=18.95+side*10.26
  if(side<0)outer(32.31,3.58,d,18.54,7.27,.26)
  else{
   outer(24.16,3.58,d,2.24,7.27,.26)
   outer(34.975,3.58,d,13.21,7.27,.26)
   outer(26.825,5.36,d,3.09,3.73,.26)
  }
  outer(23.19,3.05,18.95+side*8.04,.27,6.23,4.55)
  for(let i=0;i<8;i++)if(side<0||i!==1)outer(23.43+i*2.535,2.07,d+side*.19,.21,10.5,.19,trim)
  for(const y of side<0?[.19,5.84,7.1]:[5.84,7.1])outer(32.31,y,d+side*.165,18.54,.104,.21,trim)
 }
 arcticShell(outer,trim)
}

export function galleries({k,panel,scene,sign,metal,ink,light}){
 const {V,rod}=k
 const seahorse=microDisplay({k,panel,scene,sign},1)
 const gold=[1,.768,.357],ice=[.525,.876,1.06],wood=[.336,.222,.147]
 // Three-dimensional door reveals. Trim stops where the next gallery
 // begins, even on the reverse approach through the high viewing room.
 function aisle(start,end,theme,next,en,prev,back,tall){
  const x=(end+start)/2,w=end-start,h=tall?5.88:4.48
  const floor=tall?start:8.09
  panel((floor+end)/2,-.082,18.95,end-floor,.164,3.16,ink,1)
  panel(x,(3.54+h)/2,18.95,w,h-3.54,3.18)
  for(const side of [-1,1]){
   const d=18.95+side*1.54
   const wall=!tall&&side>0?seahorse:panel
   wall(x,1.81,d,w,3.63,.16)
   for(const y of [.24,3.26])panel(x,y,d-side*.09,w,.043,.038,theme,3)
   for(let i=0;i<14;i++)wall(start+(i+.5)*w/14,1.75,d-side*.086,.037,2.91,.033,metal,4)
   panel(x,3.508,18.95+side*.87,w,.064,.054,theme,3)
   for(const edge of [start,end])panel(edge,1.75,d-side*.121,.083,3.53,.051,theme,3)
  }
  for(const edge of [start,end])panel(edge,3.13,18.95,.114,.83,2.95)
  const tint=tall?'#9bdfff':'#ffda84'
  sign(scene,start-.064,3.14,18.95,2.88,.758,next+'   ↑',en,tint,-PI/2)
  sign(scene,end+.064,3.14,18.95,2.88,.758,'↑   '+prev,back,'#80eddd',PI/2)
 }
 aisle(7.69,11.76,gold,'03  다시마 숲','K E L P   F O R E S T','02  열대 바다관','T R O P I C A L   S E A S',false)
 aisle(20.68,23.4,ice,'04  펭귄관','P E N G U I N   C O A S T','03  다시마 숲','K E L P   F O R E S T',true)
 panel(7.91,2.2,20.64,.56,4.4,.28)
 // The rear part of the reef wall is visible along the return path.
 seahorse(9.76,2.15,20.61,3.87,4.47,.24)
 panel(7.964,4.02,18.95,.54,.96,3.22)
 sign(scene,5.39,4.03,20.66,3.08,.62,'다시마 숲  ·  펭귄관  →','K E L P    /    P E N G U I N S','#ffda84')

 // The warm inlay and directional signs sit entirely outside the clear
 // opening. Facing this glass, the penguin room is on the visitor's left.
 const copper=[1,.59,.32]
 panel(16.22,.087,13.35,8.96,.179,.31)
 panel(16.22,.188,13.35,8.96,.041,.34,metal,4)
 panel(16.22,.089,13.519,8.96,.029,.033,copper,3)
 panel(16.22,5.14,13.27,8.96,1.44,.33)
 panel(16.22,4.419,13.35,8.96,.046,.31,metal,4)
 panel(16.22,4.477,13.456,8.96,.029,.034,copper,3)
 for(let i=0;i<45;i++)panel(11.76+8.92*(i+.5)/45,5.14,13.464,.092,1.22,.075,wood)
 for(const side of [-1,1]){
  panel(16.22+side*4.416,2.3,13.35,.092,4.25,.164,metal,4)
  panel(16.22+side*3.217,5.086,13.526,2.192,.562,.078)
 }
 panel(16.22,5.086,13.526,3.906,.861,.078)
 sign(scene,16.22,5.086,13.573,3.85,.817,'일본거미게 수조','J A P A N E S E    S P I D E R    C R A B','#ffab78',PI)
 sign(scene,19.437,5.086,13.573,2.156,.527,'←   펭귄관','P E N G U I N   C O A S T','#a0deff',PI)
 sign(scene,13.003,5.086,13.573,2.156,.527,'열대 바다관   →','T R O P I C A L   S E A S','#80eddd',PI)

 for(const [left,right,tint,cold] of [[11.76,20.68,gold,false],[23.4,30.25,ice,true]]){
  const x=(left+right)/2,w=right-left
  const width=cold?20:11.3,height=cold?7.15:5.76
  const start=18.95-width/2
  panel(x,-.082,18.95,w,.164,width,ink,1)
  panel(x,height+.095,18.95,w,.19,width+.22,ink,6)
  // Recessed uplights and benches at the ends of the polar gallery.
  if(cold)for(const side of [1]){
   const end=18.95-side*width/2
   panel(x,height/2,end-side*.03,w,height+.16,.195)
   for(let i=0;i<45;i++)panel(left+w*(i+.5)/45,height/2,end+side*.12,.104,height+.1,.165,metal,2)
   for(const y of [.17,height-.31])panel(x,y,end+side*.258,w,.035,.051,tint,3)
   for(const dx of [-1.61,1.61])panel(x+dx,.202,end+side*.39,.153,.403,.33,metal,4)
   for(let i=0;i<4;i++)panel(x,.427,end+side*(.277+.106*i),4.35,.064,.096,wood)
   for(let i=0;i<3;i++)panel(x,.616+i*.108,end+side*.247,4.35,.092,.058,wood)
  }
  for(let i=0;i<22;i++)panel(left+w*(i+.5)/22,height-.07,18.95,.096,.13,width-.07,cold?metal:wood,6)
  const lights=cold?7:4
  for(let i=0;i<lights;i++)panel(x,height-.163,start+.69+(width-1.38)*i/(lights-1),w,.026,.065,tint,3)
  for(const edge of cold?[left]:[left,right]){
   const length=width/2-1.44,n=cold?31:15
   for(const dir of [-1,1]){
    const d=18.95+dir*(width-length)/2,side=edge===left?1:-1
    const wall=!cold&&edge===right?shoreCase({k,panel,scene,sign},dir<0?'cuttlefish':'garden-eel'):panel
    wall(edge,height/2,d,.24,height+.1,length)
    for(let j=0;j<n;j++){
     const pos=d+(length-.27)*(j/(n-1)-.5)
     wall(edge+side*.145,height/2,pos,.082,height,.073,cold?metal:wood,4)
    }
    panel(edge+side*.21,.18,d,.031,.036,length-.04,tint,3)
   }
  }
  if(cold){
   panel(left,6.52,18.95,.24,1.43,3.05)
   arcticHall({panel,scene,sign,metal,ink,ice,wood})
   sign(scene,x,2.22,start+.25,4.3,.85,'다시마 숲   ·   해저 터널  →','K E L P    /    M A I N    T U N N E L','#aff1f5',PI)
  }
  // Suspended identifiers clear the full width of the panoramic windows.
  const at=cold?29.84:16.22,d=cold?18.95:22.38,signY=cold?6.32:4.54
  const rot=cold?-PI/2:0
  for(const dir of [-1,1]){
   const sx=at+(cold?0:dir*1.39),z=-d+(cold?dir*1.39:0)
   rod(V(sx,signY+.24,z),V(sx,height+.036,z),.016,metal,4)
  }
  panel(at,signY,d,cold?.089:3.8,.79,cold?3.8:.089)
  sign(scene,at-(cold?.051:0),signY,d-(cold?0:.051),3.75,.756,
   cold?'04    펭귄관':'03    다시마 숲',cold?'P E N G U I N    C O A S T':'K E L P    F O R E S T',cold?'#a0deff':'#ffda84',rot)
 }
 // Low sill and cap rails follow each window rather than crossing it.
 for(const [y,h,c,id] of [[.095,.212,ink,2],[.209,.052,metal,4],[.103,.027,light,3],[5.736,.186,ink,2],[5.59,.044,light,3]]){
  const offset=id===3?.176:0
  panel(16.22,y,24.443-offset,8.95,h,id===3?.031:.32,c,id)
  panel(30.24-offset,y+(y>5?1.39:0),18.95,id===3?.031:.32,h,20.06,c,id)
 }
}
