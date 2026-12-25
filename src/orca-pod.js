import {BufferGeometry,Vector3} from 'three'

// Scale at the root of each fin, with no change to the skin contact.
// Stature, sweep, thickness, flipper span, flipper chord and fluke span.
const proportions=[
 [1.58,.042,1.11,1.21,1.27,1.112],
 [1.06,-.014,1,1,1,1],
 [.84,-.026,.94,.92,.91,.94]
]
const ease=x=>x<0?0:x>=1?1:x*x*(3-2*x)

// Share UVs and indices. Derive the new normals from the local tangent
// planes so the smoothed normals at each meridian seam remain matched.
export function podShape(source,index){
 const [height,sweep,thickness,reach,width,fluke]=proportions[index]
 const shape=new BufferGeometry()
 shape.setIndex(source.index)
 for(const [key,a] of Object.entries(source.attributes))shape.setAttribute(key,a)
 const p=source.attributes.position.clone(),n=source.attributes.normal.clone()
 const b=source.attributes.tint,axis=new Vector3()
 shape.setAttribute('position',p)
 shape.setAttribute('normal',n)
 for(let i=0;i<p.count;i++){
  const part=b.getX(i)
  if(part!==1&&part!==2&&part!==3)continue
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  axis.fromBufferAttribute(n,i)
  const u=Math.abs(b.getY(i)),side=Math.sign(z)
  if(part===1){
   const base=.069
   const a=Math.max(0,(y-base)/.107)
   if(a<=0)continue
   // A steeper leading edge on the adult male, a swept-back tip
   // and shallower profile on the youngest animal.
   const rise=height*.107*a
   const lean=.0055*(index===2?-1:1)*a*a
   const skew=sweep*(1.49-.98*a)/.107
   p.setXYZ(i,x+sweep*a*(1.49-.49*a),base+rise,z*thickness+lean)
   axis.z/=thickness
   axis.y=(axis.y-axis.x*skew-axis.z*2*lean/(a*.107))/height
  }else if(part===2){
   const span=Math.max(0,Math.abs(z)-.063)
   if(span<=0)continue
   const fan=1+(width-1)*ease((Math.abs(z)-.063)/.04)
   const pivot=.295-.055*u
   const fold=1.+.6*(reach-1)
   p.setXYZ(i,pivot+(x-pivot)*fan,-.03+(y+.03)*fold,side*(.063+span*reach))
   axis.set(axis.x/fan,axis.y/fold,axis.z/reach)
  }else{
   // Keep both sides stitched to the peduncle. A small centre notch
   // and two unevenly swept tips carry through the tailbeat.
   const chord=ease((-.374-x)/.023)
   const notch=.009*chord*Math.exp(-u*u*380)
   p.setXYZ(i,x+notch,y-.0022*side*u*u,z*fluke)
   axis.z/=fluke
  }
  axis.normalize().toArray(n.array,i*3)
 }
 shape.computeBoundingBox()
 shape.computeBoundingSphere()
 return shape
}

// Side markings follow body coordinates even on the inside of a turn.
// The grey saddle wraps across the back and never crosses the belly.
// A few fine, faded parallel tooth-rake marks break the flank's sheen.
export const orcaCoat=`
  float adult=1.-step(.5,stroke.z);
  float young=step(1.5,stroke.z);
  float mother=1.-adult-young;
  float flank=sign(L.z);
  float fine=grain-.5;
  vec3 skinInk=vec3(.050,.061,.078)+vec3(.051,.059,.063)*grain;
  vec3 cream=ivory-vec3(.031,.054,.078)*young;
  // The flank sweep rises from the abdomen in one continuous curve.
  float low=.904-.127*smoothstep(780.,948.,x)+.194*smoothstep(1090.,1270.,x);
  float belly=smoothstep(low-.03,low+.03,-B.y)*(1.-smoothstep(1270.,1380.,x));
  float ax=x+19.*young-6.*mother+6.*flank;
  float bound=mix(.98,.061,smoothstep(809.,1071.,ax))+.30*pow(max(0.,ax-1091.)/121.,2.);
  float arcEnd=1.-smoothstep(1163.,1221.,ax+213.*pow(abs(B.y+.326),2.));
  float tongue=smoothstep(bound-.03,bound+.03,-B.y+.013*fine)*arcEnd;
  float jaw=smoothstep(340.+.085*max(0.,x-216.),344.+.085*max(0.,x-216.),y);
  float chin=jaw*(1.-smoothstep(279.,474.,x));
  float bib=max(max(tongue,belly),max(chin,throat*(1.-smoothstep(789.,903.,x))));
  base=mix(.43*base+.57*skinInk,skinInk,smoothstep(.17,.38,base.r));
  base*=.98+.058*fb(skinCoord*41.);
  base=mix(base,cream*(.97+.076*fine),bib);
  // Three different eye patch shapes with a narrow dark margin
  // between the white and the real eye. Avoid a second painted eye.
  float ox=x-(298.+6.*flank-6.*young+5.*mother);
  float oy=y-(293.+.71*flank+4.*young)-(-.115+.092*young+.041*mother)*ox;
  vec2 patchUV=vec2(ox/(78.-9.*young+6.*adult),oy/(25.+1.8*mother));
  patchUV.y+=.102*patchUV.x*patchUV.x+.071*patchUV.x;
  float mask=length(patchUV)+.027*fine+.12*abs(patchUV.x*patchUV.y);
  float soft=max(.037,.58*fwidth(mask));
  base=mix(base,cream,smoothstep(-soft,soft,1.-mask));
  float shoulder=x-972.-14.*mother+13.*young;
  float w=smoothstep(.09,.92,B.y);
  float center=shoulder-(23.+21.*young)*w+38.*(1.-B.y)*(1.-B.y)-9.*flank;
  float saddle=(abs(center)+5.*fine)/(9.+52.*w+9.*adult);
  float end=smoothstep(.02+.21*young,.24+.23*young,B.y);
  float notch=1.-.82*mother*exp(-pow(abs(center+42.*B.y-37.)/18.,2.))*smoothstep(.47,.89,B.y);
  vec3 ash=vec3(.38,.395,.408)*(.86+.15*adult-.087*young+.24*fine);
  base=mix(base,ash,(1.-smoothstep(.81,1.12,saddle))*end*notch);
  float scratch=y-267.+.67*(x-560.)+4.*sin(.042*x);
  float cuts=abs(mod(scratch+4.,8.)-4.);
  float ridge=max(.65,fwidth(scratch));
  float scar=(1.-smoothstep(13.,18.,abs(scratch)))*(1.-smoothstep(26.,55.,abs(x-555.)));
  base+=vec3(.114,.103,.097)*scar*adult*smoothstep(.0,.02,L.z)
      *(1.-smoothstep(.07,ridge,cuts))*(1.-smoothstep(1.,3.2,ridge));
`

export const orcaFins=`
  vec3 charcoal=vec3(.049,.058,.075)*(.79+.42*grain);
  float taper=smoothstep(.5,.996,abs(B.y));
  float lip=smoothstep(.91,.99,abs(B.z));
  base=mix(charcoal,vec3(.115,.127,.147),.43*taper+.12*lip);
  // Pale underside of the flukes, with a fine dark trailing rim.
  if(B.x>2.5&&B.x<3.5){
    float ivory=smoothstep(.02,.38,B.z)*(1.-smoothstep(.73,.96,abs(B.y)));
    base=mix(base,vec3(.73,.72,.689)*(.83+.27*grain),ivory);
  }
`
