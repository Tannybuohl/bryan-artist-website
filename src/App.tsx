import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  ExternalLink, 
  Users, 
  Music as MusicIcon, 
  Radio, 
  Heart, 
  ArrowUp, 
  Clock, 
  Calendar, 
  Flame, 
  MessageSquare,
  Volume2,
  X,
  Menu,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- REAL FACTS ONLY ---
const ARTIST = {
  name: "Bryan",
  location: "New Jersey, USA",
  age: 25,
  followers: "5,587",
  tracksCount: 3,
  totalPlays: "344,897",
  totalRuntime: "7:48",
  longestTrack: "2:51",
  shortestTrack: "2:25",
  avgTrack: "2:36",
  bio: "25yrs / I love my fans !!!! / New music soon !!!!!",
  soundcloudUrl: "https://soundcloud.com/bfantamusic",
  avatarUrl: "https://i1.sndcdn.com/avatars-FjNGXddRXoEXmzeA-zdZMHQ-t500x500.jpg"
};

const TRACKS = [
  {
    id: "finally",
    title: "Finally",
    plays: "124,752",
    date: "25 Mar 2026",
    genre: "Pop",
    duration: "2:51",
    url: "https://soundcloud.com/bfantamusic/finally",
    cover: "https://i1.sndcdn.com/artworks-0BpCmmfcMAgP2own-qdxVCQ-t500x500.jpg"
  },
  {
    id: "see-the-fire-in-your-eyes",
    title: "See the fire in your eyes",
    plays: "116,335",
    date: "3 Sep 2026",
    genre: "Pop",
    duration: "2:32",
    url: "https://soundcloud.com/bfantamusic/see-the-fire-in-your-eyes",
    cover: "https://i1.sndcdn.com/artworks-cn9pRWh9cECKdYQ0-cNskDQ-t500x500.jpg"
  },
  {
    id: "3am-watch-over-me",
    title: "3AM WATCH OVER ME",
    plays: "103,810",
    date: "13 Nov 2026",
    genre: "Dance & EDM",
    duration: "2:25",
    url: "https://soundcloud.com/bfantamusic/3am-watch-over-me-deleting",
    cover: "https://i1.sndcdn.com/artworks-hHT50IlTKcUpzBx9-BP0mHg-t500x500.jpg"
  }
];

// Image with Fallback Component
function TrackCover({ src, title, className = "" }: { src: string; title: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`bg-gradient-to-br from-[#0A1428] via-[#050914] to-[#1a0f0a] border border-[#FF5A1F]/30 flex flex-col items-center justify-center p-4 text-center ${className}`}>
        <Flame className="w-8 h-8 text-[#FF5A1F] mb-2 animate-pulse" />
        <span className="font-heading font-bold text-sm text-white tracking-wide line-clamp-2">{title}</span>
        <span className="text-xs text-[#FFA043] mt-1">BRYAN</span>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={title} 
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}

// Artist Avatar Component with Fallback
function ArtistAvatar({ src, className = "" }: { src: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`bg-gradient-to-br from-[#0A1428] via-[#050914] to-[#FF5A1F]/20 border border-[#FF5A1F]/40 flex flex-col items-center justify-center text-center ${className}`}>
        <Users className="w-12 h-12 text-[#FF5A1F] mb-2" />
        <span className="font-heading font-bold text-white">BRYAN</span>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt="Bryan" 
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').toLowerCase();
      if (['home', 'music', 'about', 'connect'].includes(hash)) {
        setCurrentRoute(hash);
      } else if (!window.location.hash) {
        setCurrentRoute('home');
      }
    };

    if (!window.location.hash) {
      window.location.hash = '#/home';
    }
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route: string) => {
    window.location.hash = `#/${route}`;
    setCurrentRoute(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050914] text-[#F1F5F9] font-sans selection:bg-[#FF5A1F] selection:text-white relative overflow-x-hidden starry-bg">
      
      {/* Ambient background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF5A1F]/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-[35%] right-10 w-[500px] h-[500px] bg-[#0A1428] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-10 w-[400px] h-[400px] bg-[#FF5A1F]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* STICKY HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#050914]/85 border-b border-[#0A1428] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigateTo('home')}>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tighter text-white hover:text-[#FFA043] transition-colors">
              BRYAN
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { id: 'home', label: 'Home' },
              { id: 'music', label: 'Music' },
              { id: 'about', label: 'About' },
              { id: 'connect', label: 'Connect' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`text-sm font-semibold tracking-wider transition-all relative py-2 ${
                  currentRoute === item.id 
                    ? 'text-[#FF5A1F] font-bold' 
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {item.label.toUpperCase()}
                {currentRoute === item.id && (
                  <motion.span 
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF5A1F] to-[#FFA043] rounded-full" 
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={ARTIST.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white text-xs font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-[#FF5A1F]/30 transition-all transform hover:-translate-y-0.5"
            >
              <Radio className="w-4 h-4" />
              <span>SoundCloud</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-[#0A1428] border border-[#FF5A1F]/20 text-white hover:border-[#FF5A1F]/50 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#FF5A1F]" /> : <Menu className="w-6 h-6 text-[#FFA043]" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-[#050914]/95 backdrop-blur-2xl border-b border-[#0A1428] px-6 py-6 shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {[
                { id: 'home', label: 'Home' },
                { id: 'music', label: 'Music' },
                { id: 'about', label: 'About' },
                { id: 'connect', label: 'Connect' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`text-left text-lg font-heading font-bold py-3 px-4 rounded-xl transition-all ${
                    currentRoute === item.id 
                      ? 'bg-[#FF5A1F]/15 text-[#FF5A1F] border border-[#FF5A1F]/30' 
                      : 'text-[#CBD5E1] hover:bg-[#0A1428]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href={ARTIST.soundcloudUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-lg shadow-[#FF5A1F]/20"
              >
                <Radio className="w-4 h-4" />
                <span>Stream on SoundCloud</span>
              </a>
            </div>
          </motion.div>
        )}
      </header>

      {/* PAGE ROUTING WITH ANIMATIONS */}
      <AnimatePresence mode="wait">
        <motion.main
          key={currentRoute}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          {currentRoute === 'home' && <HomePage navigateTo={navigateTo} />}
          {currentRoute === 'music' && <MusicPage />}
          {currentRoute === 'about' && <AboutPage navigateTo={navigateTo} />}
          {currentRoute === 'connect' && <ConnectPage />}
        </motion.main>
      </AnimatePresence>

      {/* SHARED FOOTER */}
      <footer className="border-t border-[#0A1428] bg-[#050914] pt-16 pb-12 mt-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#0A1428]/80">
            
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-heading text-3xl font-extrabold text-white tracking-tighter">BRYAN</span>
              </div>
              <p className="text-[#94A3B8] text-sm max-w-sm mb-6 leading-relaxed">
                {ARTIST.bio}
              </p>
              <div className="text-xs text-[#64748B]">
                {ARTIST.location}
              </div>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white uppercase text-xs tracking-widest mb-4 text-[#FFA043]">Navigation</h4>
              <ul className="space-y-2.5 text-sm">
                <li><button onClick={() => navigateTo('home')} className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">Home</button></li>
                <li><button onClick={() => navigateTo('music')} className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">Music</button></li>
                <li><button onClick={() => navigateTo('about')} className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">About</button></li>
                <li><button onClick={() => navigateTo('connect')} className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">Connect</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white uppercase text-xs tracking-widest mb-4 text-[#FFA043]">SoundCloud</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href={ARTIST.soundcloudUrl} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors inline-flex items-center gap-1.5">
                    <span>Official Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                {TRACKS.map(t => (
                  <li key={t.id}>
                    <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors truncate block">
                      {t.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] gap-4">
            <div>
              © 2026 Bryan — New Jersey, USA
            </div>
            <div>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
                className="inline-flex items-center gap-1 text-[#FFA043] hover:text-white transition-colors"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

// ==========================================
// HOME PAGE (#/home)
// ==========================================
function HomePage({ navigateTo }: { navigateTo: (r: string) => void }) {
  const marqueePhrase = "BRYAN • POP • DANCE & EDM • NEW MUSIC SOON • NEW JERSEY, USA • 25 • ";
  const fullMarqueeText = marqueePhrase.repeat(4);

  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      
      {/* 1. HERO */}
      <section className="relative pt-12 sm:pt-20 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            
            <div className="inline-block">
              <span className="px-3.5 py-1.5 rounded-full bg-[#0A1428] border border-[#FF5A1F]/30 text-[#FFA043] text-xs font-mono uppercase tracking-widest inline-block">
                NEW JERSEY, USA • 25 YEARS OLD • POP • DANCE & EDM
              </span>
            </div>

            <h1 className="font-heading text-6xl sm:text-8xl lg:text-9xl font-extrabold tracking-tighter text-white glow-text">
              BRYAN
            </h1>

            <p className="text-lg sm:text-2xl text-[#CBD5E1] max-w-2xl mx-auto font-light leading-relaxed">
              "{ARTIST.bio}"
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={ARTIST.soundcloudUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-xl shadow-[#FF5A1F]/30 hover:shadow-[#FF5A1F]/50 hover:scale-105 transition-all flex items-center justify-center gap-3"
              >
                <Radio className="w-5 h-5" />
                <span>Stream on SoundCloud</span>
              </a>

              <button
                onClick={() => navigateTo('music')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#0A1428] border border-[#FF5A1F]/40 text-white font-bold text-sm tracking-wider uppercase hover:bg-[#FF5A1F]/15 hover:border-[#FF5A1F] transition-all flex items-center justify-center gap-3"
              >
                <MusicIcon className="w-5 h-5 text-[#FFA043]" />
                <span>Explore Discography</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 2. INFINITE CSS MARQUEE STRIP */}
      <div className="marquee-container py-3.5 shadow-2xl">
        <div className="marquee-track">
          <span className="font-heading text-sm sm:text-base font-extrabold tracking-widest text-[#FF5A1F] uppercase px-4">
            {fullMarqueeText}
          </span>
          <span className="font-heading text-sm sm:text-base font-extrabold tracking-widest text-[#FF5A1F] uppercase px-4" aria-hidden="true">
            {fullMarqueeText}
          </span>
        </div>
      </div>

      {/* 3. LATEST DROP SPOTLIGHT ("3AM WATCH OVER ME") */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/95 border border-[#FF5A1F]/50 rounded-3xl p-8 sm:p-12 glow-orange">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 aspect-square rounded-2xl overflow-hidden border border-[#FF5A1F]/30 relative shadow-2xl bg-black">
              <TrackCover src={TRACKS[2].cover} title={TRACKS[2].title} className="w-full h-full opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="text-xs font-mono text-[#FFA043] uppercase bg-[#050914]/85 px-3 py-1 rounded-full">Latest Drop</span>
                <span className="text-xs font-mono text-white bg-[#050914]/85 px-3 py-1 rounded-full">{TRACKS[2].duration}</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#FF5A1F]/20 text-[#FFA043] text-xs font-mono uppercase tracking-widest">
                  Released 13 Nov 2026 • Dance & EDM
                </span>
                <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-3">
                  {TRACKS[2].title}
                </h2>
                <div className="flex flex-wrap gap-4 pt-3 text-sm font-mono text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5"><Play className="w-4 h-4 text-[#FF5A1F]" /> {TRACKS[2].plays} Plays</span>
                  <span>•</span>
                  <span>Duration: {TRACKS[2].duration}</span>
                </div>
              </div>

              <div>
                <a
                  href={TRACKS[2].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-lg shadow-[#FF5A1F]/30 hover:scale-105 transition-all"
                >
                  <Radio className="w-4 h-4" />
                  <span>Stream Latest Drop</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. MOST PLAYED SPOTLIGHT ("Finally") */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/95 border border-[#FF5A1F]/50 rounded-3xl p-8 sm:p-12 glow-orange">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 aspect-square rounded-2xl overflow-hidden border border-[#FF5A1F]/30 relative shadow-2xl">
              <TrackCover src={TRACKS[0].cover} title={TRACKS[0].title} className="w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="text-xs font-mono text-[#FFA043] uppercase bg-[#050914]/85 px-3 py-1 rounded-full">Most Played</span>
                <span className="text-xs font-mono text-white bg-[#050914]/85 px-3 py-1 rounded-full">{TRACKS[0].duration}</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#FF5A1F]/20 text-[#FFA043] text-xs font-mono uppercase tracking-widest">
                  Released 25 Mar 2026 • Pop
                </span>
                <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-3">
                  {TRACKS[0].title}
                </h2>
                <div className="flex flex-wrap gap-4 pt-3 text-sm font-mono text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5"><Play className="w-4 h-4 text-[#FF5A1F]" /> {TRACKS[0].plays} Plays</span>
                  <span>•</span>
                  <span>Duration: {TRACKS[0].duration}</span>
                </div>
              </div>

              <div>
                <a
                  href={TRACKS[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-lg shadow-[#FF5A1F]/30 hover:scale-105 transition-all"
                >
                  <Radio className="w-4 h-4" />
                  <span>Stream Most Played</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. BY THE NUMBERS STATS BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="font-heading text-3xl font-extrabold text-white">By The Numbers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Followers', value: ARTIST.followers },
            { label: 'Total Plays', value: ARTIST.totalPlays },
            { label: 'Tracks', value: ARTIST.tracksCount },
            { label: 'Total Runtime', value: ARTIST.totalRuntime },
            { label: 'Longest', value: ARTIST.longestTrack },
            { label: 'Shortest', value: ARTIST.shortestTrack }
          ].map((stat, i) => (
            <div key={i} className="bg-[#0A1428]/80 border border-[#FF5A1F]/25 rounded-2xl p-5 text-center hover:border-[#FF5A1F]/60 transition-all">
              <div className="font-heading text-xl sm:text-2xl font-extrabold text-white mb-1 text-[#FFA043]">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase font-mono tracking-wider text-[#94A3B8]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. THE STORY SO FAR (RELEASE TIMELINE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">Milestones</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">The Story So Far</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRACKS.map((t, idx) => (
            <div key={t.id} className="bg-[#0A1428]/70 border border-[#FF5A1F]/30 rounded-3xl p-6 space-y-4 hover:border-[#FF5A1F]/70 transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden border border-[#FF5A1F]/30 relative">
                  <TrackCover src={t.cover} title={t.title} className="w-full h-full" />
                  <div className="absolute top-3 left-3 bg-[#050914]/85 px-3 py-1 rounded-full text-xs font-mono text-[#FFA043]">
                    Milestone 0{idx + 1}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-[#FFA043]">
                  <span>{t.genre}</span>
                  <span>{t.date}</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white">{t.title}</h3>
                <p className="text-xs text-[#94A3B8] font-mono">
                  Plays: {t.plays} • Duration: {t.duration}
                </p>
              </div>

              <a
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#050914] border border-[#FF5A1F]/40 text-white hover:bg-[#FF5A1F] hover:border-[#FF5A1F] transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Radio className="w-4 h-4 text-[#FF5A1F]" />
                <span>SoundCloud Release</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FEATURED TRACK CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">Catalog</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">Featured Music</h2>
          </div>
          <button 
            onClick={() => navigateTo('music')}
            className="text-sm font-bold text-[#FFA043] hover:text-white transition-colors inline-flex items-center gap-2 self-start md:self-auto"
          >
            <span>View All Tracks ({TRACKS.length})</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRACKS.map((track) => (
            <div 
              key={track.id}
              className="bg-[#0A1428]/85 rounded-3xl border border-[#FF5A1F]/25 overflow-hidden hover:border-[#FF5A1F]/70 transition-all flex flex-col justify-between group shadow-xl glow-orange opacity-100 transform-none"
            >
              <div>
                <div className="relative aspect-square overflow-hidden">
                  <TrackCover src={track.cover} title={track.title} className="w-full h-full group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 right-3 bg-[#050914]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#FF5A1F]/30 text-xs font-mono text-[#FFA043]">
                    {track.genre}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-[#050914]/85 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white font-mono flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-[#FF5A1F]" />
                    <span>{track.duration}</span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#94A3B8] font-mono">
                    <span className="inline-flex items-center gap-1">
                      <Play className="w-3.5 h-3.5 text-[#FF5A1F]" />
                      {track.plays} plays
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {track.date}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-white group-hover:text-[#FFA043] transition-colors">
                    {track.title}
                  </h3>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <a
                  href={track.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#050914] border border-[#FF5A1F]/40 text-white hover:bg-[#FF5A1F] hover:border-[#FF5A1F] transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 group/btn"
                >
                  <Radio className="w-4 h-4 text-[#FF5A1F] group-hover/btn:text-white transition-colors" />
                  <span>Listen on SoundCloud</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FAN LOVE QUOTE SECTION (EXACT: "5,587 followers on SoundCloud.") */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0A1428] to-[#050914] border border-[#FF5A1F]/40 rounded-3xl p-10 sm:p-16 text-center space-y-6 glow-orange">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#FF5A1F]/15 flex items-center justify-center text-[#FF5A1F]">
            <Heart className="w-8 h-8 text-[#FF5A1F]" />
          </div>
          <blockquote className="font-heading text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            "I love my fans !!!!"
          </blockquote>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            5,587 followers on SoundCloud.
          </p>
        </div>
      </section>

      {/* 9. GENRES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0A1428] to-[#050914] border border-[#FF5A1F]/30 rounded-3xl p-8 sm:p-12 relative overflow-hidden glow-orange">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="px-3 py-1 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/40 text-[#FFA043] text-xs font-mono uppercase tracking-widest">
              Genres
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Pop • Dance & EDM
            </h2>
            <div className="pt-2 flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-xl bg-[#050914] border border-[#FF5A1F]/30 text-sm font-semibold text-white">Pop</span>
              <span className="px-4 py-2 rounded-xl bg-[#050914] border border-[#FF5A1F]/30 text-sm font-semibold text-white">Dance & EDM</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

// ==========================================
// MUSIC PAGE (#/music)
// ==========================================
function MusicPage() {
  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      
      {/* 1. CATALOG HEADER */}
      <section className="pt-12 sm:pt-20 pb-8 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h1 className="font-heading text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Discography Catalog
          </h1>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl mx-auto">
            Total plays across catalog: <span className="text-[#FFA043] font-bold">{ARTIST.totalPlays}</span> • Total runtime: <span className="text-[#FFA043] font-bold">{ARTIST.totalRuntime}</span>
          </p>
        </div>
      </section>

      {/* 2. SPOTLIGHT PAIR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">Spotlight Releases</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="bg-[#0A1428]/95 border border-[#FF5A1F]/50 rounded-3xl p-8 glow-orange flex flex-col justify-between space-y-6">
            <div className="aspect-square rounded-2xl overflow-hidden border border-[#FF5A1F]/30 relative shadow-xl bg-black">
              <TrackCover src={TRACKS[2].cover} title={TRACKS[2].title} className="w-full h-full opacity-90" />
              <div className="absolute top-3 left-3 bg-[#050914]/85 px-3 py-1 rounded-full text-xs font-mono text-[#FFA043]">
                Latest Drop
              </div>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#FF5A1F] uppercase">{TRACKS[2].date} • {TRACKS[2].genre}</span>
              <h3 className="font-heading text-2xl font-extrabold text-white">{TRACKS[2].title}</h3>
              <p className="text-xs font-mono text-[#94A3B8]">{TRACKS[2].plays} Plays • {TRACKS[2].duration}</p>
            </div>
            <a
              href={TRACKS[2].url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2"
            >
              <Radio className="w-4 h-4" />
              <span>Stream Latest Drop</span>
            </a>
          </div>

          <div className="bg-[#0A1428]/95 border border-[#FF5A1F]/50 rounded-3xl p-8 glow-orange flex flex-col justify-between space-y-6">
            <div className="aspect-square rounded-2xl overflow-hidden border border-[#FF5A1F]/30 relative shadow-xl">
              <TrackCover src={TRACKS[0].cover} title={TRACKS[0].title} className="w-full h-full" />
              <div className="absolute top-3 left-3 bg-[#050914]/85 px-3 py-1 rounded-full text-xs font-mono text-[#FFA043]">
                Most Played
              </div>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#FF5A1F] uppercase">{TRACKS[0].date} • {TRACKS[0].genre}</span>
              <h3 className="font-heading text-2xl font-extrabold text-white">{TRACKS[0].title}</h3>
              <p className="text-xs font-mono text-[#94A3B8]">{TRACKS[0].plays} Plays • {TRACKS[0].duration}</p>
            </div>
            <a
              href={TRACKS[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2"
            >
              <Radio className="w-4 h-4" />
              <span>Stream Most Played</span>
            </a>
          </div>

        </div>
      </section>

      {/* 3. RELEASE TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">Chronology</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">Release Timeline</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRACKS.map((t, idx) => (
            <div key={t.id} className="bg-[#0A1428]/70 border border-[#FF5A1F]/30 rounded-3xl p-6 space-y-4 hover:border-[#FF5A1F]/70 transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden border border-[#FF5A1F]/30 relative">
                  <TrackCover src={t.cover} title={t.title} className="w-full h-full" />
                  <div className="absolute top-3 left-3 bg-[#050914]/85 px-3 py-1 rounded-full text-xs font-mono text-[#FFA043]">
                    Milestone 0{idx + 1}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-[#FFA043]">
                  <span>{t.genre}</span>
                  <span>{t.date}</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white">{t.title}</h3>
                <p className="text-xs text-[#94A3B8] font-mono">
                  Plays: {t.plays} • Duration: {t.duration}
                </p>
              </div>

              <a
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#050914] border border-[#FF5A1F]/40 text-white hover:bg-[#FF5A1F] hover:border-[#FF5A1F] transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Radio className="w-4 h-4 text-[#FF5A1F]" />
                <span>SoundCloud Release</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 4. BY THE NUMBERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="font-heading text-3xl font-extrabold text-white">By The Numbers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Total Plays', value: ARTIST.totalPlays },
            { label: 'Tracks', value: ARTIST.tracksCount },
            { label: 'Total Runtime', value: ARTIST.totalRuntime },
            { label: 'Longest', value: ARTIST.longestTrack },
            { label: 'Shortest', value: ARTIST.shortestTrack },
            { label: 'Average', value: ARTIST.avgTrack }
          ].map((stat, i) => (
            <div key={i} className="bg-[#0A1428]/80 border border-[#FF5A1F]/25 rounded-2xl p-5 text-center hover:border-[#FF5A1F]/60 transition-all">
              <div className="font-heading text-xl sm:text-2xl font-extrabold text-white mb-1 text-[#FFA043]">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase font-mono tracking-wider text-[#94A3B8]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FULL TRACK CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="font-heading text-3xl font-extrabold text-white mt-1">All Released Tracks</h2>
        </div>

        <div className="space-y-6">
          {TRACKS.map((t, index) => (
            <div 
              key={t.id} 
              className="bg-[#0A1428]/60 border border-[#FF5A1F]/20 rounded-3xl p-6 sm:p-8 hover:border-[#FF5A1F]/60 transition-all flex flex-col md:flex-row items-center gap-6 group"
            >
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden flex-shrink-0 border border-[#FF5A1F]/30 relative">
                <TrackCover src={t.cover} title={t.title} className="w-full h-full group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-2 left-2 bg-[#050914]/85 px-2 py-0.5 rounded text-[10px] font-mono text-[#FFA043]">
                  #{index + 1}
                </div>
              </div>

              <div className="flex-1 text-center md:text-left space-y-2">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs font-mono text-[#94A3B8]">
                  <span className="text-[#FFA043] font-bold uppercase">{t.genre}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1"><Play className="w-3 h-3 text-[#FF5A1F]" /> {t.plays} plays</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1"><Calendar className="w-3 h-3" /> {t.date}</span>
                  <span>•</span>
                  <span>{t.duration}</span>
                </div>

                <h3 className="font-heading text-2xl font-bold text-white group-hover:text-[#FFA043] transition-colors">
                  {t.title}
                </h3>
              </div>

              <div className="flex-shrink-0 w-full md:w-auto">
                <a
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-[#050914] border border-[#FF5A1F]/40 text-white hover:bg-[#FF5A1F] hover:border-[#FF5A1F] transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Radio className="w-4 h-4 text-[#FF5A1F]" />
                  <span>Listen on SoundCloud</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. COMPARISON TABLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-heading text-3xl font-extrabold text-white mt-1">Release Comparison Table</h2>
        </div>

        <div className="bg-[#0A1428]/80 rounded-3xl border border-[#FF5A1F]/30 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#FF5A1F]/20 bg-[#050914]/60 text-xs font-mono text-[#FFA043] uppercase tracking-wider">
                  <th className="py-4 px-6">Track Title</th>
                  <th className="py-4 px-6">Genre</th>
                  <th className="py-4 px-6">Total Plays</th>
                  <th className="py-4 px-6">Release Date</th>
                  <th className="py-4 px-6">Duration</th>
                  <th className="py-4 px-6 text-right">SoundCloud Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FF5A1F]/10 text-sm">
                {TRACKS.map((t) => (
                  <tr key={t.id} className="hover:bg-[#FF5A1F]/5 transition-colors">
                    <td className="py-4 px-6 font-heading font-bold text-white flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-[#FF5A1F]/20">
                        <TrackCover src={t.cover} title={t.title} className="w-full h-full" />
                      </div>
                      <span className="truncate max-w-xs">{t.title}</span>
                    </td>
                    <td className="py-4 px-6 text-[#CBD5E1]">{t.genre}</td>
                    <td className="py-4 px-6 font-mono text-[#FFA043] font-bold">{t.plays}</td>
                    <td className="py-4 px-6 text-[#94A3B8] font-mono text-xs">{t.date}</td>
                    <td className="py-4 px-6 text-[#94A3B8] font-mono text-xs">{t.duration}</td>
                    <td className="py-4 px-6 text-right">
                      <a
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF5A1F]/10 border border-[#FF5A1F]/30 text-[#FFA043] hover:bg-[#FF5A1F] hover:text-white text-xs font-semibold transition-all"
                      >
                        <span>Listen</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
}

// ==========================================
// ABOUT PAGE (#/about) — EXACT TIMELINE MILESTONES & CLEANED SOUND
// ==========================================
function AboutPage({ navigateTo }: { navigateTo: (r: string) => void }) {
  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      
      {/* 1. ARTIST PROFILE */}
      <section className="pt-12 sm:pt-20 pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0A1428]/85 border border-[#FF5A1F]/35 rounded-3xl p-8 sm:p-12 glow-orange grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            <div className="aspect-square rounded-2xl overflow-hidden border-2 border-[#FF5A1F]/50 shadow-2xl">
              <ArtistAvatar src={ARTIST.avatarUrl} className="w-full h-full" />
            </div>

            <div className="md:col-span-2 space-y-4 text-center md:text-left">
              <span className="px-3 py-1 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/40 text-[#FFA043] text-xs font-mono uppercase tracking-widest inline-block">
                {ARTIST.location} • {ARTIST.age} Years Old
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                About Bryan
              </h1>
              <blockquote className="font-heading text-xl sm:text-2xl font-bold text-[#FFA043] leading-snug">
                "{ARTIST.bio}"
              </blockquote>
              <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed">
                Bryan is 25 years old, based in New Jersey, USA. Releasing Pop and Dance & EDM music exclusively on SoundCloud.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TIMELINE (EXACT FACT MILESTONES ONLY) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">Timeline</h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#0A1428]/70 border border-[#FF5A1F]/30 rounded-2xl p-6 font-mono text-sm text-white">
            25 Mar 2026 — Finally — Pop — 124,752 plays — 2:51
          </div>
          <div className="bg-[#0A1428]/70 border border-[#FF5A1F]/30 rounded-2xl p-6 font-mono text-sm text-white">
            3 Sep 2026 — See the fire in your eyes — Pop — 116,335 plays — 2:32
          </div>
          <div className="bg-[#0A1428]/70 border border-[#FF5A1F]/30 rounded-2xl p-6 font-mono text-sm text-white">
            13 Nov 2026 — 3AM WATCH OVER ME — Dance & EDM — 103,810 plays — 2:25
          </div>
        </div>
      </section>

      {/* 3. THE SOUND (ONLY POP AND DANCE & EDM + 3 TRACK TITLES WITH GENRES) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/80 border border-[#FF5A1F]/30 rounded-3xl p-8 sm:p-12 text-center space-y-6 glow-orange">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">The Sound</h2>
          <p className="text-[#CBD5E1] text-base max-w-xl mx-auto leading-relaxed">
            Pop and Dance & EDM.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            {TRACKS.map(t => (
              <div key={t.id} className="bg-[#050914] border border-[#FF5A1F]/30 rounded-xl p-4 text-left">
                <span className="text-xs font-mono text-[#FFA043]">{t.genre}</span>
                <h4 className="font-heading font-bold text-white text-base mt-1">{t.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CATALOG CHAPTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">Catalog Chapters</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRACKS.map((t) => (
            <div key={t.id} className="bg-[#0A1428]/60 border border-[#FF5A1F]/20 rounded-3xl p-6 space-y-4 hover:border-[#FF5A1F]/60 transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden border border-[#FF5A1F]/30">
                  <TrackCover src={t.cover} title={t.title} className="w-full h-full" />
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-[#FFA043]">
                  <span>{t.genre}</span>
                  <span>{t.date}</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-white">{t.title}</h3>
                <p className="text-xs text-[#CBD5E1] font-mono">
                  Plays: {t.plays} • Duration: {t.duration}
                </p>
              </div>

              <a
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#050914] border border-[#FF5A1F]/40 text-white hover:bg-[#FF5A1F] hover:border-[#FF5A1F] transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Radio className="w-4 h-4 text-[#FF5A1F]" />
                <span>SoundCloud Track</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FUTURE TEASER */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="px-4 py-1.5 rounded-full bg-[#FF5A1F]/20 border border-[#FF5A1F]/40 text-[#FFA043] text-xs font-mono uppercase tracking-widest inline-block">
          What's Next
        </span>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          New music soon !!!!!
        </h2>
        <div>
          <button
            onClick={() => navigateTo('connect')}
            className="px-8 py-4 rounded-full bg-[#0A1428] border border-[#FF5A1F]/40 text-white font-bold text-sm tracking-wider uppercase hover:bg-[#FF5A1F]/15 hover:border-[#FF5A1F] transition-all"
          >
            Connect & Links
          </button>
        </div>
      </section>

    </div>
  );
}

// ==========================================
// CONNECT PAGE (#/connect) — 6 SECTIONS
// ==========================================
function ConnectPage() {
  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      
      {/* 1. CONNECT HUB */}
      <section className="pt-12 sm:pt-20 pb-8 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-[#FF5A1F] shadow-2xl glow-orange">
            <ArtistAvatar src={ARTIST.avatarUrl} className="w-full h-full" />
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Connect With Bryan
          </h1>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl mx-auto">
            Bryan's only platform is SoundCloud.
          </p>

          <div>
            <a
              href={ARTIST.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-xl shadow-[#FF5A1F]/30 hover:scale-105 transition-all"
            >
              <Radio className="w-5 h-5" />
              <span>Visit Official SoundCloud Profile</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. LATEST RELEASE CARD */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/80 border border-[#FF5A1F]/30 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 glow-orange">
          <div className="w-36 h-36 rounded-2xl overflow-hidden flex-shrink-0 border border-[#FF5A1F]/30 bg-black">
            <TrackCover src={TRACKS[2].cover} title={TRACKS[2].title} className="w-full h-full opacity-90" />
          </div>
          <div className="space-y-2 text-center md:text-left flex-1">
            <span className="text-xs font-mono text-[#FFA043]">Latest Release • 13 Nov 2026</span>
            <h3 className="font-heading text-2xl font-bold text-white">{TRACKS[2].title}</h3>
            <p className="text-sm text-[#94A3B8] font-mono">{TRACKS[2].plays} Plays • {TRACKS[2].genre} • {TRACKS[2].duration}</p>
          </div>
          <a
            href={TRACKS[2].url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-[#050914] border border-[#FF5A1F]/40 text-white hover:bg-[#FF5A1F] transition-all text-xs font-bold uppercase tracking-wider"
          >
            Listen
          </a>
        </div>
      </section>

      {/* 3. MOST PLAYED CARD */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/80 border border-[#FF5A1F]/30 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 glow-orange">
          <div className="w-36 h-36 rounded-2xl overflow-hidden flex-shrink-0 border border-[#FF5A1F]/30">
            <TrackCover src={TRACKS[0].cover} title={TRACKS[0].title} className="w-full h-full" />
          </div>
          <div className="space-y-2 text-center md:text-left flex-1">
            <span className="text-xs font-mono text-[#FFA043]">Most Played • 25 Mar 2026</span>
            <h3 className="font-heading text-2xl font-bold text-white">{TRACKS[0].title}</h3>
            <p className="text-sm text-[#94A3B8] font-mono">{TRACKS[0].plays} Plays • {TRACKS[0].genre} • {TRACKS[0].duration}</p>
          </div>
          <a
            href={TRACKS[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-[#050914] border border-[#FF5A1F]/40 text-white hover:bg-[#FF5A1F] transition-all text-xs font-bold uppercase tracking-wider"
          >
            Listen
          </a>
        </div>
      </section>

      {/* 4. DIRECT MESSAGING INFO */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/60 border border-[#FF5A1F]/20 rounded-3xl p-8 sm:p-10 space-y-4 text-center">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#FF5A1F]/10 flex items-center justify-center text-[#FF5A1F]">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-white">Contacting Bryan</h3>
          <p className="text-[#94A3B8] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            To contact Bryan, send a message through his SoundCloud profile at https://soundcloud.com/bfantamusic.
          </p>
          <div className="pt-2">
            <a
              href={ARTIST.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#FFA043] hover:text-white font-semibold text-sm transition-colors"
            >
              <span>SoundCloud Messaging</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. NEW MUSIC SOON TEASER */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="px-4 py-1.5 rounded-full bg-[#FF5A1F]/20 border border-[#FF5A1F]/40 text-[#FFA043] text-xs font-mono uppercase tracking-widest inline-block">
          Updates
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          New music soon !!!!!
        </h2>
        <p className="text-[#94A3B8] text-sm">
          Exclusively on SoundCloud.
        </p>
      </section>

      {/* 6. TRACK DEEP LINKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl sm:text-8xl font-extrabold text-white mt-1">Track Deep Links</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRACKS.map((t) => (
            <div key={t.id} className="bg-[#0A1428]/80 border border-[#FF5A1F]/30 rounded-2xl p-6 space-y-4 flex flex-col justify-between hover:border-[#FF5A1F]/60 transition-all">
              <div className="space-y-3">
                <div className="aspect-video rounded-xl overflow-hidden border border-[#FF5A1F]/20">
                  <TrackCover src={t.cover} title={t.title} className="w-full h-full" />
                </div>
                <span className="text-[10px] font-mono text-[#FFA043] uppercase">{t.genre} • {t.plays} Plays</span>
                <h3 className="font-heading font-bold text-white text-lg">{t.title}</h3>
                <p className="text-xs text-[#94A3B8] font-mono truncate">{t.url}</p>
              </div>

              <a
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-[#050914] border border-[#FF5A1F]/40 text-white hover:bg-[#FF5A1F] hover:border-[#FF5A1F] transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Radio className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>Open Track</span>
              </a>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
