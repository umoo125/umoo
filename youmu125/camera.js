import * as THREE from './vendor/three.module.js';
import {bounds} from './navigation.js';
export function fitModelCamera(camera,aspect,zoom){
 camera.updateMatrixWorld();const inv=camera.matrixWorldInverse;
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
 for(const x of [bounds.min[0],bounds.max[0]])for(const y of [bounds.min[1],bounds.max[1]])for(const z of [bounds.min[2],bounds.max[2]]){const v=new THREE.Vector3(x,y,z).applyMatrix4(inv);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);}
 const half=Math.max((y1-y0)/2,(x1-x0)/2/aspect)*1.22/zoom,cx=(x0+x1)/2,cy=(y0+y1)/2;
 camera.left=cx-half*aspect;camera.right=cx+half*aspect;camera.top=cy+half;camera.bottom=cy-half;camera.updateProjectionMatrix();
}
