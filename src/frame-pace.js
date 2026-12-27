// A single delayed render should not make the next few camera steps
// leap. Bound the increase, then converge on a sustained slower cadence.
// Use the same clock for walking, following, fish and a moving deck.
export function frameStep(previous,elapsed){
 if(elapsed<=0)return previous
 const sample=Math.min(.046,elapsed)
 if(!previous)return Math.min(sample,1/60)
 const delta=sample-previous
 return previous+Math.min(previous*.115,delta*.22)
}
