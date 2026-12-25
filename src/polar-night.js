import {DataTexture,LinearFilter,RedFormat} from 'three'

// Silhouette of each existing panorama, sampled every 1/80 of its
// width in source pixels, top to bottom. Keep the stars and aurora
// behind those ridges, even at the mirrored ends of a wall.
const fjord=[
 446,444,436,438,422,410,414,408,398,412,424,436,432,444,442,446,
 454,450,452,458,468,478,476,482,494,486,500,514,528,542,550,550,
 554,554,562,568,562,556,556,554,572,576,582,582,590,596,596,590,
 590,576,568,572,572,572,574,564,560,552,554,542,536,546,548,540,
 538,526,504,498,482,474,468,470,468,452,458,458,464,474,472,468,471
]
const glacier=[
 350,346,358,344,338,320,304,304,318,330,340,354,364,370,373,378,
 375,396,408,400,424,420,432,430,424,434,438,443,443,439,450,432,
 462,482,487,506,519,513,506,506,508,501,484,464,460,452,452,464,
 460,440,433,412,406,391,378,384,390,396,392,386,382,382,380,368,
 352,340,334,340,332,320,294,288,292,298,304,302,294,290,292,288,296
]

export function polarLighting(south=false){
 const rows=south?glacier:fjord,height=south?724:887
 const data=Uint8Array.from(rows,y=>Math.round(255*y/height))
 const trace=new DataTexture(data,data.length,1,RedFormat)
 trace.magFilter=trace.minFilter=LinearFilter
 trace.needsUpdate=true
 return {polarRidge:{value:trace},moonAngle:{value:south?[-.208,.329]:[.183,.319]}}
}

// Both ice and water pick up the slow changes in the bright folds.
// Mirror the composition in the other hemisphere. The illumination is
// in pre-grade colours for the aquarium's shared moonlight response.
export const polarLight=`
 uniform vec2 moonAngle;
 float polarFold(float az,float time){
  float u=az*sign(moonAngle.x);
  float hinge=.021+.235*(.5+.5*sin(.87*time+.73));
  float gap=abs(u+.094-.11*sin(time));
  float opening=smoothstep(.012,.127,gap-hinge*.64);
  float bands=n(vec2(8.4*u+.77*time,1.66*time));
  return (.48+.53*opening)*(.42+.97*bands);
 }
 vec3 polarWash(float az,float textureValue,float sparkle){
  float across=(az-moonAngle.x)*6.8;
  float path=1./(1.+across*across);
  float strength=polarFold(az,t*.037);
  vec3 gleam=vec3(.326,.549,.213)*strength*(.36+.74*textureValue);
  return gleam+path*vec3(.861,.536,.293)*(.33+.81*sparkle);
 }
`

export const polarSky=polarLight+`
 uniform sampler2D polarRidge;

 float starlight(vec2 sky){
  // Stable angular positions. The faintest stars fade with pixel size
  // instead of glittering or drifting with the observer.
  vec2 cell=sky*26.;
  vec4 seed=ns(floor(cell)+vec2(218.,33.));
  vec2 offset=fract(cell)-(.151+.698*seed.xy);
  float shape=dot(offset,offset);
  float size=.012+.042*seed.z*seed.z;
  float pixel=max(.009,length(fwidth(cell))*.46);
  float flux=size*size/(size*size+pixel*pixel);
  float point=exp(-shape/(size*size+pixel*pixel));
  return smoothstep(.796,.973,seed.w)*flux*(point+.08*exp(-shape*73.));
 }

 vec3 curtains(vec2 a){
  // Two rippling arcs at different distances. Only the low edge has
  // a tight focus. The upper ends fan into fine, violet-tipped folds.
  float time=t*.037;
  float u=a.x*sign(moonAngle.x);
  float warp=u*(1.+.32*(a.y-.25))+.066*a.y;
  float bend=sin(warp*6.1+time*.91);
  float fold=sin(warp*13.4-.83*time+.64*bend);
  float ruffle=n(vec2(26.*warp+.73*time,.53*time));
  float base=.321+.042*bend-.033*fold+.033*(ruffle-.5)+.031*sin(time*.63-1.6);
  float y=a.y-base;
  float spread=warp+.017*fold+.009*ruffle;
  float broad=n(vec2(52.*spread+time*1.316,time*.77+1.19*a.y));
  float silk=n(vec2(181.*spread+time*2.15,1.81*a.y+.521*time));
  float fibre=.35+.53*broad+.417*silk;
  float front=smoothstep(-.022,.032,y)*exp(-max(0.,y)*10.6);
  float low=.161*exp(-abs(y)*41.);
  float backY=a.y-.376+.044*bend-.035*cos(warp*8.34+time*.531);
  float back=smoothstep(-.043,.05,backY)*exp(-max(0.,backY)*8.22);
  float brightness=polarFold(a.x,time)*(.68+.193*sin(.71*time+u*5.3)+.26*ruffle);
  float crest=smoothstep(.051,.227,y);
  vec3 green=mix(vec3(.369,.997,.352),vec3(.494,.229,.406),crest);
  vec3 farLight=vec3(.229,.379,.266)*back*(.47+.78*broad);
  return (green*(front+low)*fibre+farLight)*brightness;
 }

 vec3 moonlit(vec3 plate,vec2 a,vec2 uv){
  // UV is the mirrored, unclamped panorama coordinate. Above the
  // painted sky the angular field continues seamlessly over the roof.
  float summit=texture(polarRidge,vec2((uv.x*80.+.5)/81.,.5)).r;
  float air=smoothstep(-.009,.007,summit-uv.y);
  float veil=smoothstep(.002,.022,summit-uv.y);
  float low=1.-smoothstep(.22,.68,a.y);
  float cloud=dot(plate,vec3(.53,.34,.13));
  float field=starlight(a);
  vec2 delta=(a-moonAngle)*vec2(cos(moonAngle.y),1.);
  float radius=length(delta);
  float pixel=clamp(fwidth(radius),.00041,.0044);
  float disk=1.-smoothstep(.0183-pixel,.0183+pixel,radius);
  float halo=1./(1.+195.*radius*radius);
  float glimmer=.29*halo+.59*exp(-radius*61.);
  float mare=.64*n(delta*132.+71.)+.36*n(delta*312.-94.);
  float limb=smoothstep(.011,.019,radius);
  vec3 peaks=plate*vec3(.668,.716,.604)+vec3(.023,.029,.033);
  vec3 sky=vec3(.046,.071,.147)+vec3(.107,.103,.097)*low;
  sky+=(cloud-.58)*vec3(.111,.095,.084);
  sky+=vec3(.688,.417,.265)*glimmer;
  float fieldFade=1.-smoothstep(.85,1.31,a.y);
  vec3 glow=curtains(a)*vec3(.99,1.13,1.02)*(1.02-.74*halo);
  sky+=fieldFade*veil*(glow+vec3(1.51,1.02,.67)*field*(1.-.91*halo));
  sky=mix(sky,vec3(2.971,1.563,.975)*(.897+.21*mare-.16*limb),disk);
  return mix(peaks,sky,air);
 }
`
