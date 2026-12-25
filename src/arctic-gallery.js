import {cutSide} from './bloom-route.js'

// The end bay of the Antarctic hall opens to the Arctic through a
// short, lower corridor. Keep floors, lintels and roof transitions solid.
const mid=28.76,door=26.825
export function arcticShell(outer,trim){
 outer(door,-2.79,30.55,3.51,5.52,3.04)
 outer(door,3.83,30.55,3.51,.31,3.21)
 for(const x of [25.16,28.49])outer(x,1.87,30.55,.24,3.81,3.11)
 outer(mid,-2.79,39.03,14.62,5.52,14.57)
 outer(mid,6.4,39.03,14.62,.42,14.57)
 outer(mid,3.1,46.18,14.62,6.32,.26)
 for(const x of [21.55,35.97]){
  if(x<30){
   cutSide(outer,x,.23,31.745,46.315,6.26)
   continue
  }
  outer(x,3.1,39.03,.23,6.32,14.57)
  for(let j=0;j<6;j++)outer(x+(x>30?.163:-.163),1.83,32.19+2.728*j,.174,9.3,.198,trim)
 }
 for(const h of [.24,4.41,6.22])outer(mid,h,46.348,14.62,.119,.147,trim)
 for(const [x,w] of [[23.365,3.83],[32.22,7.7]])outer(x,3.12,31.867,w,6.39,.21)
 outer(door,4.92,31.867,3.09,2.94,.21)
}

export function arcticHall({panel,scene,sign,metal,ink,ice,wood}){
 const peach=[1.08,.742,.493],sea=[.427,.939,.937]
 // Cut all the way through both faces, leaving a rounded light reveal.
 for(const [x,w] of [[24.34,1.88],[29.31,1.88]]){
  panel(x,3.58,28.98,w,7.18,.196)
  for(let i=0;i<13;i++)panel(x+w*((i+.5)/13-.5),3.54,28.83,.087,7.12,.073,metal,4)
 }
 panel(door,5.31,28.98,3.09,3.71,.196)
 panel(door,-.082,30.485,3.09,.164,3.07,ink,1)
 panel(door,3.58,30.485,3.1,.29,3.13,ink,6)
 for(const side of [-1,1]){
  const x=door+side*1.543
  panel(x,1.72,30.51,.139,3.58,3.15)
  for(let i=0;i<18;i++)panel(x-side*.084,1.65,28.96+.178*i,.085,3.2,.063,metal,4)
  for(const h of [.136,3.19])panel(x-side*.139,h,30.485,.037,.038,3.03,sea,3)
  panel(door+side*1.091,3.398,30.485,.058,.054,3.04,sea,3)
  for(const d of [28.81,32.178])panel(x-side*.094,1.686,d,.078,3.34,.065,sea,3)
 }
 for(const d of [28.823,32.14])panel(door,3.112,d,3.09,.675,.128)
 sign(scene,door,3.112,28.749,2.98,.637,'05  북극 물범관  ↑','A R C T I C   S E A L S','#8ef8ee')
 sign(scene,door,3.112,32.218,2.98,.637,'↑  04  펭귄관','P E N G U I N   C O A S T','#b3d9ff',Math.PI)
 // Full-width uninterrupted viewing pane and a shallow timber soffit.
 panel(mid,-.082,34.62,14.12,.164,5.2,ink,1)
 panel(mid,6.14,34.62,14.12,.16,5.31,ink,6)
 panel(mid,.085,37.255,14.18,.175,.29)
 panel(mid,.177,37.255,14.18,.033,.313,metal,4)
 panel(mid,.093,37.075,14.16,.034,.028,sea,3)
 panel(mid,5.95,37.25,14.17,.235,.278)
 panel(mid,5.857,37.071,14.16,.042,.028,ice,3)
 for(let i=0;i<62;i++){
  const x=21.7+(i+.5)*14.12/62
  panel(x,5.995,34.583,.116,.151,5.07,wood,6)
  if(i%9===6)panel(x,5.89,34.66,.055,.036,4.31,peach,3)
 }
 for(const x of [21.71,35.81]){
  if(x<30){
   cutSide(panel,x,.094,31.99,37.175,6.1)
   for(let i=0;i<31;i++){
    const d=32.111+i*.164,h=d>33.15&&d<35.96?3.34:0
    panel(x+.08,3.02+h*.5,d,.106,6.1-h,.073,metal,4)
   }
   continue
  }
  panel(x,3.01,34.577,.094,6.2,5.17)
  for(let i=0;i<31;i++)panel(x+(x>30?-.08:.08),2.981,32.111+i*.164,.106,6.1,.073,metal,4)
 }
 for(const [x,w] of [[23.49,3.58],[32.095,7.45]]){
  panel(x,3,32.013,w,6.15,.143)
  panel(x,.161,32.107,w,.045,.034,peach,3)
  // Recessed seating is outside the walking limits.
  for(const dx of [-1.041,1.041])panel(x+dx,.208,32.27,.175,.414,.316,metal,4)
  for(let i=0;i<4;i++)panel(x,.427,32.172+i*.109,2.89,.069,.102,wood)
  for(let i=0;i<3;i++)panel(x,.622+i*.127,32.136,2.89,.1,.055,wood)
 }
 panel(door,4.784,32.013,3.09,2.7,.143)
 panel(mid,5.43,36.944,4.062,.774,.091)
 for(const side of [-1,1])panel(mid+side*1.55,5.88,36.944,.041,.36,.04,metal,4)
 sign(scene,mid,5.43,36.89,4.03,.729,'05   북극 물범관','R I N G E D    S E A L S','#98ece5')
 sign(scene,32.08,2.136,32.107,3.71,.78,'펭귄관  ·  해저 터널  →','P E N G U I N S    /    T U N N E L','#aff1f5',Math.PI)
}
