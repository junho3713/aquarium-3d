import {animals} from '../src/animal-index.js'
import {reefIds} from '../src/reef-profiles.js'

// Same grid as src/field-guide.js and tests/animal-index.mjs.
const width=288,height=192,cols=6

// Camera overrides keyed by observation stop, independent of the card order.
// [simulation seconds, crop magnification, centre x, centre y], origin top left.
// The default is [0, 1, .5, .5], the whole frame.
const shots={
 tuna:[0,1.96,.315,.555], marlin:[0,1.36], turtle:[19.85,1.55],
 'giant-grouper':[0,1.2], napoleon:[0,1.2], sardine:[5.8,2.15],
 mandarin:[0,1.14],
 'watchman-goby':[0,1.38,.625,.5], 'pistol-shrimp':[0,1.32,.427,.555],
 emperor:[0,1.2], 'emperor-young':[0,1.2],
 'yellow-tang':[0,1.17], foxface:[0,1.36], 'sailfin-tang':[0,1.19],
 unicornfish:[0,1.57], banggai:[0,1.09], 'neon-damsel':[0,1.33],
 'orca-close':[0,1.12], dolphin:[1,1.02], whaleshark:[0,1.05],
 manta:[3,1.68,.478,.5], ray:[3,1.137], whale:[0,1.32,.462,.55], blue:[0,1.11],
 white:[0,1.07], hammer:[7,1.04], tip:[3,1.045], mola:[0,1.05],
 squid:[2,1.04], jelly:[0,1.45,.509,.395], clown:[3.6,1.45],
 copperband:[2.5], trevally:[9], damsel:[12,1.38], anthias:[5.8,1.22], bannerfish:[1.6,1.01], 'eel-catfish':[1.8,1.35], mackerel:[4,1.29], bait:[36,1.33,.493,.483],
 'clam-close':[0,1.18], 'canyon-moray':[1,1.05], lobster:[0,1.12],
 mega:[0,1.09], liv:[.3,1.05], 'moon-jelly':[0,1.48,.598,.36],
 seahorse:[0,1.07], 'garden-eel':[2,1.02], 'spider-crab':[5.5,1.048], adelie:[3.1,1.3,.47,.53],
 'gentoo-pair':[3.83,1.33,.5,.524], 'king-family':[0,1.18],
 goldfish:[1.27,1.44,.464,.495], softshell:[.12,1.11,.498,.52],
 'seal-close':[.14,1.57,.488,.506], angler:[0,1.37], isopod:[2,1.015],
 medusa:[3,1.062], pirarucu:[1.5,1.19,.448,.506], arowana:[16.5,1.39,.541,.485],
 piranha:[21.5,2.12,.5,.5], discus:[13.5,1.47,.503,.517], 'otter-close':[0,1.116,.526,.477],
 'spotted-jelly':[0,1.045], 'flower-hat':[3,1.075], 'comb-jelly':[0,1.09],
 'eagle-ray':[4.8,1.047], nautilus:[1.2,1.085], ammonite:[0,1.063],
 barreleye:[1.4,1.32,.507,.51], 'vampire-squid':[5.48,1.14,.514,.535],
 lanternfish:[0,1.18,.5,.53],
 'sea-fan':[0,1.08], 'blue-star':[0,1.115], 'tree-worms':[2,1.54,.5,.474],
 wrasse:[7.38,1.461], 'sea-urchin':[0,1.1],
 dugong:[9,1.14,.5,.49], rabbitfish:[0,1.39,.5,.49],
 remora:[6.8,1.2,.5,.52], 'anemone-shrimp':[1.1,1.18],
 andrias:[2.2], ayu:[.9], 'river-shrimp':[1.78,1.72],
 archer:[9,1.49,.517,.51], mudskipper:[.4,1.062], rockskipper:[.6,1.036],
 fiddler:[1.08,1.073], hermit:[.2], 'lagoon-ray':[2,1.095], 'island-turtle':[1.32,1.165],
 'mosa-pass':[16.5,1.155], elasmo:[17.35,1.16], archelon:[.82,1.26,.48,.52],
 beluga:[1.5,1.17], narwhal:[17.25,1.082], walrus:[.82,1.08]
}

export function guideShot(id){
 const [time=0,scale=1,x=.5,y=.5]=shots[id]??[]
 const edge=.5/scale
 if(![time,scale,x,y].every(Number.isFinite)||scale<1||Math.min(x,y,1-x,1-y)<edge)
  throw Error('사진 범위를 확인하세요 — '+id)
 return {time,scale,x,y}
}

function preview(sheet){
 // The aquarium still uses its DOM during draw(). Disable its shortcuts and
 // controls while keeping the atlas itself scrollable and keyboard accessible.
 for(const child of document.body.children)child.inert=true
 addEventListener('keydown',e=>e.stopImmediatePropagation(),true)
 document.title='생물 도감 사진 촬영'
 const page=document.createElement('main'),bar=document.createElement('header')
 const status=document.createElement('span'),save=document.createElement('a')
 page.style.cssText='position:fixed;inset:0;overflow:auto;z-index:9999;background:#041927'
 bar.style.cssText='position:sticky;top:0;display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:16px 4%;background:#09273b'
 status.style.cssText='flex:1 1 240px'
 status.setAttribute('role','status')
 save.style.cssText='background:#91edff;color:#061e30;padding:10px 16px;border-radius:10px;font-weight:bold;text-decoration:none'
 save.textContent='WebP 다운로드'
 save.download='observations-preview.webp'
 save.hidden=true
 sheet.style.cssText='width:100%;max-width:'+sheet.width+'px;margin:auto;height:auto;cursor:default;touch-action:auto'
 sheet.onpointermove=e=>{
  const col=Math.floor(e.offsetX/sheet.clientWidth*cols)
  const row=Math.floor(e.offsetY/sheet.clientHeight*(sheet.height/height))
  const animal=animals[row*cols+col]
  sheet.title=animal?animal.name+' · '+animal.id:''
 }
 bar.append(status,save)
 page.append(bar,sheet)
 document.body.append(page)
 return {status,save}
}

export async function renderGuide({renderer,camera,bubbleScale,shoot,cover=false}){
 const sheet=document.createElement('canvas')
 sheet.width=cover?1920:width*cols
 sheet.height=cover?1080:height*Math.ceil(animals.length/cols)
 const {status,save}=preview(sheet)
 if(cover){
  document.title='수족관 입구 사진 촬영'
  sheet.onpointermove=null
  save.download='entrance-preview.webp'
 }
 try{
  const ctx=sheet.getContext('2d')
  ctx.imageSmoothingQuality='high'
  renderer.setDrawingBufferSize(cover?2880:width*2,cover?1620:height*2,1)
  camera.aspect=cover?16/9:width/height;camera.fov=60
  bubbleScale.value=cover?1.21:.75
  const source=renderer.domElement
  if(cover){
   status.textContent='수족관 입구 · 고래상어'
   await new Promise(requestAnimationFrame)
   shoot('whaleshark',0,true)
   if(renderer.getContext().isContextLost())throw Error('WebGL 연결이 끊겼습니다.')
   ctx.drawImage(source,0,0,sheet.width,sheet.height)
  }else for(const [i,{name,id}] of animals.entries()){
   const {time,scale,x,y}=guideShot(id)
   status.textContent='생물 도감 · '+(i+1)+' / '+animals.length+' · '+name+' ('+id+')'
   await new Promise(requestAnimationFrame)
   const cameraStop={whale:'whale-family',blue:'blue-close',white:'white-close',mega:'mega-close',damsel:'damsel-close',anthias:'anthias-close',bannerfish:'bannerfish-close','eel-catfish':'eel-catfish-close',mackerel:'mackerel-close',sardine:'sardine-close'}
   shoot(reefIds.includes(id)?id+'-close':cameraStop[id]||id,time)
   // Copy immediately, while the default WebGL framebuffer is still valid.
   if(renderer.getContext().isContextLost())throw Error('WebGL 연결이 끊겼습니다.')
   const w=source.width/scale,h=source.height/scale
   ctx.drawImage(source,x*source.width-w/2,y*source.height-h/2,w,h,
    i%cols*width,Math.floor(i/cols)*height,width,height)
  }
  const blob=await new Promise(resolve=>sheet.toBlob(resolve,'image/webp',.89))
  if(blob?.type!=='image/webp')throw Error('이 브라우저에서 WebP를 저장할 수 없습니다.')
  save.href=URL.createObjectURL(blob)
  save.hidden=false
  status.textContent=(cover?'입구 사진':'도감 사진 '+animals.length+'장')+' · '+sheet.width+' × '+sheet.height+' px · '+Math.ceil(blob.size/1024)+' KiB'
 }catch(error){
  status.textContent+=' · 촬영 중단 — '+error.message
  console.error(error)
 }
}
