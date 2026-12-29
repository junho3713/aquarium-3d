/* Local contact sheet renderer. See guide-photos.md. */
const fs=require('node:fs')
const http=require('node:http')
const path=require('node:path')
const esbuild=require('esbuild')
const src=path.resolve(__dirname,'../src'),docs=path.resolve(__dirname,'../docs')

// Keep the capture hooks out of the public bundle. If startup changes, stop
// before serving the normal animation loop in place of the still renderer.
function bundle(){
 let scene=fs.readFileSync(path.join(src,'ocean.js'),'utf8')
 function patch(before,after){
  if(scene.split(before).length!==2)throw Error('Check the guide camera hook in src/ocean.js — '+before)
  scene=scene.replace(before,()=>after)
 }
 // Stills need the same camera positions on every machine, even when the
 // visitor's preference would substitute a static, wider in-game viewpoint.
 patch("const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches","const reduced=false")
 // Give the discus a repeatable side profile in the guide only.
 patch('const behaviorSeed=Math.floor(Math.random()*0x100000000)','const behaviorSeed=21')
 patch('last=performance.now();frame(last);',`
  removeEventListener('resize',resize)
  // One synchronous shutter pass per stop. Resolve deferred rooms first.
  await roomPaint.load(tunnel|galleryRooms|abyss)
  renderGuide({renderer,camera,bubbleScale,cover:location.search==='?cover',shoot(id,time,cover){
   t=time
   // Keep the shoal and the chosen silver fish in frame regardless
   // of which bank a normal visit starts on or which card came first.
   const river=riverViews.has(id)
   if(river)annex.riverClock.offset=0
   lookAtAnimal(id,river,id==='arowana'?{riverSlot:4}:id==='piranha'?{shoalSlot:7}:null)
   if(id==='archer'){
    // The live shortcut cues the nearest hunt. Keep the guide at the
    // specified turn of the return loop, independent of the previous shot.
    annex.targets.get(id).leap.offset=0
    watchBloom()
    yaw=tarYaw;pitch=tarPitch
   }
   if(id==='remora')escorts.clock.offset=.25
   if(cover&&watch)watch.clear=true
   // Settle the tracking camera and the scene culling at one fixed instant.
   for(let pass=0;pass<3;pass++){
    // Small brook residents only have a live pose after the first draw.
    if(pass&&annex.targets.get(id)?.info.room===12){
     watchBloom()
     yaw=tarYaw;pitch=tarPitch
    }
    zoom=camera.zoom=clamp(baseZoom(),zoomLimit(),zoomGoal)
    camera.updateProjectionMatrix()
    draw()
   }
  }});
 `)
 const contents="import {renderGuide} from '../tools/guide-photos.js'\n"+scene
 return esbuild.buildSync({stdin:{contents,resolveDir:src,sourcefile:'guide-scene.js'},
  bundle:true,format:'iife',write:false}).outputFiles[0].contents
}

// Only the local page, its styles and scene textures are routable. No request
// data is used as a file name, and the generated sheet stays in the browser.
const routes=new Map([['/scene.js',['text/javascript',bundle()]]])
function asset(url,file,type){
 routes.set(url,[type,fs.readFileSync(path.join(docs,file))])
}
asset('/','index.html','text/html; charset=utf-8')
for(const name of ['album.css','discovery.css','guide.css'])asset('/'+name,name,'text/css')
const types={jpg:'image/jpeg',webp:'image/webp',png:'image/png'}
for(const file of fs.readdirSync(path.join(docs,'assets'),{withFileTypes:true})){
 const ext=/^[a-z0-9-]+\.(jpg|png|webp)$/.exec(file.name)?.[1]
 if(file.isFile()&&ext&&file.name!=='observations.webp')
  asset('/assets/'+file.name,'assets/'+file.name,types[ext])
}

const server=http.createServer((req,res)=>{
 const host='127.0.0.1:'+server.address().port
 if(req.headers.host!==host||(req.headers.origin&&req.headers.origin!=='http://'+host))
  return res.writeHead(403).end()
 if(req.method!=='GET')return res.writeHead(405,{Allow:'GET'}).end()
 const name=req.url.split('?',1)[0],route=routes.get(name)
 if(!route||(name==='/'&&req.url!=='/'&&req.url!=='/?cover'))return res.writeHead(404).end()
 res.writeHead(200,{
  'Content-Type':route[0],
  'Cache-Control':'no-store',
  'X-Content-Type-Options':'nosniff',
  'Cross-Origin-Resource-Policy':'same-origin',
  'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; frame-ancestors 'none'; base-uri 'none'; object-src 'none'"
 })
 res.end(route[1])
})
server.listen(0,'127.0.0.1',()=>{
 console.log('도감 사진 촬영  http://127.0.0.1:'+server.address().port+'/')
 console.log('입구 사진 촬영  http://127.0.0.1:'+server.address().port+'/?cover')
 console.log('촬영이 끝나면 브라우저에서 WebP를 다운로드하세요. 서버 종료는 Ctrl+C입니다.')
})
