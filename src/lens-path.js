// Periodic, nonuniform cubic Hermite spline. Matching derivatives stop
// the camera lurching when the loop crosses the saved photograph time.
export function lensPath(curve,t,out,period){
 const n=curve.length
 let i=n-1
 while(i>0&&curve[i][0]>t)i--
 const a=curve[(i+n-1)%n],b=curve[i],c=curve[(i+1)%n],d=curve[(i+2)%n]
 const span=(c[0]-b[0]+period)%period
 const u=(t-b[0])/span,v=1-u
 const m=span/((c[0]-a[0]+period)%period)
 const k=span/((d[0]-b[0]+period)%period)
 for(let j=1;j<b.length;j++)out[j]=b[j]*(1+2*u)*v*v+c[j]*(1+2*v)*u*u
  +u*v*(v*m*(c[j]-a[j])-u*k*(d[j]-b[j]))
 return out
}
