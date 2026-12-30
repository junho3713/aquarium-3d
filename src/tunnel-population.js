import {C,zoneIndex} from './course.js'
import {selectSchool} from './tunnel-schools.js'

// These are travelling groups. The dedicated portrait, hunt and bait
// windows are stocked separately. Numbers refer to fish, not draw calls.
const jack='jack',silver='mackerel',bar='damsel',orange='anthias'
const blue='blue-tang',gold='snapper',yellow='butterfly'
const flame='flame',stripe='copperband'
const habitats=[
 // Middle water, then the schools just beyond the rail on either side.
 [[blue,orange,gold,bar,yellow,blue], [yellow,bar,blue,orange]],
 [[silver,bar,gold,blue,jack,orange], [bar,blue,yellow,gold]],
 [[gold,blue,bar,silver,yellow,orange], [yellow,orange,blue,bar]],
 [[silver,blue,jack,gold,silver,bar], [blue,bar,gold,orange]],
 [[blue,silver,bar,orange,gold,jack], [orange,yellow,bar,blue]]
]

// Preserve the random draws for the reef and all the routes that follow.
// Every replacement samples a full original ribbon, including both ends.
export function stockPasses(gather,{range,pick,rnd},seed){
 const companions=[]
 for(const side of [-1,1]){
  const slots=[0,0,0,0,0]
  for(let j=0;j<30;j++){
   const s=(j+.45)*C/30+(side>0?2.86:0)
   const zone=zoneIndex(s),[middle,bank]=habitats[zone]
   const k=slots[zone]+++(side>0?3:0)
   const mid=gather(40,s,side*range(4.76,6.4),range(2.45,4.47),
     pick([-1,1])*range(.52,.81),range(.245,.382),range(3.11,4.93),1.02,.79,.18)
   const species=middle[k%middle.length]
   // Split off evenly spaced ranks before thinning. The smaller group
   // travels the other way at a different depth with its own phase.
   // Using the spare ranks keeps all later random seeds unchanged.
   const neighbour=[stripe,orange,flame,blue,bar,yellow][(k+2*zone)%6]
   const accent=neighbour===species?flame:neighbour
   const offset=j%5
   const small={...mid,s0:s+3.3,x0:side*(4.19+.38*Math.sin(j)),
    y0:1.84+.51*Math.cos(k*2.4),phase:mid.phase+2.38,speed:-mid.speed*.77,
    members:mid.members.filter((_,i)=>i%5===offset)}
   mid.members=mid.members.filter((_,i)=>i%5!==offset)
   // Two places on each of 60 ribbons go to the 120 local reef fish.
   selectSchool(small,accent,small.members.length-2,false,seed)
   companions.push(small)
   const n=species===jack?15:species===yellow?9:species===blue?14:20+(j%3)
   selectSchool(mid,species,n,false,seed)
   const near=gather(14,s+4.2,side*3.74,range(1.35,2.91),
     pick([-1,1])*range(.43,.75),range(.43,.648),3.29,.59,.73,.99)
   const front=bank[(k+zone)%bank.length]
   selectSchool(near,front,front===yellow?5+j%3:8+j%3,false,seed)
   const low=gather(17,s+2.19,side*3.43,range(.02,.85),
     pick([-1,1])*range(.29,.47),range(.209,.354),2.58,.46,.48,.59)
   const bottom=(k+zone)%5===0?yellow:(k+zone)%2?orange:bar
   if(bottom===yellow)low.y0+=.78
   selectSchool(low,bottom,bottom===yellow?6:11,false,seed)
  }
 }
 // Leave long, fast silver ribbons in open water. Smaller coloured
 // groups pass between them across the skylights, out of phase.
 const crown=[blue,gold,silver,bar,jack,blue,silver,gold,bar,silver,blue,
   jack,silver,gold,silver,blue,jack,bar,gold,silver,jack,blue,gold]
 for(const [k,kind] of crown.entries()){
  const over=gather(47,C*(k+.81)/crown.length,0,5.23+1.57*rnd(),pick([-1,1])*range(.74,.92),
   range(.275,.439),4.16,.69,.74,k%3?.26:.91,true)
  selectSchool(over,kind,kind===blue?13:kind===jack?19:kind===silver?29:22,false,seed)
 }
 selectSchool(gather(57,85,-9.81,1.26,.57,.34,5.43,1.67,.97,.69),jack,23)
 selectSchool(gather(43,7,-4.29,1.05,-.43,.27,3.71,.6,.54,.28),bar,22,false,seed)
 const crossing=gather(74,12.36,0,5.57,-.37,.328,3.5,.81,.55,.44,true)
 crossing.crossing=true
 selectSchool(crossing,silver,32,false,seed)
 // Keep large prey within reach throughout the megalodon's outer loop.
 for(let j=0;j<20;j++){
  const far=gather(13,C/20*j,-11.55,3.14+.88*Math.sin(j),j%2?.55:-.57,.68,5.2,1.37,1.11,.81)
  selectSchool(far,jack,7+j%3)
 }
 return companions
}
