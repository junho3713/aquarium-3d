import {walrus,whale} from './east-arctic.js'
import {elasmo,shelled} from './east-reptiles.js'
import {ray,crustacean} from './east-benthos.js'
import {fish} from './east-fish.js'

// The other three residents share the full tunnel meshes via tankSchool.
export function species(id){
 switch(id){
  case 'walrus':return walrus
  case 'narwhal':case 'beluga':return whale(id==='narwhal')
  case 'elasmo':return elasmo
  case 'archelon':case 'softshell':return shelled(id==='softshell')
  case 'lagoon-ray':return ray
  case 'fiddler':case 'hermit':return crustacean(id==='fiddler')
  case 'mudskipper':case 'rockskipper':case 'archer':
  case 'koi':case 'goldfish':return fish(id)
  default:throw new Error('Missing east gallery model '+id)
 }
}
