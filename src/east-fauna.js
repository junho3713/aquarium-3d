import {walrus} from './east-walrus.js'
import {whale} from './east-arctic.js'
import {elasmo} from './elasmosaurus.js'
import {archelon} from './archelon.js'
import {softshell} from './east-reptiles.js'
import {ray,crustacean} from './east-benthos.js'
import {fish} from './east-fish.js'

// The turtle and reef shark share the tunnel meshes. The gallery
// mosasaur has its own geometry and uses the marine skin sampler.
export function species(id){
 switch(id){
  case 'walrus':return walrus
  case 'narwhal':case 'beluga':return whale(id==='narwhal')
  case 'elasmo':return elasmo
  case 'archelon':return archelon
  case 'softshell':return softshell
  case 'lagoon-ray':return ray
  case 'fiddler':case 'hermit':return crustacean(id==='fiddler')
  case 'mudskipper':case 'rockskipper':case 'archer':
  case 'koi':case 'goldfish':return fish(id)
  default:throw new Error('Missing east gallery model '+id)
 }
}
