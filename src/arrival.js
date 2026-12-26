// Yield only between finished batches. The following task can run even in
// a hidden tab, where requestAnimationFrame would indefinitely stall setup.
function yieldTask(){
 if(globalThis.scheduler?.yield)return globalThis.scheduler.yield()
 return new Promise(resolve=>setTimeout(resolve,0))
}

export function arrival(meter,status,next=yieldTask){
 let files=0,total=0,phase=0,finished=false
 function report(){
  if(finished)return
  // Use actual completed work. Don't finish the meter until the first
  // render, even when the texture cache satisfies every request at once.
  meter.value=phase+(total?28*files/total:0)
 }
 return {
  files(n){total=n;report()},
  loaded(){files++;report()},
  async stage(weight,message){
   phase+=weight
   report()
   if(message)status.textContent=message
   await next()
  },
  async gallery(sequence){
   for(let batch=sequence.next();;batch=sequence.next()){
    if(batch.done)return batch.value
    await this.stage(15/8,batch.value)
   }
  },
  finish(){finished=true;meter.value=meter.max}
 }
}

// Attach a rejection handler before the next yield. A failed download or
// shader can complete before the rest of the scene has even been built.
export function pending(work){
 let failure
 const result=Promise.all(work).catch(error=>{failure={error}})
 return async()=>{
  const value=await result
  if(failure)throw failure.error
  return value
 }
}
