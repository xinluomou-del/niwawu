const review={
 "IP-01": {
  "full": {
   "path": "./glb/IP-01.glb",
   "sha256": "1dcb4b2d425a49091cb88a35ee01632d3c62177e25a731de961c7602cfd703bb",
   "bytes": 4051728,
   "triangles": 97374
  },
  "compact": {
   "path": "./glb/mobile/IP-01.glb",
   "sha256": "e257b0ff90b912907be819bdfeaced50cbbcfc990879caa462c7bd8e8ed2a2b3",
   "bytes": 1107352,
   "triangles": 41776
  }
 },
 "IP-02": {
  "full": {
   "path": "./glb/IP-02.glb",
   "sha256": "0aa2388de168b5375336f57f5f95100c4a8204d1b8021b2edb6ed23e295653f0",
   "bytes": 4307888,
   "triangles": 109516
  },
  "compact": {
   "path": "./glb/mobile/IP-02.glb",
   "sha256": "64039008caa86499db9c985439892159831bfd7afd22aa71a5ee8b5c46ac7db1",
   "bytes": 1197028,
   "triangles": 48518
  }
 },
 "IP-03": {
  "full": {
   "path": "./glb/IP-03.glb",
   "sha256": "6e74ca1bdd19a87976c01c4a74c1d5b4291f084d7e2d4135be1c58509a8e1faf",
   "bytes": 4346424,
   "triangles": 109662
  },
  "compact": {
   "path": "./glb/mobile/IP-03.glb",
   "sha256": "6ede8969394bf8a4cdef63f56d1e0acdc22c8e2c0ac6ccdaa0327f325294dc78",
   "bytes": 1201140,
   "triangles": 47804
  }
 },
 "IP-04": {
  "full": {
   "path": "./glb/IP-04.glb",
   "sha256": "4900d7a067c17707c13840aa468d1e96c9df8918a0230c0cc829743ad3d5bf09",
   "bytes": 4138432,
   "triangles": 102222
  },
  "compact": {
   "path": "./glb/mobile/IP-04.glb",
   "sha256": "7d143c56fca1b08d8cb407815003af99d65a452168b4afbdf9e1c9a7a59a1b86",
   "bytes": 1140892,
   "triangles": 44158
  }
 }
}
// Three.js resources are admitted per object, only after human review.
// For each reviewed GLB set verified, sha256 and credit together. Coordinates are GLB scene metres.
const slots = [
  ['OBJ-01','双角尖底泥哇呜','A09'],
  ['OBJ-02','鱼形泥哇呜','A08'],
  ['OBJ-03','六圈粗陶泥哇呜','A20'],
  ['IP-01','哇宝 · 泥土 EARTH','A15'],
  ['IP-02','哇宝 · 山野 NATURE','A02 / A22'],
  ['IP-03','哇宝 · 暖阳 SUNSHINE','A02 / A26'],
  ['IP-04','哇宝 · 音律 MELODY','A02 / A24']
]
const approved = {
  // 'OBJ-01': {verified:true, sha256:'...', credit:'...', hotspots:[]}
}
export const catalog = Object.freeze(slots.map(([id,name,reference])=>Object.freeze({
  id,name,reference, path:'./glb/'+id+'.glb', verified:false, sha256:null, credit:null,
  hotspots:[], preview:review[id]||null, ...approved[id]
})))
export const settings = Object.freeze({
  // An authored PBR roughness is preserved unless a deliberate override is supplied.
  roughness:null, metalness:null, exposure:1.0, sky:'#F2E9D9', ground:'#75462F',
  hemisphere:1.5, key:'#fff2dc', keyPower:2.1, fill:'#D8B98C', fillPower:.64,
  accent:'#D5A344', accentPower:.35
})

