"use client";
import { useState } from "react";
import { AudioLines, ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Headphones, Mic2, SlidersHorizontal, Sparkles, X, Menu } from "lucide-react";

const studioImage = "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=2200&q=90";
const consoleImage = "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=1600&q=90";
const performanceImage = "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1600&q=90";
const links = [{label:"Home",href:"#home"},{label:"About",href:"#about"},{label:"Services",href:"#services"},{label:"Gallery",href:"#gallery"},{label:"Contact",href:"#contact"}];
const services = [
 {number:"01",title:"Recording",description:"Capture vocals, instruments and ideas with clarity.",icon:Mic2},
 {number:"02",title:"Mixing",description:"Bring every element together and shape your sound.",icon:SlidersHorizontal},
 {number:"03",title:"Mastering",description:"Give your music its final polish before release.",icon:AudioLines},
 {number:"04",title:"Music Production",description:"Turn your ideas into a complete musical experience.",icon:Headphones}
];

export default function Home() {
 const [menuOpen,setMenuOpen] = useState(false);
 return <main>
  <header className="header">
   <a className="brand" href="#home" onClick={()=>setMenuOpen(false)}><span className="brand-mark"><AudioLines size={27}/></span><span>MixBee <b>Studio</b></span></a>
   <div className={menuOpen ? "island-wrap island-open" : "island-wrap"}>
    <div className="gold-island"></div>
    <button className="island-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}><ChevronDown size={29} strokeWidth={3}/></button>
    <nav className="island-menu" aria-hidden={!menuOpen}>
     {links.map((item,index)=><a key={item.label} href={item.href} tabIndex={menuOpen?0:-1} style={{transitionDelay:menuOpen?String(index*65)+"ms":"0ms"}} onClick={()=>setMenuOpen(false)}><span className="menu-index">0{index+1}</span>{item.label}<ArrowUpRight size={16}/></a>)}
    </nav>
   </div>
   <a className="header-book" href="/booking"><CalendarDays size={18}/> BOOK NOW!</a>
   <button className="mobile-nav-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?"Close menu":"Open menu"}>{menuOpen?<X/>:<Menu/>}</button>
   {menuOpen && <nav className="mobile-menu">{links.map(item=><a key={item.label} href={item.href} onClick={()=>setMenuOpen(false)}>{item.label}<ArrowUpRight size={16}/></a>)}</nav>}
  </header>
  <section className="hero" id="home" style={{backgroundImage:"linear-gradient(90deg,rgba(5,5,5,.96) 0%,rgba(5,5,5,.82) 38%,rgba(5,5,5,.18) 78%),linear-gradient(0deg,rgba(5,5,5,.72),transparent 45%),url("+studioImage+")"}}>
   <div className="hero-copy"><div className="eyebrow"><span/> CREATE YOUR BEST RECORDINGS</div><h1>MixBee<br/><em>Studio</em></h1><p>Top recording studio, mixing and mastering engineers, music producers and beat makers in Accra, Ghana.</p><a className="gold-button" href="/booking">Let’s make music <ArrowRight size={20}/></a></div>
   <a className="scroll-hint" href="#about"><span><ArrowDown size={17}/></span> SCROLL TO EXPLORE</a><div className="hero-tag">RECORDING <i/> MIXING <i/> MASTERING</div>
  </section>
  <section className="intro-section" id="about"><div className="intro-image" style={{backgroundImage:"url("+performanceImage+")"}}><div className="image-label"><AudioLines size={18}/> THE MIXBEE EXPERIENCE</div></div><div className="intro-copy"><div className="eyebrow"><span/> YOUR SOUND, YOUR STORY</div><h2>Make room<br/>for <em>great sound.</em></h2><p>Whether you’re recording your first song or refining your next release, MixBee Studio is a space to create, experiment and bring your ideas to life.</p><a className="text-link" href="/contact">Get to know us <ArrowUpRight size={18}/></a></div></section>
  <section className="services-section" id="services"><div className="section-heading"><div><div className="eyebrow"><span/> WHAT WE DO</div><h2>Our <em>services.</em></h2></div><p>From the first take to the final master, we help you shape a sound you’re proud to put your name on.</p></div><div className="service-grid">{services.map(service=>{const Icon=service.icon;return <article className="service-card" key={service.number}><div className="service-top"><span>{service.number}</span><Icon size={30}/></div><h3>{service.title}</h3><p>{service.description}</p><a href="/booking" aria-label={"Book "+service.title}><ArrowUpRight size={19}/></a></article>})}</div></section>
  <section className="studio-feature"><div className="feature-copy"><div className="eyebrow"><span/> BUILT AROUND YOUR CREATIVITY</div><h2>Good music<br/>deserves <em>detail.</em></h2><p>Thoughtful production, careful listening and attention to every layer. Let’s make your next session count.</p><a className="gold-button" href="/booking">Book a session <ArrowUpRight size={19}/></a></div><div className="feature-image" style={{backgroundImage:"url("+consoleImage+")"}}/></section>
  <section className="gallery-section" id="gallery"><div className="section-heading"><div><div className="eyebrow"><span/> INSIDE THE STUDIO</div><h2>Made for <em>music.</em></h2></div><a className="text-link" href="/contact">Come create with us <ArrowUpRight size={18}/></a></div><div className="gallery-grid"><div className="gallery-photo gallery-main" style={{backgroundImage:"url("+studioImage+")"}}><span>THE RECORDING SPACE</span></div><div className="gallery-photo" style={{backgroundImage:"url("+consoleImage+")"}}><span>IN THE CONTROL ROOM</span></div><div className="gallery-photo" style={{backgroundImage:"url("+performanceImage+")"}}><span>MADE TO BE HEARD</span></div></div></section>
  <section className="contact-section" id="contact"><div className="contact-orb"><Sparkles size={25}/></div><div className="eyebrow"><span/> HAVE A SOUND IN MIND?</div><h2>Let’s make<br/><em>something real.</em></h2><p>Your next track, voice project or creative idea can start with one conversation.</p><div className="contact-actions"><a className="gold-button" href="/booking">Book your session <ArrowUpRight size={19}/></a><a className="text-link" href="/contact">Contact the studio <ArrowUpRight size={18}/></a></div></section>
  <footer className="footer"><a className="brand" href="#home"><span className="brand-mark"><AudioLines size={24}/></span><span>MixBee <b>Studio</b></span></a><span>GOOD SOUND. GOOD ENERGY.</span><span>© 2026 MIXBEE STUDIO</span></footer>
 </main>;
}