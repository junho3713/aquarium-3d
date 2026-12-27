import {relief} from './habitat-detail.js'

const {sin,cos,PI}=Math,tau=PI*2

// Orange tube sponges on the outside of the hull and the canyon lips.
// A recessed throat and a pale, irregular rim read even from above.
export function spongeBank(k,sites){
 const {strip,random,finish}=relief(k,102)
 for(const [x,y,z,w] of sites){
  for(let i=0;i<9;i++){
   const angle=2.4*i,size=w*(.57+.53*random()),tilt=.12+.049*i
   const r=[.14,.17,.19,.154,.167,.112,.071,.026]
   const h=[0,.36,.57,.89,.99,.976,.81,.51]
   const shade=[.28,.58,.78,.89,1.33,1,.36,.12]
   strip(9,7,2,i%3?[.91,.392,.085]:[.692,.158,.103],(u,v,j,b)=>{
    const a=u*tau,radius=size*r[b]*(1+.12*sin(4*a+i)+.052*sin(a*3+b))
    const off=w*tilt*(.54+.93*h[b])
    return [x+off*cos(angle)+radius*cos(a),y+size*(h[b]+.038*sin(a*3+i)),
     z+off*sin(angle)+radius*sin(a),shade[b]]
   },true)
  }
 }
 finish()
}

export function farCanopy(k){
 const {strip,stem,random,finish}=relief(k,303)
 for(const [x,h,bend] of [[12.56,4.36,.41],[13.22,5.31,.5],[14.32,3.74,-.37],[15.37,4.97,-.56],
  [16.94,3.31,.31],[17.29,5.31,.44],[18.61,4.84,.72],[19.77,5.27,-.41]]){
  const path=[]
  for(let i=0;i<=17;i++){
   const s=i/17,px=x+bend*s+.14*sin(7*s+x),py=.063+h*s,pz=-31.11+.09*cos(11*s-x)
   path.push([px,py,pz,.027-.013*s])
   if(!i)continue
   const direction=i%2?-1:1,l=.24+random()*.48,w=.046+random()*.062
   const color=[.32+.13*s,.364+.061*s,.086]
   strip(2,8,5,color,(u,v)=>{
    const phase=8*v+x+i,b=(2*u-1)*w*(.032+sin(v*PI))*(.87+.18*sin(19*v))
    return [px+direction*(l*v+.034*sin(phase)*v+b*cos(phase)),py+.29*sin(2.71*v)-.13*v-b,
     pz+.111*sin(phase*.65)*v+b*sin(phase),u*2-1]
   })
   if(i%2)strip(5,4,4,[.52,.454,.116],(u,v)=>{
    const r=.039*(.11+sin(v*PI))
    return [px+direction*.051*v+r*cos(u*tau),py+v*.093,pz+r*sin(u*tau)]
   },true)
  }
  stem(path,[.294,.294,.069],4)
 }
 finish()
}

export function blackSmokers(k){
 const {strip,random,finish}=relief(k,606)
 // Broken sulphide chimneys have pale hollow lips, not pointed peaks.
 for(const [x,z,h] of [[-5.46,-7.2,3.24],[-4.12,-8.41,4.04],[-3.32,-8.46,2.52],
  [3.63,-8.93,3.33],[4.81,-7.48,4.41],[6.19,-7.1,3.67]]){
  for(let j=0;j<7;j++){
   const a=j*2.4,dx=j?.61*cos(a):0,dz=j?.48*sin(a):0
   const height=h*(j?.29+.56*random():1),w=j?.11+.27*random():.48
   const radii=[1.74,1.12,1.19,.91,.86,.91,.72,.75,.59,.43,.29]
   const levels=[0,.23,.29,.55,.63,.69,.79,.83,.98,1,.91]
   strip(9,10,2,[.144,.159,.169],(u,v,i,b)=>{
    const p=tau*u,r=w*radii[b]*(1+.13*sin(3*p+x+b*.3)+.073*cos(5*p))
    return [x+dx+r*cos(p)+.13*levels[b]*cos(z),-2.33+height*levels[b]+.098*w*cos(2*p+a),
     z+dz+r*sin(p),b===10?.083:b===9?1.89:.52+.64*v]
   },true)
  }
 }
 finish()
}

export function patchReef(k){
 const {strip,stem,random,finish}=relief(k,1101)
 // Undercut limestone with whorls of plate coral. The low central saddle
 // preserves the grazing lane and a bright patch of sand behind the dugong.
 for(const [x,w,h] of [[-7.1,.94,2.38],[-5.94,1.07,1.73],[-4.77,.81,1.12],[-3.96,.66,.76],
  [2.4,.89,.68],[3.59,.94,.92],[4.84,.97,2.03],[6.22,1.07,2.47],[7.35,.68,1.58]]){
  strip(17,11,62,[.296,.429,.391],(u,v)=>{
   const a=u*tau,r=(.78+.08*sin(3*a+x)+.09*cos(v*19)+.061*sin(7*a-v*3))*(1-.97*v**10)
   return [x+w*cos(a)*r,.06+h*v*(1+.057*r*sin(a*5+v*8)),-8.123+.304*r*sin(a),.39+.55*v]
  },true)
  for(let i=0;i<8;i++){
   const px=x+w*(random()-.5),py=h*(.52+.42*random()),size=.16+.37*random()
   strip(12,3,62,i%2?[.682,.421,.212]:[.683,.311,.232],(u,v)=>{
    const a=tau*u,r=size*(.06+.94*v)*(1+.123*cos(4*a+px))
    return [px+r*cos(a),py+.19*v+.067*v*cos(5*a+px),-8.049+.42*r*sin(a)+.1*v,.47+.84*v]
   },true)
  }
  for(let j=0;j<3;j++){
   const px=x+.34*(j-1),py=h*.77,pz=-8.054+.081*j,l=.25+.59*random()
   const pink=j===1?[.9,.306,.171]:[.761,.43,.184]
   stem([[px,py,pz,.037],[px+.12,py+l*.64,pz,.029],[px,py+l,pz,.011]],pink,62)
   for(const s of [-1,1])for(let i=0;i<3;i++){
    const a=px+.032+i*.042,b=py+l*(.174+.212*i),c=a+s*(.113+.19*random())
    stem([[a,b,pz,.023],[c,b+.211,pz+.081,.018],[c+s*.061,b+.41,pz+.113,.006]],pink,62,4)
   }
  }
 }
 finish()
}
