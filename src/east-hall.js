import * as T from 'three'
import {east,eastStart,eastGate,eastEnd,span} from './east-route.js'
import {bay as b,bayOpening} from './meadow-route.js'
const length=eastEnd-eastStart,center=(eastStart+eastEnd)/2
const throat=eastStart-eastGate,join=(eastStart+eastGate)/2
const width=b.glass-b.front,mid=(b.front+b.glass)/2

export function eastShell(outer){
 const depth=b.end-b.front
 for(const y of [-2.783,5.699])outer(center,y,(b.end+b.front)/2,length+.37,y<0?5.52:.32,depth+.39)
 for(const d of [b.front-.123,b.end+.122])outer(center,2.72,d,length+.35,5.84,.213)
 outer(eastEnd+.114,2.71,b.front+depth/2,.204,5.68,depth+.12)
 bayOpening(outer,eastStart-.097,b.front-.1,b.end+.11,5.56,.166)
 for(const s of [-1,1])outer(join,1.62,b.axis+s*(b.half+.148),throat,b.head+.02,.182)
 outer(join,-2.78,b.axis,throat,5.52,2*b.half+.461)
 outer(join,b.head+.166,b.axis,throat,.26,2*b.half+.47)
}
const finish=`
 float id=floor(U.x+.5);
 vec2 tile=L.xz*vec2(.87,1.6);
 tile.x+=.5*mod(floor(tile.y),2.);
 float grain=n(L.xy*187.+L.z*vec2(123.,39.));
 float shade=fb(3.7*L.xz+L.xy);
 float key=exp(-.66*abs(L.z+54.02));
 float spill=.34+.589*caustic(P,2.41);
 vec3 base=B;
 if(id==1.){
  vec2 edge=1.-smoothstep(vec2(.002),vec2(.004)+fwidth(tile),.5-abs(fract(tile)-.5));
  col=vec3(.084,.121,.151)*(.49+.207*grain+.19*n(floor(tile))+.39*shade);
  col+=base*spill*(.026+key*.494);
  float band=abs(L.z+48.34);
  float stripe=1.-smoothstep(.014,.033,abs(band-.824));
  col+=stripe*base*.443;
  col*=1.-.46*max(edge.x,edge.y);
 }else if(id==2.)col=B*(.83+.113*grain);
 else if(id==3.)col=B*(.37+.347*grain+.48*fb(vec2(38.*(L.x+L.z),L.y*2.)));
 else col=B*(.49+.21*grain+.39*shade)+key*spill*.061;
`

export function eastHall({k,scene,material,sign}){
 const start=scene.children.length
 const wall=[.056,.103,.136],brass=[.642,.438,.226],wood=[.283,.174,.124]
 const plate=(x,y,d,w,h,l,c=wall,id=0)=>k.box(x,y,-d,w,h,l,c,id)
 plate(join,-.11,b.axis,throat,.22,b.half*2,[.65,1,.91],1)
 plate(join,b.head+.065,b.axis,throat,.13,b.half*2)
 for(const s of [-1,1]){
  plate(join,b.head/2,b.axis+s*(b.half+.064),throat,b.head,.128)
  plate(join,.16,b.axis+s*(b.half-.01),throat,.022,.012,[.56,.97,.839],2)
 }
 for(const area of east){
  const {x,name,room,en,color,index}=area
  const trim=new T.Color(color).convertLinearToSRGB().toArray(),west=x-span/2
  plate(x,-.106,mid,span,.212,width,trim,1)
  plate(x,b.height+.067,mid,span,.134,width)
  plate(x,b.height*.5,b.front,span,b.height,.122)
  bayOpening(plate,west,b.front,b.glass,b.height,.113)
  for(const s of [-1,1]){
   plate(x+7.126*s,2.701,b.glass,.347,5.402,.473)
   plate(x+6.981*s,2.298,b.glass-.246,.025,4.36,.021,trim,2)
   for(let j=0;j<25;j++){
    const d=b.axis+b.half+.13+j*.176
    plate(x+7.144*s,2.69,d,.17,5.38,.085,wood,3)
   }
   for(const d of [b.axis-b.half+.029,b.axis+b.half-.029])plate(west+.068*s,1.63,d,.141,3.26,.046,brass,2)
  }
  plate(x,.081,b.glass,span,.164,.466)
  plate(x,5.043,b.glass,span,.867,.493)
  for(const y of [.171,4.61])plate(x,y,b.glass-.257,13.96,.018,.028,trim,2)
  for(let j=0;j<47;j++){
   const u=west+.2+j*(span-.4)/46
   plate(u,2.674,b.front+.117,.101,5.348,.106,wood,3)
   plate(u,5.32,mid,.084,.152,width-.065,wood,3)
   if(j%6===2)plate(u,5.236,mid,.038,.015,width-.78,trim,2)
  }
  for(let j=0;j<5;j++){
   const tint=j===2?trim:brass
   k.add(k.grid(56,5,(u,v)=>{
    const a=6.283185*v
    return [x+13.99*(u-.5),4.943+.16*Math.cos(7.9*u+j*.88)+.02*Math.cos(a),
     -mid+1.312*Math.sin(5.86*u+j*.866)+.31*(j-2)+.02*Math.sin(a)]
   }),tint,j===2?2:0)
  }
  sign(scene,x,4.986,b.glass-.303,4.36,.571,room+'   '+name,en.toUpperCase().split('').join(' '),color)
  sign(scene,x,2.41,b.front+.213,4.46,.662,index<4?'←   '+east[index+1].name:'해초 초원으로   →',index<4?'N E X T   /   '+east[index+1].room:'E X I T',color,Math.PI)
  sign(scene,west+.237,3.688,b.axis,3.07,.583,(index?east[index-1].name:'해초 초원')+'   ↑','R E T U R N',color,Math.PI/2)
  if(index<4)sign(scene,west+span-.237,3.688,b.axis,3.07,.583,east[index+1].room+'   '+east[index+1].name+'   ↑','N E X T',east[index+1].color,-Math.PI/2)
 }
 plate(eastEnd,b.height/2,mid,.127,b.height,width)
 k.flush(null,false,material(finish))
 for(const {x} of east)k.add(new T.PlaneGeometry(13.99,4.51).translate(x,2.372,-b.glass+.006),[.51,.771,.837])
 const pane=k.flush(null,false,material(`
  float rim=pow(1.-sat(-dot(rd,norm)),3.);
  alpha=.014+.275*rim;
 `,'',{transparent:true,depthWrite:false,forceSinglePass:true}))
 pane.renderOrder=5
 return scene.children.slice(start)
}
