import {relief} from './habitat-detail.js'

const {sin,cos,PI}=Math
const bark=[.299,.219,.133],lichen=[.365,.381,.196]

// Each rosette cups the trunk, darker drooping outer leaves and a
// shorter whorl of new red bracts in the middle.
export function floodedBranches(k){
 const {stem,frond,random,finish}=relief(k,706)
 for(const [x,y,z,r] of [[-5.19,3.37,-6.32,1],[-3.55,4.02,-7.24,.74],
  [-1.38,3.58,-7.12,.58],[1.54,3.04,-7.32,.62],[3.48,3.91,-6.42,.93],[5.98,3.28,-6.97,.78]]){
  for(let i=0;i<18;i++){
   const a=i*2.4,j=i/18,s=r*(.69+.31*random())
   const c=i<11?[.26+.23*j,.46+.21*j,.091]:i<16?[.837,.116,.057]:[1,.49,.067]
   frond(x,y,z,a,(.82-.76*j)*s,(j-.32)*.87*s,.32*s*(1-j),.081*s,c)
  }
 }
 // Looped lianas between trees with fine, alternating heart-shaped leaves.
 for(const [x,z,end,depth,sag] of [[-5,-6.3,-3.63,-7.15,1.47],[-3.6,-7.12,-1.73,-6.89,1.05],
  [1.69,-7.08,3.22,-6.45,1.66],[3.19,-6.45,6.1,-6.76,1.16]]){
  for(let j=0;j<2;j++){
   const path=[]
   for(let i=0;i<=14;i++){
    const v=i/14,a=x+v*(end-x),b=4.62-sag*4*v*(1-v)*(1-.32*j)+.056*sin(21*v+j)
    const c=z+v*(depth-z)+.22*sin(PI*v+j)
    path.push([a,b,c,.019+.011*j])
    if(!j&&i%2)frond(a,b,c,i%4===1?.7:2.1,.09+random()*.11,-.13,.035,.065,[.38,.58,.107])
   }
   stem(path,j?bark:lichen)
  }
 }
 finish()
}

export function coastalPines(k){
 const {stem,frond,strip,random,finish}=relief(k,803)
 const wood=[.351,.302,.235]
 // A wind-pruned crown, broken up into overlapping sprays at each fork.
 function spray(x,y,z,r){
  for(let j=0;j<15;j++){
   const a=j*2.4,w=r*(.26+.43*random()),px=x+.72*r*cos(a),py=y+.204*r*sin(3*a),pz=z+.43*r*sin(a)
   stem([[x,y,z,.016],[px,py,pz,.006]],wood,60,3)
   // A twig bearing flat, overlapping sprays, with longer sunlit tips
   // on the lee side. Individual outlines remain visible against sky.
   for(let i=0;i<16;i++){
    const b=2.4*i+.44*random(),l=w*(.52+.57*random()),dx=.26+cos(b),dz=.84*sin(b)
    const rise=w*(.51*random()-.11),shade=random()
    strip(1,2,61,[.126+.139*shade,.237+.14*shade,.114+.079*shade],(u,v)=>{
     const side=(u-.5)*l*(v===.5?.49:.033)
     return [px+l*v*dx-side*dz,py+rise*v+.25*side+.055*sin(PI*v),pz+l*v*dz+side*dx,.44+.78*v]
    })
   }
  }
 }
 stem([[-5.18,.78,-6.42,.266],[-5.04,1.87,-6.36,.236],[-5.07,2.34,-6.42,.194],
  [-4.98,2.69,-6.42,.185],[-4.89,2.86,-6.35,.161],[-4.83,3.06,-6.29,.132],
  [-4.92,3.4,-6.21,.124],[-4.61,3.77,-6.31,.111],[-4.56,3.88,-6.33,.096],
  [-4.27,4.34,-6.26,.063],[-3.77,4.62,-6.27,.034]],wood,60,9)
 for(const [x,y,z,tx,ty,tz,r] of [[-5.07,2.41,-6.42,-3.37,3.13,-5.94,.68],
  [-4.91,2.85,-6.35,-5.24,3.49,-6.83,.434],[-4.92,3.39,-6.21,-2.64,4.05,-6.49,.84],
  [-4.61,3.81,-6.3,-4.77,4.39,-6.57,.731],[-4.29,4.3,-6.26,-3.65,4.67,-6.22,1.09]]){
  const xx=x+.46*(tx-x),yy=y+.32*(ty-y),zz=(z+tz)*.5
  stem([[x,y,z,.082],[x+.17*(tx-x),y+.217,z+.076,.067],[xx,yy,zz,.053],
   [xx+.57*(tx-xx),ty-.19,tz+.12,.04],[tx-.12,ty-.17,tz,.024],[tx,ty,tz,.018]],wood,60,6)
  stem([[xx,yy,zz,.039],[xx+.17,ty-.19,zz+.21,.029],[tx-r*.53,ty,zz+.29,.012]],wood)
  stem([[xx,yy,zz,.024],[xx+.052,yy+.219,zz-.063,.019],[xx-.083,yy+.362,zz-.061,.005]],wood)
  spray(tx,ty,tz,r)
 }
 for(const [x,y,z] of [[4.86,1.94,-6.27],[5.23,1.87,-5.87],[5.33,1.48,-4.19],[-5.12,1.65,-5.91]]){
  for(let i=0;i<25;i++){
   const a=i*2.4,l=random()
   frond(x+.19*sin(a),y-.42,z+.19*cos(a),a,.219+.44*l,.24+.43*(1-l),.14+.288*l,.022,[.335+.22*l,.38+.19*l,.168])
  }
 }
 finish()
}

export function brookBank(k){
 const {stem,frond,strip,random,finish}=relief(k,1204)
 // Keep a raised midrib and let the edges roll around it, even when a
 // blade arches back down over the ledge. Six stations per blade, as
 // on the upright leaves, with a variable pitch and a finer torn tip.
 function blade(x,y,z,a,length,rise,bow,width,color){
  const c=cos(a),s=sin(a),curl=(random()-.5)*1.76
  const hook=(random()-.5)*.39*length,phase=random()*PI*2
  const cup=.19+.21*random(),taper=.13+.31*random()
  strip(2,5,61,color,(u,v)=>{
   const side=2*u-1
   const progress=.64*v+.36*v*v
   const across=hook*v*v+.036*length*sin(PI*v)*sin(6*v+phase)
   const w=width*(.029+.21*(1-v)+sin(PI*v)*(1.05-taper*v))
   const tilt=curl*v+.19*sin(4.73*v+phase)
   const keel=w*(side*sin(tilt)-Math.abs(side)*cup)
   const dy=rise+4*bow*(1-2*v),forward=(.64+.72*v)*length
   const span=Math.hypot(dy,forward)
   const reach=progress*length-keel*dy/span
   const lateral=across+side*w*cos(tilt)
   const h=y+rise*v+4*bow*v*(1-v)+keel*forward/span
   return [x+c*reach-s*lateral,h,z+s*reach+c*lateral,
    (.38+.63*v)*(side===0?1.18:.89+.09*side*sin(tilt))]
  })
 }
 // The two live maple boughs start at the side glazing. Carry their
 // bases back to the bank above the quiet margins of the pool.
 for(const s of [-1,1]){
  const z=s<0?-2.78:-3.51,y=s<0?4.42:4.6
  stem([[s*7.19,2.23,-6.9,.314],[s*7.48,3.45,-6.38,.291],
   [s*7.81,3.79,-5.36,.251],[s*7.89,4.19,-4.3,.227],
   [s*8.017,y,z,.193],[s*7.83,4.84,z+.17,.106],[s*7.19,5.05,z+.31,.008]],bark,60,8)
  stem([[s*7.81,3.79,-5.36,.105],[s*7.47,4.31,-5.36,.068],
   [s*7.4,4.73,-5.61,.045],[s*6.89,5.17,-5.39,.017]],bark)
  for(let i=0;i<21;i++){
   const a=i*2.4
   frond(s*(7.05+.21*cos(a)),4.99+.13*sin(a),-5.41,a,.27+.26*random(),-.35*random(),.096,.069,
    [.235+.18*random(),.423,.117])
  }
 }
 // A fallen cedar straddling the damp shelf between the two cascades.
 const log=[[-3.16,2.26,-6.17,.232],[-2.44,3.16,-6.07,.216],[-1.52,3.27,-6.19,.192],
  [-.44,3.24,-6.23,.164],[.74,3.17,-6.1,.133],[1.81,3.13,-6.24,.119],[2.73,2.31,-6.13,.082]]
 stem(log,bark,60,10)
 stem(log.map(([x,y,z,r])=>[x,y+.65*r,z+.217*r,r*(.32+.31*random())]),[.278,.41,.081],61,8)
 stem([[-1.56,3.17,-6.16,.106],[-1.91,3.69,-6.12,.071],[-1.89,3.94,-6.2,.044],[-2.12,4.15,-6.23,.01]],bark)
 stem([[-1.91,3.69,-6.12,.041],[-2.27,3.82,-6.18,.012]],bark)
 for(const [x,y,z,r] of log.slice(1,-1)){
  const leaves=x< -1.9?23:x<0?6:x<1?16:4
  for(let i=0;i<leaves;i++){
   const a=i*2.4+.42*random(),age=random(),len=.14+.56*age
   blade(x+(random()-.5)*r,y+.65*r,z,a,len,.36-len,.107+.139*random(),
    .022+.028*random(),[.165+.177*random(),.331+.207*(1-age),.068+.064*age])
  }
  const count=x< -1.9?4:x>0&&x<1?7:0
  for(let i=0;i<count;i++){
   const px=x+random()*.39,py=y+.31+.35*random(),pz=z+.18*random()
   stem([[x,y,z,.012],[px,py,pz,.006]],lichen,60,4)
   for(let j=0;j<5;j++)frond(px,py,pz,j*1.257,.052,.039,.012,.022,[.996,.861,.522])
  }
 }
 // Tufts emerge in the cracks between boulders. The central shoots
 // stand upright while older outer blades bow and curl over the rock.
 for(const [x,height] of [[-6.2,1.2],[-5.54,1.49],[-2.82,1.27],[2.23,1.09],[4.49,1.31],[5.2,1.03]]){
  for(let j=0;j<3;j++){
   const px=x+.247*(j-1)+.081*(random()-.5),pz=-6.54+.44*random()
   const size=height*(.89+.25*random()),az=2*PI*random()
   const count=[9,13,10][j]
   for(let i=0;i<count;i++){
    const age=(i+random())/count,a=az+2.4*i+.32*random()
    const l=(.13+.59*age)*(.77+.29*random())
    const h=size*(1-.58*age*age)*(.91+.16*random())
    const senescence=Math.max(0,age-.68)*2.46
    blade(px+.046*cos(a),2.12,pz+.046*sin(a),a,l,h,.065+age*(.224+.21*random()),
     .017+.021*random(),[.21+.14*random()+.19*senescence,.421+.19*random()-.128*senescence,.088+.048*random()])
   }
  }
 }
 finish()
}
