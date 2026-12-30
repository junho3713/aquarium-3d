import {Vector4,MathUtils} from 'three'
import {shower} from './brook-weather.js'
import {pulse,wrap} from './brook-kit.js'

export const seasons=['spring','summer','autumn','winter']
// Only the weather clock is shifted by a visitor. Fish, birds and
// photography keep their existing simulation time.
export function brookClimate(blendTime=t=>t){
 const weights=new Vector4(0,1,0,0),from=weights.clone(),to=weights.clone()
 const sky=new Vector4(0,0,0,0)
 const uniforms={treeSeason:{value:weights},streamSky:{value:sky}}
 let season='summer',start=-Infinity,offset=0
 const phase=t=>wrap(t+offset,86)
 function update(t){
  // UI time stays independent of the capped simulation step. A heavy
  // frame shouldn't prolong the blend or advance a shoal by several metres.
  if(start!==-Infinity){
   const mix=MathUtils.smoothstep(blendTime(t)-start,0,1.6)
   weights.lerpVectors(from,to,mix)
   if(mix===1)start=-Infinity
  }
  const u=phase(t)
  // Cloud, sun breaking through, lingering wetness and precipitation.
  sky.set(pulse(15,24,37,45,u),pulse(39,47,54,69,u),
   pulse(22,30,44,78,u),shower(u))
 }
 function set(key,t,instant=false){
  if(!seasons.includes(key))return
  update(t)
  from.copy(weights)
  to.set(0,0,0,0).setComponent(seasons.indexOf(key),1)
  start=instant?-Infinity:blendTime(t)
  if(instant)weights.copy(to)
  season=key
  update(t)
 }
 function seek(t,age){
  if(!Number.isFinite(age)||age<0||age>=86)return
  offset=age-t
  update(t)
 }
 // All seasonal materials use the same two uniform objects. No new
 // shader programs or textures are allocated when changing season.
 function decorate(material){
  return (body,move,options,extra,frag='',vert='')=>
   material(body,move,options,{...extra,...uniforms},decl+foliage+frag,decl+vert)
 }
 return {update,set,seek,phase,decorate,weights,sky,get season(){return season},
  rain:t=>shower(phase(t))*(1-weights.w)}
}

const decl='uniform vec4 treeSeason,streamSky;\n'
// Keep tree trunks and shadowed gaps darker than the leaves. The same
// canopy colours feed the bank, moving reflections and waterfall folds.
const foliage=`
 vec3 groveTint(vec3 source,vec2 uv){
  float value=dot(source,vec3(.24,.64,.12));
  float greens=smoothstep(-.017,.089,source.g-.56*source.r-.44*source.b);
  float patchiness=n(uv*vec2(15.2,10.6));
  float edge=smoothstep(.16,.45,value);
  vec3 spring=source*vec3(1.16,1.17,.88)+greens*vec3(.139,.102,.038)*(.23+value);
  float gold=smoothstep(.29,.81,.63*patchiness+.37*edge);
  vec3 flame=vec3(1.84,.437,.144)+gold*vec3(.27,1.01,.069);
  vec3 autumn=mix(source*vec3(1.06,.91,.81),flame*value,greens*(.42+.57*smoothstep(.11,.44,patchiness)));
  vec3 snow=vec3(.78,.905,.99)*smoothstep(.105,.48,value+.092*patchiness);
  vec3 winter=vec3(.49,.68,.8)*value+.76*snow+vec3(.03,.049,.068);
  return treeSeason.x*spring+treeSeason.y*source+treeSeason.z*autumn+treeSeason.w*winter;
 }
`
