import {motion,useSpring} from "framer-motion";

export const Reveal=({children,delay=0,className=""})=>(
<motion.div className={className} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.7,delay}}>{children}</motion.div>);

export function Magnetic({children,solid,...props}){
const x=useSpring(0,{stiffness:200,damping:15}),y=useSpring(0,{stiffness:200,damping:15});
const move=e=>{const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.3);y.set((e.clientY-r.top-r.height/2)*.3)};
return <motion.a {...props} style={{x,y}} onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}} className={`inline-block rounded-full px-7 py-3 font-semibold border border-ink ${solid?"bg-ink text-ivory":""}`}>{children}</motion.a>;
}

export function Portrait(){
const tilt=useSpring(0,{stiffness:80,damping:12});
return (
<motion.div onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();tilt.set(((e.clientX-r.left)/r.width-.5)*14)}} onPointerLeave={()=>tilt.set(0)} style={{rotateY:tilt,transformPerspective:900}} className="mx-auto w-72 md:w-96">
<motion.div initial={{clipPath:"inset(100% 0 0 0)",y:60}} animate={{clipPath:"inset(0% 0 0 0)",y:0}} transition={{duration:1.6,delay:1.3}}>
<motion.img src="/portrait.webp" alt="Sanjana C M" animate={{y:[0,-14,0],scale:[1,1.02,1]}} transition={{duration:5,repeat:Infinity,ease:"easeInOut"}} className="w-full" style={{maskImage:"linear-gradient(#000 78%,transparent)",WebkitMaskImage:"linear-gradient(#000 78%,transparent)"}}/>
</motion.div></motion.div>);
}
