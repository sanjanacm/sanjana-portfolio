import {useEffect,useRef,useState} from "react";
import * as THREE from "three";
import {projects} from "./data";

const spots=[[-7,-6],[7,-6],[-7,6],[7,6]];

export default function Drive(){
const ref=useRef(),keys=useRef({});
const [near,setNear]=useState(null);
useEffect(()=>{
const canvas=ref.current;
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true})}catch{return}
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x232150);
const camera=new THREE.PerspectiveCamera(50,1,.1,100);
scene.add(new THREE.AmbientLight(0xffffff,1.3));
const sun=new THREE.DirectionalLight(0xffffff,2);
sun.position.set(5,10,4);
scene.add(sun,new THREE.GridHelper(30,30,0x6a63b8,0x3a3678));
const box=(w,h,d,color,x,y,z,parent=scene)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color}));m.position.set(x,y,z);parent.add(m);return m};
const car=new THREE.Group();
box(1.1,.45,1.9,0xffb454,0,.5,0,car);
box(.9,.4,.9,0xf1efff,0,.9,.2,car);
[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([x,z])=>box(.25,.5,.5,0x0b0a1f,x,.25,z,car));
scene.add(car);
const gems=spots.map(([x,z],i)=>{
box(3,.1,3,0x4b45a0,x,.05,z);
const g=box(1,1,1,[0xffb454,0x6ee7b7,0xf472b6,0x60a5fa][i],x,1.6,z);
const c=document.createElement("canvas");c.width=512;c.height=96;
const t=c.getContext("2d");t.font="bold 56px sans-serif";t.textAlign="center";t.fillStyle="#fff";t.fillText(projects[i].name,256,64);
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));
s.scale.set(4,.75,1);s.position.set(x,3,z);scene.add(s);
return g});
let speed=0,angle=0,last=-1,id;
const set=v=>e=>{const k=e.key.toLowerCase().replace("arrow","");const d={w:"up",s:"down",a:"left",d:"right"}[k]||k;if(["up","down","left","right"].includes(d)){keys.current[d]=v;if(document.activeElement===canvas)e.preventDefault()}};
const on=set(true),off=set(false);
canvas.addEventListener("keydown",on);addEventListener("keyup",off);
const draw=()=>{
const k=keys.current,w=canvas.clientWidth,h=canvas.clientHeight;
renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
speed=(speed+(k.up?.012:0)-(k.down?.012:0))*.92;
angle+=((k.left?1:0)-(k.right?1:0))*.045;
car.rotation.y=angle;
car.position.x=THREE.MathUtils.clamp(car.position.x-Math.sin(angle)*speed,-14,14);
car.position.z=THREE.MathUtils.clamp(car.position.z-Math.cos(angle)*speed,-14,14);
camera.position.set(car.position.x,11,car.position.z+13);
camera.lookAt(car.position.x,0,car.position.z-2);
gems.forEach(g=>g.rotation.y+=.02);
const hit=spots.findIndex(([x,z])=>Math.hypot(car.position.x-x,car.position.z-z)<2.2);
if(hit!==last){last=hit;setNear(hit<0?null:projects[hit])}
renderer.render(scene,camera);
id=requestAnimationFrame(draw)};
draw();
return()=>{cancelAnimationFrame(id);canvas.removeEventListener("keydown",on);removeEventListener("keyup",off);renderer.dispose()};
},[]);
const hold=(k,label)=><button aria-label={k} className="flex h-16 w-20 touch-none select-none flex-col items-center justify-center rounded-lg bg-beige text-xl" onPointerDown={()=>{keys.current[k]=true}} onPointerUp={()=>{keys.current[k]=false}} onPointerLeave={()=>{keys.current[k]=false}}><span aria-hidden="true">{label}</span><span className="text-xs font-semibold">{{up:"Forward",down:"Back",left:"Left",right:"Right"}[k]}</span></button>;
return (
<div>
<p className="mb-3 text-mist">Click the map, then drive with arrow keys or WASD. On a phone, hold the buttons. Park on a pad to see the project.</p>
<canvas ref={ref} tabIndex="0" onClick={e=>e.currentTarget.focus()} className="h-96 w-full rounded-2xl outline-none focus:ring-2 focus:ring-blue"/>
<div className="mt-3 flex justify-center gap-3">{hold("left","◀")}{hold("up","▲")}{hold("down","▼")}{hold("right","▶")}</div>
<div aria-live="polite" className="mt-3 min-h-24">{near&&<div><h3 className="text-xl font-extrabold text-blue">{near.name}</h3><p>{near.text}</p>{near.url&&<a className="font-semibold underline" href={near.url} target="_blank" rel="noreferrer">Open project</a>}</div>}</div>
</div>);
}
