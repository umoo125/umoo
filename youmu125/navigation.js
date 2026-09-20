export const drawings={
 front:{title:'正立面',number:'01',src:'assets/elevation-front-right.jpg',redraw:'assets/redraw-front-right.png',half:'first',photo:'assets/photo-front.jpg',photoNote:'正面現況照片・2019 年',angle:0,description:'中央入口與兩側窗戶構成正面的主要節奏。二樓陽台與屋頂女兒牆，形成兩道水平帶。',anchor:[5.25,4.5,1.2],normal:[0,0,1]},
 right:{title:'右立面',number:'02',src:'assets/elevation-front-right.jpg',redraw:'assets/redraw-front-right.png',half:'second',photo:'assets/photo-right.jpg',photoNote:'右側現況照片・2019 年',angle:Math.PI/2,description:'層高：一樓 3.60 m、二樓 3.40 m。右側開窗依樓層配置，二樓可見大小不同的窗型。環繞陽台把正面與背面連成一體。',anchor:[11.65,4.5,-4.5],normal:[1,0,0]},
 back:{title:'背立面',number:'03',src:'assets/elevation-back-left.jpg',redraw:'assets/redraw-back-left.png',half:'first',photo:'assets/photo-back.jpg',photoNote:'背面與右側轉角現況照片・2019 年',angle:Math.PI,description:'背面延續左右開窗與中央小窗的配置。屋頂樓梯間位於後側中央，與樓層動線相接。',anchor:[5.25,4.5,-10.2],normal:[0,0,-1]},
 left:{title:'左立面',number:'04',src:'assets/elevation-back-left.jpg',redraw:'assets/redraw-back-left.png',half:'second',photo:'assets/photo-left.jpg',photoNote:'左側與正面轉角現況照片・2019 年',angle:-Math.PI/2,description:'左侧設有側門，與室內橫向通道相接。照片保留既有窗框、設備與生活使用的痕跡。'.replace('左侧','左側'),anchor:[-1.2,4.5,-4.5],normal:[-1,0,0]},
 first:{title:'一樓平面',number:'05',src:'assets/plan-1f.jpg',redraw:'assets/redraw-1f.png',half:null,description:'中央入口連接橫向通道，兩側各有前後空間，樓梯集中在後側中央。原圖未註明房間用途。',anchor:[5.25,1.1,-3],normal:[0,1,0]},
 second:{title:'二樓平面',number:'06',src:'assets/plan-2f.jpg',redraw:'assets/redraw-2f.png',half:null,description:'二樓延續中央樓梯與兩側空間的配置。切換樓層可看見隔間及楼梯位置。'.replace('楼梯','樓梯'),anchor:[5.25,4.7,-3],normal:[0,1,0]}
};
export const route=['front','right','back','left','first','second'];
export function wrap(a){return Math.atan2(Math.sin(a),Math.cos(a));}
export function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
export function nearestSide(yaw){const n=((Math.round(yaw/(Math.PI/2))%4)+4)%4;return ['front','right','back','left'][n];}
export function targetFor(key){const d=drawings[key];if(!d)throw Error('Unknown drawing');return {yaw:d.angle??-.15,tilt:d.angle===undefined?1.42:.20,level:key==='first'?'1F':key==='second'?'2F':'all'};}
// Local model axes are X right, Y rear, Z up. Display uses X right, Y up, Z front.
export function positionOf(p){return [p.x+p.w/2,p.z+p.h/2,-p.y-p.d/2];}
export function drawingForPart(p,normal){if(Math.abs(normal.y)>.65)return p.group==='1F'?'first':'second';if(Math.abs(normal.x)>Math.abs(normal.z))return normal.x>0?'right':'left';return normal.z>0?'front':'back';}
export function isVisible(p,level){return level==='all'||p.group==='Site'||p.group===level;}
export const bounds={min:[-1.4,-.25,-10.4],max:[11.9,9.3,1.4]};
export function tourNext(current,delta){return route[(Math.max(0,route.indexOf(current))+delta+route.length)%route.length];}
