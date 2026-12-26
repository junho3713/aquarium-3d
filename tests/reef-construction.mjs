import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {foliose,rockBuilder} from '../src/reef-colonies.js'

test('a warmed rock resolution needs no more icospheres and yields independent geometry',t=>{
 const clone=t.mock.method(T.IcosahedronGeometry.prototype,'clone')
 const rock=rockBuilder(),at=new T.Vector3(1.53,-.117,-2.77)
 const make=detail=>rock(at,1.6,.73,1.27,[.8,.7,.5],detail,19.78,.135)
 const first=make(3)
 make(1)
 clone.mock.resetCalls()
 const other=make(3)
 first.index.array.fill(0)
 for(const attr of Object.values(first.attributes))attr.array.fill(0)
 const last=make(3)
 assert.equal(clone.mock.callCount(),0)
 assert.deepEqual(last.index.array,other.index.array)
 assert.notDeepEqual(last.index.array,first.index.array)
 for(const key of ['position','normal','uv','tint']){
  assert.deepEqual(last.attributes[key].array,other.attributes[key].array)
  assert.notDeepEqual(last.attributes[key].array,first.attributes[key].array)
 }
})

// Independently sample every vertex using the original continuous surface,
// including both poles and the seam. The shipwreck shares its pole vertices.
const {cos,sin,PI}=Math
function direct(p,r,phase,lean,u,t){
 const a=2*PI*u,s=t===1?0:sin(t*PI)
 const d=sin(5*a+phase)+.49*sin(9*a-phase*1.87)
 const lobe=.143*cos(3*a-phase)+.071*sin(2*a+phase*1.87)+.071*d
 const radius=r*s*(.937+lobe),at=radius*cos(a),across=radius*sin(a)
 const wave=(.068+.044*sin(phase*2.48))*d+.047*sin(3*a+phase*1.87)
 const rise=(.20+.126*cos(phase*1.3))*s+wave*s+.186*sin(phase+.71)*cos(a+phase)
 const height=r*(.062*cos(t*PI)*(1.47-.92*s)+s*rise)
 return [p.x+at+.176*across*sin(phase),p.y+height+lean*across,p.z+across*(.85+.126*sin(phase))]
}
function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)p.setXYZ(j*(n+1)+i,...fn(i/n,j/m))
 g.computeVertexNormals()
 return g
}

test('wreck, main reef and living shelf retain every original plate position and growth value',()=>{
 const center=new T.Vector3(-1.36,0,3.12)
 for(const [n,m] of [[15,4],[29,10],[35,8]])for(const phase of [-2.94,0,.738,6.15]){
  const args=[center,.48,phase,-.126],g=foliose(grid,...args,n,m)
  const positions=[],growth=[]
  for(let j=0;j<=m;j++){
   const count=m===4?(j===0||j===m?1:n):n+1
   for(let i=0;i<count;i++){
    positions.push(...direct(...args,i/n,j/m))
    growth.push(3,j===m?0:sin(j*PI/m))
   }
  }
  assert.deepEqual(g.attributes.position.array,new Float32Array(positions))
  assert.deepEqual(g.attributes.uv.array,new Float32Array(growth))
  if(m===4){
   const stock=g.clone()
   stock.computeVertexNormals()
   assert.deepEqual(g.attributes.normal.array,stock.attributes.normal.array)
  }
 }
})
