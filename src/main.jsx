import React,{useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import {AnimatePresence,MotionConfig,motion} from "framer-motion";
import {ArrowUpRight,Webhook} from "lucide-react";
import {links,skills,projects,timeline,exploring} from "./data";
import {Reveal,Magnetic,Portrait} from "./ui";
import {Tilt} from "./three";
import Drive from "./Drive";
import logos from "./icons";
import "./index.css";

const nav=["About","Skills","Projects","Journey","Contact"];
const out={target:"_blank",rel:"noreferrer"};

function Contact(){
const [f,setF]=useState({name:"",email:"",message:""});
const [note,setNote]=useState("");
const send=e=>{e.preventDefault();
if(!f.name.trim()||!/^\S+@\S+\.\S+$/.test(f.email)||f.message.trim().length<10)return setNote("Enter your name, a valid email and at least 10 characters.");
if(!links.email)return setNote("Email is not set up yet. Please reach out on GitHub.");
location.href=`mailto:${links.email}?subject=Portfolio message from ${encodeURIComponent(f.name)}&body=${encodeURIComponent(f.message+"\n\n"+f.email)}`;
setNote("Your email app should open now.")};
return (
<form noValidate onSubmit={send} className="max-w-xl space-y-5">
{["name","email"].map(k=><input key={k} type={k==="email"?"email":"text"} aria-label={k} placeholder={`Your ${k}`} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>)}
<textarea rows="4" aria-label="message" placeholder="Your message" value={f.message} onChange={e=>setF({...f,message:e.target.value})}/>
<button className="rounded-full bg-blue px-7 py-3 font-semibold text-ivory">Send message</button>
<p role="status">{note}</p></form>);
}

function App(){
const [loading,setLoading]=useState(true);
useEffect(()=>{const t=setTimeout(()=>setLoading(false),1200);
return()=>clearTimeout(t)},[]);
const cv=<Magnetic href={links.resume} {...out}>View Resume</Magnetic>;
const social=<div className="flex gap-5"><a href={links.github} className="rounded-full border border-blue px-5 py-2 font-semibold text-blue hover:bg-blue hover:text-ivory" {...out}>GitHub</a>{links.linkedin&&<a href={links.linkedin} className="rounded-full border border-blue px-5 py-2 font-semibold text-blue hover:bg-blue hover:text-ivory" {...out}>LinkedIn</a>}</div>;
const h="mb-8 text-center text-4xl font-extrabold";
const wrap="mx-auto max-w-6xl scroll-mt-20 px-6 py-20";
const colors=["#ff8a5b","#5bb8ff","#ffd45b","#6ee7b7","#c4a0ff","#f472b6"];
return (
<MotionConfig reducedMotion="user">
<AnimatePresence>{loading&&<motion.div exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center bg-ivory text-4xl font-extrabold">Sanjana C M</motion.div>}</AnimatePresence>
<nav className="sticky top-0 z-20 bg-ivory/90 backdrop-blur"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
<a href="#top" className="text-lg font-extrabold text-blue">Sanjana C M</a>
<div className="flex flex-wrap gap-4 text-sm font-semibold">{["About","Skills","Projects","Drive","Journey","Contact"].map(n=><a key={n} href={"#"+n.toLowerCase()} className="hover:text-blue">{n}</a>)}</div></div></nav>
<main id="top">
<header className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-12 px-6 py-12 md:grid-cols-[3fr_2fr]">
<motion.div initial={{opacity:0,x:-50}} animate={{opacity:1,x:0}} transition={{duration:.9}} className="space-y-6">
<p className="font-semibold text-blue">Software Developer | Python Full Stack Developer</p>
<h1 className="text-5xl font-extrabold leading-tight md:text-7xl">Hi, I’m Sanjana C M</h1>
<p className="max-w-lg text-xl text-mist">Building digital experiences with Python, technology and creativity.</p>
<div className="flex flex-wrap gap-2">{["Python","Django","JavaScript","AWS S3"].map(t=><span key={t} className="rounded bg-beige px-3 py-1 text-sm">{t}</span>)}</div>
<div className="flex flex-wrap gap-3"><a href="#projects" className="rounded-full bg-blue px-7 py-3 font-semibold text-ivory">View My Projects</a>{cv}</div>{social}</motion.div>
<Portrait/></header>
<section id="about" className={wrap}><h2 className={h}>About Me</h2><p className="mx-auto max-w-3xl text-center text-lg text-mist">I’m a Computer Science and Engineering student of the 2022 to 2026 batch from Government Engineering College, Challakere. I want to grow as a software developer in Python and full-stack work, and I’m currently exploring cloud computing, AWS, DevOps and automation.</p></section>
<section id="skills" className={wrap}><h2 className={h}>My <span className="text-blue">Skills</span></h2>
{Object.entries(skills).map(([k,v],i)=><Reveal key={k} className="mb-8"><h3 className="mb-3 font-extrabold text-mist">{k}</h3><div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{v.map(n=><motion.div key={n} whileHover={{y:-8,scale:1.04}} className="rounded-xl bg-beige p-5 text-center"><span className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-xl bg-white p-3 text-ivory">{logos[n]?<img src={logos[n]} alt="" className="h-full w-full"/>:<Webhook/>}</span><span className="font-semibold">{n}</span></motion.div>)}</div></Reveal>)}</section>
<section id="projects" className={wrap}><h2 className={h}>My <span className="text-blue">Projects</span></h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
{projects.map((p,i)=><Reveal key={p.name} delay={i*.1}><Tilt><article className="flex min-h-80 flex-col rounded-2xl border border-white/10 bg-beige p-6"><span aria-hidden="true" className="mb-4 grid h-12 w-12 place-items-center rounded-lg text-xl font-extrabold text-ivory" style={{background:colors[i]}}>{p.name[0]}</span><h3 className="text-xl font-extrabold">{p.name}</h3><p className="my-3 text-sm text-mist">{p.text}</p><div className="mb-4 flex flex-wrap gap-2">{p.tech.map(t=><span key={t} className="rounded bg-ivory px-2 py-1 text-xs">{t}</span>)}</div>{p.url&&<a href={p.url} {...out} className="mt-auto inline-flex gap-1 font-semibold text-blue">Open project<ArrowUpRight/></a>}</article></Tilt></Reveal>)}</div></section>
<section id="drive" className={wrap}><h2 className={h}>Drive through my work</h2><Drive/></section>
<section id="journey" className={wrap}><h2 className={h}>My Journey</h2><div className="mx-auto max-w-2xl">{timeline.map(t=><Reveal key={t.title} className="mb-8 border-l-2 border-blue pl-5"><p className="text-blue">{t.when}</p><h3 className="text-xl font-extrabold">{t.title}</h3><p className="text-mist">{t.place}</p></Reveal>)}</div></section>
<section id="contact" className={wrap}><h2 className={h}>Contact</h2><div className="mx-auto max-w-xl space-y-6"><Contact/><p>{links.email||"your.email@example.com"}</p>{social}</div></section>
</main></MotionConfig>);
}
createRoot(document.getElementById("root")).render(<App/>);
