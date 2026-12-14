import React from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, MapPin, Search, Sparkles, Users } from 'lucide-react';
import InfiniteSpiral from './InfiniteSpiral';
import MoltenMetal from './MoltenMetal';
import ChromaGrid from './ChromaGrid';

const categories = [
  { name: 'Design', count: '1,240 roles', icon: '✳', tone: 'lilac' },
  { name: 'Engineering', count: '860 roles', icon: '⌘', tone: 'mint' },
  { name: 'Marketing', count: '325 roles', icon: '↗', tone: 'peach' },
  { name: 'Business', count: '540 roles', icon: '▦', tone: 'blue' },
  { name: 'Data', count: '418 roles', icon: '◉', tone: 'yellow' },
  { name: 'Customer Success', count: '275 roles', icon: '♡', tone: 'rose' },
];

const hiringCompanies = [
  { src: '/logos/figma.svg', alt: 'Figma logo', title: 'Figma', subtitle: 'Design tools' },
  { src: '/logos/notion.svg', alt: 'Notion logo', title: 'Notion', subtitle: 'Productivity' },
  { src: '/logos/vercel.svg', alt: 'Vercel logo', title: 'Vercel', subtitle: 'Developer tools' },
  { src: '/logos/ramp.svg', alt: 'Ramp logo', title: 'Ramp', subtitle: 'Fintech' },
  { src: '/logos/webflow.svg', alt: 'Webflow logo', title: 'Webflow', subtitle: 'Web design' },
];

const roleArtwork = job => { const roleId = Number(job.id); return roleId >= 1 && roleId <= 8 ? '/images/roles/role-' + roleId + '.svg' : '/images/talent-hive-workspace.jpg'; };
export default function LandingPage({ jobs, openJob, go, query, setQuery, location, setLocation, setCategory, footer }) {
  const roleItems = jobs.map((job, index) => ({
    image: roleArtwork(job),
    alt: `${job.title} opportunity at ${job.company}`,
    title: job.title,
    subtitle: `${job.company} · ${job.category} · ${job.salary}`,
    accent: ['#47f2cf', '#b8ff48', '#a596ff', '#ff8cc8', '#70c7ff'][index % 5],
    onClick: () => openJob(job)
  }));
  return <main className="new-home">
    <section className="nh-hero">
      <div className="nh-hero-scene" aria-hidden="true">
        <img src="/images/talent-hive-workspace.jpg" alt=""/>
        <MoltenMetal
          className="nh-molten-metal"
          colors={['#087f8c', '#47f2cf', '#b8ff48']}
          coreColor="#f0fff9"
          backgroundColor="transparent"
          speed={0.28}
          scale={3.5}
          detail={4}
          glow={1.7}
          thickness={1.05}
          swirl={1.15}
          haze={0.65}
          brightness={1.45}
          opacity={0.78}
          mouseInteraction
          flareOnClick
          dpr={1.25}
        />
      </div>
      <div className="nh-hero-shade" aria-hidden="true"/>
      <div className="nh-hero-grid">
        <div className="nh-copy">
          <div className="nh-eyebrow"><span/> THE SEARCH FOR BETTER WORK STARTS HERE</div>
          <h1>Find work that<br/>moves <em>you forward.</em></h1>
          <p>Meet teams that value what you bring. Find a role that fits your life, your ambitions, and what comes next.</p>
          <form className="nh-search" onSubmit={e=>{e.preventDefault();go('browse')}}>
            <label><Search size={19}/><input aria-label="Job title or keyword" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Job title or keyword"/></label>
            <span className="nh-search-divider"/>
            <label><MapPin size={19}/><input aria-label="City or remote" value={location} onChange={e=>setLocation(e.target.value)} placeholder="City or remote"/></label>
            <button type="submit">Find a role <ArrowRight size={16}/></button>
          </form>
          <div className="nh-quick-search"><span>Try:</span>{['Product design','Remote','Engineering'].map(term=><button key={term} onClick={()=>{setQuery(term);go('browse')}}>{term}</button>)}</div>
          <div className="nh-proof"><div className="nh-proof-icons"><i>A</i><i>M</i><i>J</i><b>+</b></div><span><strong>12,000+</strong> people found their fit this month</span></div>
        </div>
        <div className="nh-art" aria-label="Career opportunities tailored to you">
          <div className="nh-art-ring ring-one"/><div className="nh-art-ring ring-two"/>
          <div className="nh-art-label"><span className="nh-spark"><Sparkles size={17}/></span><span><small>MADE FOR YOUR NEXT CHAPTER</small><strong>A better fit is out there.</strong></span></div>
          <div className="nh-match-card"><div className="nh-match-top"><div className="nh-mini-logo">L</div><span className="nh-match-check"><BadgeCheck size={15}/> Great match</span></div><span className="nh-match-company">LINEAR · DESIGN</span><strong>Product Designer</strong><div className="nh-match-meta"><span><MapPin size={13}/> Remote</span><span><BriefcaseBusiness size={13}/> Full-time</span></div><div className="nh-match-bottom"><span>$120k – $160k</span><button onClick={()=>go('browse')} aria-label="Explore this role"><ArrowUpRight size={16}/></button></div></div>
          <div className="nh-people-card"><div className="nh-people-icon"><Users size={17}/></div><span><strong>People-first teams</strong><small>Good work starts with good people.</small></span><i>✳</i></div>
          <div className="nh-art-caption">A thoughtful next step, at your pace.</div>
        </div>
      </div>
      <div className="nh-hero-foot"><span>LESS SCROLLING, MORE POSSIBILITY</span><span>01 <i/> 03</span></div>
    </section>

    <section className="nh-trust">
      <div className="nh-trust-inner"><span>MEANINGFUL WORK WITH TEAMS YOU KNOW</span><div className="nh-logos nh-company-spiral"><InfiniteSpiral items={hiringCompanies} animationMode="all" speed={0.28} direction="up" radius={142} cardWidth={116} cardHeight={96} verticalSpacing={55} perspective={1150} cardsPerTurn={5} cardRadius={14} centerScale={1.42} edgeFade={0.26} edgeBlur={3} pauseOnHover imageFit="contain" className="nh-infinite-spiral" /></div></div>
    </section>

    <section className="nh-section nh-categories">
      <div className="nh-section-head"><div><span className="nh-kicker">YOUR NEXT CHAPTER CAN START ANYWHERE</span><h2>Find your corner<br/>of the <em>working world.</em></h2></div><button className="nh-text-link" onClick={()=>go('browse')}>Explore all jobs <ArrowRight size={16}/></button></div>
      <div className="nh-category-grid">{categories.map(cat=><button className="nh-category" key={cat.name} onClick={()=>{setCategory(cat.name);go('browse')}}><span className={`nh-category-icon ${cat.tone}`}>{cat.icon}</span><span className="nh-category-info"><strong>{cat.name}</strong><small>{cat.count}</small></span><ArrowUpRight className="nh-cat-arrow" size={17}/></button>)}</div>
    </section>

    <section className="nh-featured"><div className="nh-section nh-featured-inner">
      <div className="nh-section-head"><div><span className="nh-kicker">GOOD WORK, GOOD PEOPLE</span><h2>Roles with room<br/>to <em>become.</em></h2><p>Thoughtful opportunities from teams going places.</p></div><button className="nh-text-link" onClick={()=>go('browse')}>See all open roles <ArrowRight size={16}/></button></div>
      <ChromaGrid items={roleItems} columns={3} minCardWidth={235} gap={18} radius={240} softness={0.72} damping={0.38} fadeOut={0.55} grayscale={0.68} dim={0.12} glow={0.55} borderGlow={0.9} reveal="spotlight" aspectRatio="16 / 7" cardRadius={16} showInfo theme="dark" className="nh-role-chroma" />
    </div></section>

    <section className="nh-bottom-cta"><div className="nh-cta-orbit"/><div className="nh-cta-copy"><span className="nh-kicker">READY WHEN YOU ARE</span><h2>Your next move<br/>can feel <em>like you.</em></h2><p>Take a look around. The right opportunity might be closer than you think.</p></div><div className="nh-cta-actions"><button className="nh-cta-primary" onClick={()=>go('browse')}>Explore open roles <ArrowRight size={17}/></button><button className="nh-cta-secondary" onClick={()=>go('post-job')}>I’m hiring <ArrowUpRight size={16}/></button></div></section>
    {footer}
  </main>;
}




