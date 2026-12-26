// Match the order of the cards exactly. Saved animals keep the order in
// which the visitor collected them, even with a room or tag filter active.
export function guideOrder(results,saved){
 if(!saved)return results
 const rows=new Map(results.map(a=>[a.id,a]))
 return Array.from(saved,id=>rows.get(id)).filter(Boolean)
}

// Keep open-ocean passes short so the tracking camera stays in its window.
// Allow a complete blink, colour change, feeding or breathing cycle in
// slower displays. The guide never takes over the visitor's lighting.
const linger={
 'seal-close':41,'tree-worms':37,'gentoo-pair':18,'vampire-squid':27,
 'otter-close':18,barreleye:19,moray:20,cuttlefish:23,dugong:34,
 'garden-eel':22,'spider-crab':20,'comb-jelly':19,'flower-hat':18,remora:16,
 clown:21,'anemone-shrimp':18
}
export function guideTour(animals,saved=false){
 return {
  guide:true,title:saved?'찜한 생물':'도감 산책',
  shots:animals.map(({id,name,room,tags})=>({
   id,title:tags.includes('고대 생물')?name+' · 가상 복원':name,
   duration:linger[id]??(room===1?13:16)
  }))
 }
}
