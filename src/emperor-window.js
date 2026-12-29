import {Vector3} from 'three'
import {first,step,floorY,R} from './course.js'
import {reefPilot,pilotPoint} from './reef-behavior.js'
import {emperorReef} from './emperor-reef.js'

const ledge=first+3.5*step
export function emperorGarden(material,loc){
 const batch=emperorReef({material})
 const center=loc(ledge,5.48,.94)
 batch.position.copy(center)
 batch.rotation.y=-Math.PI/2-ledge/R
 batch.updateMatrix()
 const bounds=batch.geometry.boundingBox.clone().applyMatrix4(batch.matrix)
 return {batch,center,bounds}
}

// The young fish shelters by the sponges. The adult has a longer
// patrol along the face of the reef. Switching lenses never resets either.
export function emperorPane(id,seed){
 const young=id==='emperor-young'
 const station=ledge+(young?-1.35:.38)
 const lateral=young?4.16:3.94,level=young?2.04:2.22
 const pilot=reefPilot(id,station,lateral,level,seed^(young?0xe31a:0x4d2c))
 const route=time=>pilotPoint(pilot,time,new Vector3())
 const alternate=young?'emperor':'emperor-young'
 const label=young?'성어 보기':'어린 물고기 보기'
 return {station,offset:1.66,length:pilot.profile.length,route,pilot,height:level-floorY(station),lateral,alternate,label}
}

// Still mode sees the full patrol, even at its closest approach to the glass.
export function emperorStillZoom(pane,range,camera){
 const {width,rise,depth,length}=pane.pilot.profile
 const span=Math.min(1/(rise+.7*length),camera.aspect/(width+.7*length))
 return Math.max(.6,(range-depth)*span*Math.tan(camera.fov*Math.PI/360))
}
