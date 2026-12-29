import {east} from './east-route.js'

// Local distances use the same origin as the gallery walls, past the
// glass link. Only prime rooms that can open up around the next corner.
export function neighbours(room,x,d){
 switch(room){
  case 1:return d<52?1<<2:0
  case 2:return (d<12?1<<1:0)|(d>10&&x>1?1<<3:0)|(d>10&&x< -1?1<<7:0)
  case 3:return (x<16?1<<2:0)|(x>14?1<<4:0)
  case 4:return (d>21?1<<5:0)|(x<26?1<<3:0)
  case 5:return (d<34?1<<4:0)|(x<27?1<<9:0)
  case 7:return (d>16?1<<8:0)|(1<<2)|(Math.abs(d-18.95)<3.4?(1<<3)|(1<<4):0)
  case 8:return (d<32?1<<7:0)|(x> -17?1<<9:0)
  case 9:return (x< -4?1<<8:0)|(x>13?1<<5:0)|(d>33?1<<10:0)
  case 10:return (d<47?1<<9:0)|(x<3?1<<12:0)|(x>6?1<<11:0)
  case 11:return (x<21?1<<10:0)|(x>27?1<<13:0)
  case 12:return x> -12?1<<10:0
  default:{
   let mask=x<43?1<<11:0
   for(const area of east)if(x>area.west-10&&x<area.east+10)mask|=1<<area.room
   return mask
  }
 }
}

// Keep speculative work out of the input handler. If the visitor changes
// direction before the callback runs, only the latest neighbours matter.
export function walkAhead(paint,schedule){
 return roomQueue(room=>{
  if(paint.needs(room))paint.warm(room)
 },schedule)
}

export function roomQueue(start,schedule){
 let wanted=0,started=0,scheduled=false
 function enqueue(){
  const remaining=wanted&~started
  if(!remaining||scheduled)return
  scheduled=true
  schedule(()=>{
   scheduled=false
   const pending=wanted&~started
   if(!pending)return
   const room=pending&-pending
   started|=room
   start(room)
   enqueue()
  })
 }
 return mask=>{
  wanted=mask
  enqueue()
 }
}

// Space out late texture uploads. Loading an adjacent gallery often
// decodes several large images together in the same event-loop turn.
export function uploadQueue(upload,schedule){
 const queue=[]
 let scheduled=false
 function enqueue(){
  if(scheduled||!queue.length)return
  scheduled=true
  schedule(()=>{
   scheduled=false
   queue.shift()?.()
   enqueue()
  })
 }
 return texture=>{
  let run
  const done=new Promise((resolve,reject)=>{
   run=()=>{
    try{upload(texture);resolve()}
    catch(error){reject(error)}
   }
  })
  // Side windows go ahead of speculation but still use one idle slice
  // per texture. A blocking visit must also finish in a hidden tab where
  // animation frames may have stopped. Never upload twice on promotion.
  done.promote=urgent=>{
   const index=queue.indexOf(run)
   if(index<0)return
   queue.splice(index,1)
   if(urgent)queueMicrotask(run)
   else queue.unshift(run)
  }
  queue.push(run)
  enqueue()
  return done
 }
}
