import * as T from 'three'

// Keep a print run local to its gallery. Opposite approaches to a door or a
// curved tank can use the same ink and lettering, with independent transforms.
const prints=new WeakMap()

function print(parent,y,width,height,title,english,accent){
 // Eye-level labels, doorway headers and ceiling banners have progressively
 // greater minimum viewing distances. Give even the slender case labels a
 // floor on *height* so the secondary type stays at least 21 px up close.
 const [density,minHeight]=y<2.75?[240,128]:y<3.55?[192,112]:[144,104]
 const w=Math.min(1024,16*Math.ceil(width*Math.max(density,minHeight/height)/16))
 const h=Math.round(w*height/width)
 const key=JSON.stringify([w,h,title,english,accent])
 let batch=prints.get(parent)
 if(!batch)prints.set(parent,batch=new Map())
 if(batch.has(key))return batch.get(key)

 const canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 // Print once to system memory. Uploading dozens of GPU-backed canvases
 // to a second context otherwise stalls the first view down a corridor.
 const c=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
 const line=Math.max(1,Math.round(w*6/1024))
 c.fillStyle='#06121e';c.fillRect(0,0,w,h)
 c.fillStyle=accent;c.fillRect(0,h-line,w,line)
 c.textAlign='center';c.textBaseline='middle'
 c.font='600 '+Math.round(h*.39)+'px "Malgun Gothic",sans-serif'
 c.fillStyle='#edffff';c.fillText(title,w/2,h*.365,w*945/1024)
 c.font='bold '+Math.round(h*.164)+'px Arial'
 c.fillStyle=accent;c.fillText(english,w/2,h*.768,w*940/1024)
 const map=new T.CanvasTexture(canvas)
 // Keep trilinear mip filtering, especially for oblique views down a hall.
 map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
 const material=new T.MeshBasicMaterial({map})
 batch.set(key,material)
 return material
}

export function sign(parent,x,y,d,width,height,title,english,accent,rotation=0,radius=0){
 const geometry=radius?new T.CylinderGeometry(radius,radius,height,36,1,true,-width/(2*radius),width/radius):
  new T.PlaneGeometry(width,height)
 const o=new T.Mesh(geometry,print(parent,y,width,height,title,english,accent))
 o.position.set(x,y,-d);o.rotation.y=rotation;parent.add(o)
}
