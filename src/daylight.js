// Dusk and night are the two existing light channels. Keeping their
// sum at or below one leaves the remaining energy for the day sky.
export const dayLength=240
const keys=[
 [0,.56,.36],[26,.39,0],[64,0,0],[111,0,0],[151,1,0],
 [187,0,1],[210,0,1],[dayLength,.56,.36]
]
export function lightingAt(time,out){
 const t=time-dayLength*Math.floor(time/dayLength)
 let i=1
 while(t>keys[i][0])i++
 const a=keys[i-1],b=keys[i],f=(t-a[0])/(b[0]-a[0])
 const u=f*f*(3-2*f)
 return out.set(a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u)
}
