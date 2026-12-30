import {Camera,MathUtils,Mesh,Scene,ShaderMaterial,DoubleSide,Vector3,WebGLRenderTarget,LinearMipmapLinearFilter,InstancedBufferGeometry} from 'three'
import {shadowLOD} from './mesh-lod.js'

// One draw repeats a small indexed patch over the whole light map. Even
// the full grid now uses 16-bit indices. Neighbours sample identical UVs
// along their shared edges before the wave deformation is applied.
const tiles=4
export const waterUV=`(uv+vec2(gl_InstanceID%${tiles},gl_InstanceID/${tiles}))/${tiles}.`
export function waterMesh(T){
 function plane(n){
  const tile=new T.PlaneGeometry(2,2,n/tiles,n/tiles)
  const grid=new InstancedBufferGeometry()
  grid.setIndex(tile.index)
  grid.setAttribute('position',tile.attributes.position)
  grid.setAttribute('uv',tile.attributes.uv)
  grid.instanceCount=tiles*tiles
  return grid
 }
 let medium,low
 return {
  full:plane(300),
  get medium(){return medium??=plane(216)},
  get low(){return low??=plane(152)}
 }
}
export function waterQuality(level,height=Infinity,mode='standard'){
 if(mode==='low')return 'low'
 if(mode==='high'&&level>=.96)return 'full'
 if(height<=750||level<.73)return 'low'
 return height<980||level<.96?'medium':'full'
}

// The output colour space is part of the WebGL program key. Prepare
// offscreen passes against their actual target, restoring the caller's
// framebuffer synchronously even if the link completes much later.
export function compileTarget(renderer,target,scene,camera){
 const prev=renderer.getRenderTarget()
 try{
  renderer.setRenderTarget(target)
  return renderer.compileAsync(scene,camera)
 }finally{
  renderer.setRenderTarget(prev)
 }
}

// A small patch of the tank in light space, following the walking camera.
// R stores coverage, G stores height times coverage. Filtering both keeps
// the height test valid even along a thin, partially covered flipper.
const half=15,baseResolution=512
export const waterShadow=`
 uniform vec3 sun;
 uniform vec3 lightPatch;
 uniform sampler2D silhouettes;
 float passingShade(vec3 p){
  if(lightPatch.z==0.)return 0.;
  vec2 offset=p.xz-p.y*sun.xz/sun.y-lightPatch.xy;
  float rim=smoothstep(${half-4}.,${half-1}.,max(abs(offset.x),abs(offset.y)));
  if(rim>=1.)return 0.;
  vec2 uv=.5+offset/${2*half}.;
  vec2 occ=mix(textureLod(silhouettes,uv,1.31).rg,textureLod(silhouettes,uv,2.84).rg,.47);
  float gap=occ.g*20./max(.002,occ.r)-8.-p.y;
  return occ.r*smoothstep(.03,.75,gap)*(1.-rim)*(1.-.29*mood.x-.68*mood.y);
 }
`

export function windowLight(){
 const patch=new Vector3(),sun=new Vector3(-.53,.71,-.46).normalize()
 const target=new WebGLRenderTarget(baseResolution,baseResolution,{
  generateMipmaps:true,minFilter:LinearMipmapLinearFilter
 })
 const uniforms={sun:{value:sun},lightPatch:{value:patch},silhouettes:{value:target.texture}}
 const scene=new Scene(),camera=new Camera(),casters=[],shaders=new Map()
 function add(source,useProxy=false){
  const original=source.material
  if(!shaders.has(original)){
   // Share the rig and vertex program with the display and picking passes.
   // The mask fragment program never samples the tank or its own target.
   shaders.set(original,new ShaderMaterial({
    vertexShader:original.vertexShader,defines:original.defines,uniforms:original.uniforms,
    fragmentShader:`varying vec3 P;
     void main(){gl_FragColor=vec4(1.,(P.y+8.)*.05,0.,1.);}`,
    side:DoubleSide
   }))
  }
  // The pod shares a material but has distinct dorsal fins and flukes.
  // Cache by geometry, keeping the full model for photographs and picking.
  const g=source.geometry
  const proxy=new Mesh(useProxy?shadowLOD(g):g,shaders.get(original))
  proxy.frustumCulled=false
  proxy.matrixAutoUpdate=false
  proxy.onBeforeRender=()=>{
   source.onBeforeRender()
   proxy.material.uniformsNeedUpdate=true
  }
  scene.add(proxy)
  casters.push({source,proxy})
 }
 function aim(eye,mood){
  patch.z=0
  // Same two skylights for caustics, shading, and the cast silhouettes.
  const gallery=MathUtils.smoothstep((eye.x-50)/Math.max(1,Math.hypot(eye.x-50,eye.z)),.18,.84)
  sun.set(-.53+1.25*gallery+.12*mood.x+.08*mood.y,
   .71+.01*gallery-.28*mood.x+.38*mood.y,-.46+.05*gallery+.2*mood.x-.17*mood.y).normalize()
 }
 // A caster outside the current patch can enter it on the very next step.
 // Resolve each shared material once, including offscreen animals.
 async function prepare(renderer,resolution){
  if(!resolution||!casters.length)return
  if(target.width!==resolution)target.setSize(resolution,resolution)
  await compileTarget(renderer,target,scene,camera)
  for(const shader of shaders.values()){
   renderer.properties.get(shader).currentProgram?.getUniforms()
  }
 }
 function render(renderer,eye,mood,resolution=baseResolution,anchor=eye){
  // Even without the shadow pass, aim updates the sun and clears the
  // previous silhouette mask for the caustics and the glass.
  aim(eye,mood)
  if(!resolution)return
  if(target.width!==resolution)target.setSize(resolution,resolution)
  const dx=sun.x/sun.y,dz=sun.z/sun.y
  // The tilted overhead eye can sit far ahead of the swimmer. Keep the
  // sun aligned with the eye but centre the mask on the swimmer's shadow.
  // Snap the coarser mip levels to the same world grid while moving.
  const snap=2*half/resolution*8
  patch.set(Math.round((anchor.x-anchor.y*dx)/snap)*snap,Math.round((anchor.z-anchor.y*dz)/snap)*snap,0)
  for(const {source,proxy} of casters){
   const p=source.position
   const bound=half+source.scale.x*.78
   proxy.visible=source.visible&&Math.abs(p.x-dx*p.y-patch.x)<bound&&Math.abs(p.z-dz*p.y-patch.y)<bound
   if(!proxy.visible)continue
   source.updateMatrix()
   proxy.matrix.copy(source.matrix)
   proxy.matrixWorldNeedsUpdate=true
   patch.z=1
  }
  if(!patch.z)return
  // Parallel projection along the light, with the highest surface nearest.
  camera.projectionMatrix.set(
   1/half,-dx/half,0,-patch.x/half,
   0,-dz/half,1/half,-patch.y/half,
   0,-.08,0,0,
   0,0,0,1)
  const prev=renderer.getRenderTarget()
  renderer.setRenderTarget(target)
  renderer.render(scene,camera)
  renderer.setRenderTarget(prev)
 }
 return {uniforms,add,aim,prepare,render}
}
