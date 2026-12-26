import {useEffect,useRef} from "react";
import * as THREE from "three";
import {skills} from "./data";

const still=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Scene(){
const ref=useRef();
useEffect(()=>{
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:ref.current,alpha:true,antialias:true})}catch{return}
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(55,1,.1,100);
camera.position.z=12;
scene.add(new THREE.AmbientLight(0xffffff,1.4));
const light=new THREE.DirectionalLight(0xffffff,2.5);
light.position.set(4,6,8);
scene.add(light);
const shapes=[new THREE.IcosahedronGeometry(1),new THREE.TorusKnotGeometry(.7,.22,90,12),new THREE.OctahedronGeometry(1),new THREE.TorusGeometry(.9,.3,16,48)];
const meshes=Array.from({length:18},(_,i)=>{
const m=new THREE.Mesh(shapes[i%4],new THREE.MeshStandardMaterial({color:i%3?0x3d5ad6:0xd8c9a8,roughness:.3,metalness:.4,wireframe:i%4===0,transparent:true,opacity:.6}));
m.position.set((i%2?1:-1)*(4+Math.random()*5),5-i*2.2,-Math.random()*6);
m.scale.setScalar(.5+Math.random()*.7);
scene.add(m);return m});
let mx=0,my=0,id;
const size=()=>{renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()};
const move=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};
const draw=()=>{
const p=scrollY/Math.max(1,document.body.scrollHeight-innerHeight);
camera.position.x+=(mx*3-camera.position.x)*.05;
camera.position.y+=(-my*2-p*36-camera.position.y)*.06;
meshes.forEach((m,i)=>{m.rotation.x+=.003+i*.0002;m.rotation.y+=.005});
renderer.render(scene,camera);
if(!still())id=requestAnimationFrame(draw)};
size();draw();
addEventListener("resize",size);addEventListener("pointermove",move);
return()=>{cancelAnimationFrame(id);removeEventListener("resize",size);removeEventListener("pointermove",move);renderer.dispose()};
},[]);
return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full"/>;
}

export function Globe(){
const box=useRef();
useEffect(()=>{
const tags=[...box.current.children],n=tags.length;
let ax=.3,ay=0,vx=.002,vy=.004,last=null,id;
const draw=()=>{
ax+=vx;ay+=vy;
const R=box.current.clientWidth*.38;
tags.forEach((t,i)=>{
const f=Math.acos(1-2*(i+.5)/n),a=i*2.39996+ay;
const x=Math.sin(f)*Math.cos(a),y0=Math.cos(f),z0=Math.sin(f)*Math.sin(a);
const y=y0*Math.cos(ax)-z0*Math.sin(ax),z=y0*Math.sin(ax)+z0*Math.cos(ax);
t.style.transform=`translate(-50%,-50%) translate(${x*R}px,${y*R}px) scale(${.75+(z+1)*.25})`;
t.style.opacity=.35+(z+1)*.32;t.style.zIndex=Math.round((z+1)*10)});
if(!still())id=requestAnimationFrame(draw)};
const el=box.current;
const down=e=>{last=[e.clientX,e.clientY]};
const move=e=>{if(!last)return;vy=-(e.clientX-last[0])*.0015;vx=(e.clientY-last[1])*.0015;last=[e.clientX,e.clientY]};
const up=()=>{last=null};
el.addEventListener("pointerdown",down);addEventListener("pointermove",move);addEventListener("pointerup",up);
draw();
return()=>{cancelAnimationFrame(id);el.removeEventListener("pointerdown",down);removeEventListener("pointermove",move);removeEventListener("pointerup",up)};
},[]);
return <div ref={box} className="relative mx-auto mb-12 aspect-square w-full max-w-md cursor-grab touch-none select-none">{Object.values(skills).flat().map(s=><span key={s} className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full bg-ink px-4 py-2 font-semibold text-ivory">{s}</span>)}</div>;
}

export function Tilt({children}){
const move=e=>{if(still())return;const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;e.currentTarget.style.transform=`perspective(1000px) rotateX(${-y*10}deg) rotateY(${x*10}deg) scale(1.02)`};
return <div onPointerMove={move} onPointerLeave={e=>{e.currentTarget.style.transform=""}} className="transition-transform duration-150 ease-out">{children}</div>;
}
