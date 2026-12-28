const {sin,cos,atan2,hypot,PI,floor}=Math

function reach(i,seed,school,long){
 const place=sin(i*2.347+school+1.42*sin(i*3.46+seed))
 return long?.913+.082*place:.805+.185*place
}
// Usually turn towards the opposite bank. Every third or fourth turn,
// cut across open water, returning along the glass in the other direction.
const direction=i=>(i-floor(i*.2764))%2?-1:1

export function crossing(o,t,seed,school,x,y,z,w,d,f,phase,rise,bank=.096,long=false,corner=0){
 // A shared acceleration keeps the school together. The individual
 // clocks and destinations are independent even when seeking backwards.
 const b=t*f,brake=.5*school+.9*b,stroke=1.68*b+school
 const q=b+phase+PI*.5+.274*sin(brake)+.105*sin(stroke)
 const dq=f*(1+.274*.9*cos(brake)+.105*1.68*cos(stroke))
 const k=floor(q/PI),u=q-k*PI,s=sin(u),c=cos(u)
 // Ease farther along both axes before a bend. The first derivatives
 // below include both terms, so the long bodies follow the new tangent.
 const m=.5*(1-c*(1+corner*s*s)),dm=.5*s*(1+corner*(1-3*c*c))
 const along=k%2?-1:1,n=k+floor(school)
 const from=w*reach(n,seed,school,long),to=w*reach(n+1,seed,school,long)
 // Both legs share their turning point and its full depth tangent.
 // A shorter crossing leaves more room for the long tails to sweep.
 const start=direction(n),change=-direction(n+1)-start
 const bow=w>4?.63*(1-(from+to)/(2*w)):.055+.055*sin(2.03*n+seed)
 const bend=1-bow*s*s+corner*c*c,side=start+change*m
 const h=.184*t+seed,lift=1.43*h+seed
 const vx=dq*along*(from+to)*dm
 const vz=dq*d*(side*c*(bend-2*(bow+corner)*s*s)+change*dm*s*bend)
 const vy=rise*(.68*dq*cos(q+seed)+.32*1.43*.184*cos(lift))
 o.position.set(x+along*(m*(from+to)-from),y+rise*(.68*sin(q+seed)+.32*sin(lift)),z+d*s*side*bend)
 o.rotation.set(bank*(-.78*along*c+.22*sin(h)),atan2(-vz,vx),atan2(vy,hypot(vx,vz,.12)),'YZX')
}
