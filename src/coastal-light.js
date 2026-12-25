import {Camera,DataTexture,DoubleSide,LinearFilter,LinearMipmapLinearFilter,Mesh,
 RedFormat,Scene,ShaderMaterial,Vector3,WebGLRenderTarget} from 'three'

// Keep the exact XZ footprint for the sand contact field, including the
// transformed reef copies. A few centimetres of bias prevent self-shadow.
export function floorField(bed){
 const {pixels,width,span,center}=bed.relief()
 const tex=new DataTexture(pixels,width,width,RedFormat)
 tex.generateMipmaps=true
 tex.minFilter=LinearMipmapLinearFilter
 tex.magFilter=LinearFilter
 tex.needsUpdate=true
 return {tex,uv:new Vector3(.5-center/span,.5,1/span)}
}

// Geometry in the court is stationary. Project it once per GL context
// along the gallery's daylight direction, reusing the original vertex data.
// The fish keep their own live light map. No shadow work on each walk loop.
export const courtProjection=new Vector3(-.53/.71,-.46/.71,1/32)
export const courtCenter=new Vector3(-8,-6.85,0)
export function courtLight(forum,renderer){
 const res=768
 const target=new WebGLRenderTarget(res,res,{generateMipmaps:true,minFilter:LinearMipmapLinearFilter})
 const scene=new Scene(),camera=new Camera()
 const mat=new ShaderMaterial({side:DoubleSide,
  vertexShader:`varying float level;
   void main(){
    level=((modelMatrix*vec4(position,1.)).y+3.)/14.;
    // The revolving inner rings move past this fixed shadow.
    gl_Position=uv.x>5.5?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`varying float level;
   void main(){gl_FragColor=vec4(level,1.,0.,1.);}`
 })
 for(const section of Array.isArray(forum)?forum:[forum]){
  const proxy=new Mesh(section.geometry,mat)
  proxy.matrixAutoUpdate=false
  proxy.frustumCulled=false
  section.updateMatrix()
  proxy.matrix.copy(section.matrix)
  proxy.matrixWorldNeedsUpdate=true
  scene.add(proxy)
 }
 const {x,y,z}=courtProjection,u=2*z
 camera.projectionMatrix.set(u,-x*u,0,-courtCenter.x*u,0,-y*u,u,-courtCenter.y*u,0,-.08,0,0,0,0,0,1)
 let ready=false
 const reset=()=>{ready=false}
 renderer.domElement?.addEventListener?.('webglcontextrestored',reset)
 function expose(eye){
  if(ready||eye.x>28||Math.abs(eye.z+6.85)>35)return
  const before=renderer.getRenderTarget()
  try{
   renderer.setRenderTarget(target)
   renderer.render(scene,camera)
   ready=true
  }finally{
   renderer.setRenderTarget(before)
  }
 }
 return {target,expose}
}
export const courtShadowGLSL=`
 uniform sampler2D courtMask;
 uniform vec3 courtProjection,courtCenter;
 float beneathRuins(vec3 point){
  vec2 uv=.5+(point.xz-point.y*courtProjection.xy-courtCenter.xy)*courtProjection.z;
  vec2 border=abs(uv-.5);
  float edge=1.-smoothstep(.40,.493,max(border.x,border.y));
  if(edge<=0.||point.x>-.4)return 0.;
  vec2 cover=textureLod(courtMask,uv,1.14).rg;
  float above=14.*cover.r/max(.002,cover.g)-3.-point.y;
  return edge*cover.g*smoothstep(.09,.49,above)*(1.-.35*mood.x-.62*mood.y);
 }
`
export const bottomContactGLSL=`
 uniform sampler2D seabedMask;
 uniform vec3 seabedUV;
 float bedContact(vec3 point){
  vec2 uv=seabedUV.xy+point.xz*seabedUV.z;
  float close=textureLod(seabedMask,uv,.76).r*15.9375-8.-point.y;
  float broad=textureLod(seabedMask,uv,2.3).r*15.9375-8.-point.y;
  return .44*smoothstep(.073,.82,close)+.21*smoothstep(.19,1.32,broad);
 }
`
