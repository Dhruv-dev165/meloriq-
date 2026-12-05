import { useEffect, useState } from "react";
import { Headphones, Search, Home, Library, Radio, Crown, Disc3, Play, Pause, SkipBack, SkipForward, Heart, Volume2, Sparkles } from "lucide-react";

const samples = [
  { id:"1", title:"Midnight City Lights", artist:"Nova Lane", color:"linear-gradient(135deg,#264653,#e76f51)" },
  { id:"2", title:"Golden Hour", artist:"Ari Sol", color:"linear-gradient(135deg,#f4a261,#6d597a)" },
  { id:"3", title:"Deep Focus", artist:"MELORIQ Radio", color:"linear-gradient(135deg,#355070,#6d597a)" },
  { id:"4", title:"Electric Dreams", artist:"The Satellites", color:"linear-gradient(135deg,#3a0ca3,#f72585)" }
];
export default function App(){
 const [mode,setMode]=useState("Basic"), [query,setQuery]=useState(""), [current,setCurrent]=useState(samples[0]), [playing,setPlaying]=useState(false), [tracks,setTracks]=useState([]);
 useEffect(()=>{ fetch((import.meta.env.VITE_API_URL||"http://localhost:5000")+"/api/tracks").then(r=>r.ok?r.json():[]).then(setTracks).catch(()=>{}); },[]);
 const catalog=[...samples,...tracks.map(t=>({...t,id:t._id,color:"linear-gradient(135deg,#1d3557,#457b9d)"}))].filter(t=>(t.title+" "+t.artist).toLowerCase().includes(query.toLowerCase()));
 const choose=t=>{setCurrent(t);setPlaying(Boolean(t.audioUrl));};
 return <div className="app"><aside className="sidebar"><div className="brand"><span className="brandmark"><Headphones/></span>MELORIQ</div><nav><button className="nav active"><Home/>Home</button><button className="nav"><Search/>Discover</button><button className="nav"><Library/>Your Library</button><button className="nav"><Radio/>Radio</button></nav><div className="side-note"><Sparkles/><b>Your sound, your universe.</b><small>Discover a new frequency.</small></div></aside>
 <main><header><div className="mobile-brand">MELORIQ</div><div className="search"><Search size={18}/><input placeholder="Search songs, artists..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="modes">{["Basic","Premium","DJ"].map(m=><button key={m} onClick={()=>setMode(m)} className={mode===m?"selected":""}>{m==="Premium"&&<Crown size={14}/ >}{m==="DJ"&&<Disc3 size={14}/ >}{m}</button>)}</div><div className="avatar">D</div></header>
 <section className="hero"><div><span className="eyebrow">THE SOUND OF WHAT'S NEXT</span><h1>Find your<br/><em>frequency.</em></h1><p>Music for every mood, moment and version of you.</p><button className="cta" onClick={()=>{choose(samples[0]);setPlaying(true)}}><Play size={17} fill="currentColor"/> Explore music</button></div><div className="orb"><div className="orb-inner"><Headphones size={70}/></div></div></section>
 <section className="section-head"><div><span className="eyebrow">MADE FOR YOUR MOMENT</span><h2>{mode==="DJ"?"DJ Sessions":mode==="Premium"?"Premium Picks":"Trending now"}</h2></div><span className="muted">{catalog.length} tracks</span></section>
 <div className="tracks">{catalog.map((t,i)=><button className={"track "+(current.id===t.id?"playing":"")} key={t.id} onClick={()=>choose(t)}><div className="cover" style={{background:t.color||"linear-gradient(135deg,#355070,#6d597a)"}}>{i===0?<Disc3/>:<Headphones/>}</div><span className="track-info"><b>{t.title}</b><small>{t.artist}</small></span><span className="track-play"><Play size={17} fill="currentColor"/></span></button>)}</div>
 <section className="mode-panel"><div className="panel-icon">{mode==="DJ"?<Disc3/>:mode==="Premium"?<Crown/>:<Headphones/>}</div><div><b>{mode} experience</b><p>{mode==="DJ"?"Explore a DJ-style workspace with queue controls and transitions.":mode==="Premium"?"Premium UI preview. Secure subscriptions and licensed offline playback can be connected next.":"Enjoy discovery, search and your personal library."}</p></div></section>
 </main><footer className="player"><div className="now"><div className="mini-cover"><Disc3/></div><div><b>{current.title}</b><small>{current.artist}</small></div><Heart size={17}/></div><div className="controls"><div className="control-buttons"><SkipBack/><button onClick={()=>setPlaying(!playing)} className="play"><>{playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</></button><SkipForward/></div><div className="progress"><span/></div></div><div className="volume"><Volume2/><div className="volbar"/></div></footer></div>
}
