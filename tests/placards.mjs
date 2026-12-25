import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {sign} from '../src/placards.js'

// Match the minimal canvas API in habitats.mjs. Record the print instructions
// so that the layout can be checked without relying on an installed font.
function gallery(t){
 const canvases=[]
 const original=globalThis.document
 globalThis.document={createElement(type){
  assert.equal(type,'canvas')
  const text=[],rect=[]
  const canvas={text,rect,getContext:()=>({
   fillText(...args){text.push({args,font:Number(this.font.match(/(\d+)px/)[1]),color:this.fillStyle})},
   fillRect(...args){rect.push(args)}
  })}
  canvases.push(canvas)
  return canvas
 }}
 t.after(()=>{
  if(original===undefined)delete globalThis.document
  else globalThis.document=original
 })
 return {scene:new T.Group(),canvases}
}

test('narrow wall placards keep both lines of type, accent and filtering at close range',t=>{
 const {scene}=gallery(t)
 const title='넓적갑오징어',english='BROADCLUB CUTTLEFISH',accent='#ffb36a'
 sign(scene,20.4,2.51,15.405,1.942,.352,title,english,accent,-Math.PI/2)
 const [o]=scene.children,map=o.material.map
 assert.deepEqual(o.position.toArray(),[20.4,2.51,-15.405])
 assert.equal(o.rotation.y,-Math.PI/2)
 assert.equal(o.geometry.parameters.width,1.942)
 assert.equal(o.geometry.parameters.height,.352)
 assert.ok(map.isCanvasTexture&&map.generateMipmaps)
 assert.equal(map.minFilter,T.LinearMipmapLinearFilter)
 assert.equal(map.magFilter,T.LinearFilter)
 assert.equal(map.colorSpace,T.SRGBColorSpace)
 assert.ok(map.anisotropy>=4)
 const {text,rect,width:w,height:h}=map.image
 assert.ok(w<1024&&Math.abs(w*.352/1.942-h)<=.5)
 assert.deepEqual(rect[0],[0,0,w,h])
 assert.deepEqual(rect[1],[0,h-rect[1][3],w,rect[1][3]])
 assert.ok(Math.abs(rect[1][3]-w*6/1024)<=.5)
 assert.deepEqual(text[0].args,[title,w/2,h*.365,w*945/1024])
 assert.deepEqual(text[1].args,[english,w/2,h*.768,w*940/1024])
 assert.ok(text[0].font>=50&&text[1].font>=21)
 assert.equal(text[1].color,accent)
})

test('opposite faces of a wraparound sign share the print but retain their own radius and placement',t=>{
 const {scene,canvases}=gallery(t)
 const label=['꽃모자해파리','F L O W E R   H A T   J E L L Y','#9cffdc']
 for(const angle of [0,Math.PI])sign(scene,4.6,4.17,39,2.48,.414,...label,angle,1.665)
 const [a,b]=scene.children
 assert.equal(canvases.length,1)
 assert.equal(a.material,b.material)
 assert.equal(b.rotation.y,Math.PI)
 assert.equal(a.rotation.y,0)
 for(const o of [a,b]){
  const p=o.geometry.parameters
  assert.ok(p.openEnded)
  assert.equal(p.radiusTop,1.665)
  assert.equal(p.radiusBottom,1.665)
  assert.equal(p.height,.414)
  assert.equal(p.thetaStart,-2.48/(2*1.665))
  assert.equal(p.thetaLength,2.48/1.665)
 }
 sign(scene,0,4.17,15,2.48,.414,...label)
 assert.equal(scene.children[2].material.map,a.material.map)
 assert.equal(scene.children[2].geometry.type,'PlaneGeometry')
})

test('cache distinguishes titles, colors, print density and separate galleries',t=>{
 const {scene,canvases}=gallery(t)
 function door(parent=scene,y=3.076,title='09   빛의 해파리관',english='J E L L Y   G A L L E R Y',accent='#d4c5ff'){
  sign(parent,0,y,30,2.48,.501,title,english,accent)
 }
 door();door()
 assert.equal(canvases.length,1)
 door(scene,2.3)
 door(scene,undefined,'빛의 해파리관')
 door(scene,undefined,undefined,'JELLY GALLERY')
 door(scene,undefined,undefined,undefined,'#a6efc8')
 door(new T.Group())
 assert.equal(canvases.length,6)
 assert.ok(canvases[1].height>canvases[0].height)
})

test('representative print run cuts pixel storage by more than half while retaining long directional labels',t=>{
 const {scene,canvases}=gallery(t)
 const labels=[
  [1.65,.32,2.472,'02  열대 바다관  ↑','T R O P I C A L   S E A S'],
  [1.749,.333,2.445,'갯민숭달팽이','N U D I B R A N C H S'],
  [2.935,.776,3.092,'07  아마존 침수림  ↑','A M A Z O N    F L O O D E D    F O R E S T'],
  [2.88,.758,3.14,'04  펭귄관   ↑','P E N G U I N   C O A S T'],
  [2.156,.527,5.086,'←   펭귄관','P E N G U I N   C O A S T'],
  [3.85,.817,5.086,'일본거미게 수조','J A P A N E S E    S P I D E R    C R A B'],
  [4.35,.813,2.18,'북극 물범관  ←      09      →  해달 만','S E A L S       /       J E L L Y   G A L L E R Y       /       O T T E R S']
 ]
 let baseline=0
 for(const [w,h,y,title,en] of labels){
  sign(scene,0,y,0,w,h,title,en,'#aff1f5')
  baseline+=1024*Math.round(1024*h/w)
  const canvas=canvases.at(-1)
  assert.ok(canvas.text[1].font>=(y<2.75?21:17))
  assert.ok(Math.abs(canvas.height-canvas.width*h/w)<=.5)
 }
 assert.equal(canvases.at(-1).width,1024)
 assert.ok(canvases.reduce((n,c)=>n+c.width*c.height,0)<baseline/2)
})
