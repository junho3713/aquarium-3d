const {PI,sin,cos,max,exp}=Math
const turn=2*PI
export const ease=u=>u<0?0:u>1?1:u*u*(3-2*u)
const pulse=(t,a,b,c,d)=>ease((t-a)/(b-a))-ease((t-c)/(d-c))
export const blink=(time,period)=>exp(-((time%period-period*.53)**2)/.006)

// Positions and poses for the seal at the pane. The seal can tread water
// upright, look out through the window, then lift just its nose for air.
// Seconds, x, height, depth, unwrapped heading, pitch, roll, effort.
export const breathPeriod=32
export const leadSize=1.32,leadSeed=.093
// Raise the viewpoint just above the water before the head emerges.
const surface=t=>pulse(t%breathPeriod,3.41,6.75,9.15,12.48)
export const sealLift=t=>.605+.492*surface(t)
const keys=[
 [0,27.82,1.29,38.78,-1.06,.23,-.21,.36],
 [1.33,28.22,1.46,38.29,-1.41,.117,.06,.16],
 [2.61,28.31,1.49,38.21,-1.57,.036,.19,.038],
 [4.2,28.39,1.42,38.24,-1.84,.175,-.32,.058],
 [5.44,28.31,1.48,38.33,-1.63,.779,.126,.21],
 [6.58,28.25,1.88,38.49,-1.31,1.28,.782,.14],
 [7.1,28.26,2.012,38.55,-1.12,1.39,1.031,.061],
 [8.04,28.32,1.99,38.57,-1.078,1.348,1.148,.046],
 [8.85,28.4,2.03,38.53,-.954,1.316,1.081,.067],
 [9.58,28.55,1.85,38.52,-.62,.79,.801,.29],
 [10.52,29.06,1.47,38.48,-.096,-.497,.448,.68],
 [12.18,30.81,.863,38.38,-.033,-.081,.076,.56],
 [13.95,32.75,1.18,38.42,.082,.217,-.196,.46],
 [15.48,33.78,1.55,38.94,1.41,.054,-.474,.82],
 [16.82,33.12,1.25,39.29,3.032,-.378,-.37,.78],
 [19.22,30.26,.942,39.1,3.248,.134,.062,.29],
 [21.68,27.46,1.245,38.75,3.254,.089,.41,.51],
 [24.43,24.88,1.69,38.49,3.138,.014,.081,.28],
 [25.73,23.96,1.461,38.898,1.855,-.431,.427,.81],
 [27.2,24.62,.914,39.29,.091,-.138,.34,.64],
 [30,27.01,1.046,39.106,-.171,.114,-.028,.327],
 [31.12,27.537,1.152,38.967,-.476,.16,-.124,.421],
 [breathPeriod,27.82,1.29,38.78,-1.06,.23,-.21,.36]
]
// Precompute periodic cubic coefficients for all seven channels. Use a
// monotone slope at the turnarounds to keep the paws clear of the glass.
const spans=keys.slice(0,-1).map((a,i)=>{
 const b=keys[i+1],p=keys[i-1]||keys.at(-2),q=keys[i+2]||keys[1]
 const dt=b[0]-a[0],prev=(a[0]-p[0]+breathPeriod)%breathPeriod,next=(q[0]-b[0]+breathPeriod)%breathPeriod
 const tangent=(x,y)=>x*y<=0?0:2*x*y/(x+y)
 const terms=a.map((v,j)=>{
  const d=b[j]-v,m=dt*tangent((v-p[j])/prev,d/dt),n=dt*tangent(d/dt,(q[j]-b[j])/next)
  return [v,m,3*d-2*m-n,m+n-2*d]
 })
 return {at:a[0],end:b[0],dt,terms}
})

export function frontSeal(t,out){
 const phase=t%breathPeriod
 const {at,dt,terms}=spans.find(k=>phase<k.end)
 const u=(phase-at)/dt
 for(let i=1;i<8;i++){
  const [v,m,b,c]=terms[i]
  out[i]=v+u*(m+u*(b+u*c))
 }
 // The two headlands vary independently between breaths. Hold the
 // offsets steady through the turns, clearing the feeding lane at 20.4 s.
 const cycle=Math.floor(t/breathPeriod)
 const east=pulse(phase,10.52,14.2,16.82,19.17)
 const west=pulse(phase,21.68,24.43,27.2,30.4)
 out[1]+=.46*east*sin(cycle*2.36+.81*sin(1.34*cycle))
  -.688*west*sin(cycle*1.851+.79*sin(2.19*cycle))
 out[2]+=.156*(east+west)*sin(2.13*cycle+phase*.69)
 out[3]-=.134*(east+west)*(1+sin(1.72*cycle+.53))
 const [,slope,b,c]=terms[4]
 const rate=(slope+u*(2*b+u*3*c))/dt
 out[8]=-.91*Math.tanh(.867*rate)
 out[9]=.22*sin(phase*turn/4)+.48*pulse(phase,2.1,2.93,3.24,4.49)
 out[10]=max(blink(t,7.9),pulse(phase,9.15,9.27,9.35,9.49))
 return out
}

// Leave headroom for the snout, and room below for the feet as the
// swimmer tips upright. Range compensation tails off near the end panes.
export function sealFrame(t,p,dx,dd,dy,lens){
 const up=sin(p[5]),rise=up*up,lead=(.103-.074*rise)*cos(p[5])
 dx-=lead*cos(p[4])
 dd+=lead*sin(p[4])
 dy+=.042+.052*up
 const ground=Math.hypot(dx,dd)
 lens.yaw=Math.atan2(dx,dd)
 lens.pitch=Math.atan2(dy,ground)
 lens.range=Math.hypot(dy,ground)
 // Anticipate the dive instead of inheriting the quick turn of the hips.
 const air=surface(t)
 lens.height=1.253+.629*air
 lens.width=1.918-.232*pulse(t%breathPeriod,4.16,6.75,8.82,10.47)
 return lens
}

export function sealZoom(lens,aspect,fov){
 const fit=2*Math.tan(fov*PI/360)*lens.range
 const h=lens.height,w=lens.width/aspect
 const z=2*fit/(h+w+Math.hypot(h-w,.146))
 return z<4?z:4+.89*Math.tanh((z-4)/.89)
}
