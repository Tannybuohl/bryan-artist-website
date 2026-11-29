import React, { useState, useEffect } from 'react';
import { 
  Play, 
  ExternalLink, 
  Users, 
  Music as MusicIcon, 
  Radio, 
  Heart, 
  ArrowUp, 
  Send, 
  Clock, 
  Calendar, 
  Flame, 
  ShieldCheck,
  MessageSquare,
  Volume2,
  X,
  Menu
} from 'lucide-react';

// --- VERIFIED FACTS ONLY ---
const ARTIST = {
  name: "Bryan",
  location: "New Jersey, USA",
  age: 25,
  followers: "5,587",
  following: "2",
  tracksCount: 3,
  totalPlays: "344,897",
  bio: "25yrs / I love my fans !!!! / New music soon !!!!!",
  soundcloudUrl: "https://soundcloud.com/bfantamusic",
  verified: true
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
    cover: "https://i1.sndcdn.com/artworks-0BpCmmfcMAgP2own-qdxVCQ-t500x500.jpg",
    coverDesc: "Night sky / Milky Way deep blue, man silhouette, red FINALLY text"
  },
  {
    id: "see-the-fire-in-your-eyes",
    title: "See the fire in your eyes",
    plays: "116,335",
    date: "3 Sep 2026",
    genre: "Pop",
    duration: "2:32",
    url: "https://soundcloud.com/bfantamusic/see-the-fire-in-your-eyes",
    cover: "https://i1.sndcdn.com/artworks-cn9pRWh9cECKdYQ0-cNskDQ-t500x500.jpg",
    coverDesc: "Fiery orange eye/sunset, orange BRYAN, green title text"
  },
  {
    id: "3am-watch-over-me-deleting",
    title: "3AM WATCH OVER ME (deleting soon)",
    plays: "103,810",
    date: "13 Nov 2026",
    genre: "Dance & EDM",
    duration: "2:25",
    url: "https://soundcloud.com/bfantamusic/3am-watch-over-me-deleting",
    cover: "https://i1.sndcdn.com/artworks-hHT50IlTKcUpzBx9-BP0mHg-t500x500.jpg",
    coverDesc: "Solid black square"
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

// Soundcloud Badge Component
function SoundCloudBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5A1F]/10 border border-[#FF5A1F]/40 text-[#FFA043] text-xs font-semibold tracking-wider ${className}`}>
      <ShieldCheck className="w-3.5 h-3.5 text-[#FF5A1F]" />
      <span>SoundCloud Artist Pro Verified</span>
    </div>
  );
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);
  const [activePlayingTrack, setActivePlayingTrack] = useState<string | null>(null);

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

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribeSuccess(true);
      setEmailInput('');
      setTimeout(() => setSubscribeSuccess(false), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#050914] text-[#F1F5F9] font-sans selection:bg-[#FF5A1F] selection:text-white relative overflow-x-hidden starry-bg">
      
      {/* Ambient background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF5A1F]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-10 w-[500px] h-[500px] bg-[#0A1428] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#FF5A1F]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* STICKY HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#050914]/85 border-b border-[#0A1428] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigateTo('home')}>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tighter text-white hover:text-[#FFA043] transition-colors">
              BRYAN
            </h1>
            <div className="hidden sm:block">
              <SoundCloudBadge />
            </div>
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
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF5A1F] to-[#FFA043] rounded-full" />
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
              <span>SoundCloud Pro</span>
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
          <div className="md:hidden absolute top-20 left-0 right-0 bg-[#050914]/95 backdrop-blur-2xl border-b border-[#0A1428] px-6 py-6 shadow-2xl">
            <div className="flex flex-col gap-4">
              <div className="mb-2">
                <SoundCloudBadge />
              </div>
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
          </div>
        )}
      </header>

      {/* PAGE ROUTING */}
      <main>
        {currentRoute === 'home' && <HomePage navigateTo={navigateTo} handleSubscribe={handleSubscribe} emailInput={emailInput} setEmailInput={setEmailInput} subscribeSuccess={subscribeSuccess} />}
        {currentRoute === 'music' && <MusicPage handleSubscribe={handleSubscribe} emailInput={emailInput} setEmailInput={setEmailInput} subscribeSuccess={subscribeSuccess} />}
        {currentRoute === 'about' && <AboutPage navigateTo={navigateTo} />}
        {currentRoute === 'connect' && <ConnectPage handleSubscribe={handleSubscribe} emailInput={emailInput} setEmailInput={setEmailInput} subscribeSuccess={subscribeSuccess} />}
      </main>

      {/* SHARED FOOTER */}
      <footer className="border-t border-[#0A1428] bg-[#050914] pt-16 pb-12 mt-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#0A1428]/80">
            
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-heading text-3xl font-extrabold text-white tracking-tighter">BRYAN</span>
                <SoundCloudBadge />
              </div>
              <p className="text-[#94A3B8] text-sm max-w-sm mb-6 leading-relaxed">
                {ARTIST.bio}
              </p>
              <div className="text-xs text-[#64748B]">
                {ARTIST.location} • Verified SoundCloud Artist Pro
              </div>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white uppercase text-xs tracking-widest mb-4 text-[#FFA043]">Navigation</h4>
              <ul className="space-y-2.5 text-sm">
                <li><button onClick={() => navigateTo('home')} className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">Home</button></li>
                <li><button onClick={() => navigateTo('music')} className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">Music Catalog</button></li>
                <li><button onClick={() => navigateTo('about')} className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">About Bryan</button></li>
                <li><button onClick={() => navigateTo('connect')} className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">Connect & Links</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white uppercase text-xs tracking-widest mb-4 text-[#FFA043]">SoundCloud Pro</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href={ARTIST.soundcloudUrl} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors inline-flex items-center gap-1.5">
                    <span>Official Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a href={TRACKS[0].url} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">Finally (124k+ plays)</a>
                </li>
                <li>
                  <a href={TRACKS[1].url} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">See the fire in your eyes</a>
                </li>
                <li>
                  <a href={TRACKS[2].url} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#FF5A1F] transition-colors">3AM Watch Over Me</a>
                </li>
              </ul>
            </div>

          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] gap-4">
            <div>
              © 2026 Bryan. All rights reserved. SoundCloud Artist Pro.
            </div>
            <div className="flex items-center gap-6">
              <span>{ARTIST.followers} Followers</span>
              <span>•</span>
              <span>{ARTIST.totalPlays} Total Plays</span>
              <span>•</span>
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
function HomePage({ navigateTo, handleSubscribe, emailInput, setEmailInput, subscribeSuccess }: { 
  navigateTo: (r: string) => void;
  handleSubscribe: (e: React.FormEvent) => void;
  emailInput: string;
  setEmailInput: (s: string) => void;
  subscribeSuccess: boolean;
}) {
  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      
      {/* SECTION 1: HERO */}
      <section className="relative pt-12 sm:pt-20 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            
            <div className="flex justify-center mb-2">
              <SoundCloudBadge />
            </div>

            <div className="inline-block">
              <span className="px-3.5 py-1.5 rounded-full bg-[#0A1428] border border-[#FF5A1F]/30 text-[#FFA043] text-xs font-mono uppercase tracking-widest">
                New Jersey, USA • 25 Years Old • Pop & Dance & EDM
              </span>
            </div>

            <h1 className="font-heading text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white glow-text">
              BRYAN
            </h1>

            <p className="text-lg sm:text-xl text-[#CBD5E1] max-w-2xl mx-auto font-light leading-relaxed">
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

        <div className="mt-16 max-w-5xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden border border-[#FF5A1F]/30 glow-orange group bg-[#0A1428]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-transparent z-10" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1 h-64 sm:h-80">
              {TRACKS.map((t) => (
                <div key={t.id} className="relative overflow-hidden group/item">
                  <TrackCover src={t.cover} title={t.title} className="w-full h-full transform group-hover/item:scale-110 transition-transform duration-700 opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#FFA043]">{t.genre}</span>
                    <h3 className="font-heading font-bold text-white text-sm sm:text-base truncate">{t.title}</h3>
                    <span className="text-xs text-[#94A3B8]">{t.plays} plays</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { label: 'Followers', value: ARTIST.followers, icon: Users },
            { label: 'Total Plays', value: ARTIST.totalPlays, icon: Play },
            { label: 'Released Tracks', value: String(ARTIST.tracksCount), icon: MusicIcon },
            { label: 'Following', value: ARTIST.following, icon: Heart }
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="bg-[#0A1428]/60 backdrop-blur-md border border-[#FF5A1F]/20 rounded-2xl p-6 text-center hover:border-[#FF5A1F]/60 transition-all group">
                <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-[#FF5A1F]/10 flex items-center justify-center text-[#FF5A1F] group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-heading text-2xl sm:text-4xl font-extrabold text-white mb-1 group-hover:text-[#FFA043] transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs uppercase font-mono tracking-wider text-[#94A3B8]">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: FEATURED TRACKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">SoundCloud Catalog</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">Featured Releases</h2>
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
            <div key={track.id} className="bg-[#0A1428]/80 rounded-3xl border border-[#FF5A1F]/20 overflow-hidden hover:border-[#FF5A1F]/60 transition-all flex flex-col justify-between group shadow-xl">
              <div>
                <div className="relative aspect-square overflow-hidden">
                  <TrackCover src={track.cover} title={track.title} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-[#050914]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#FF5A1F]/30 text-xs font-mono text-[#FFA043]">
                    {track.genre}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-[#050914]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white font-mono flex items-center gap-1.5">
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

                  <p className="text-xs text-[#94A3B8] font-mono italic">
                    Cover: {track.coverDesc}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <a
                  href={track.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#050914] border border-[#FF5A1F]/40 text-white hover:bg-[#FF5A1F] hover:border-[#FF5A1F] transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 group/btn"
                >
                  <Radio className="w-4 h-4 text-[#FF5A1F] group-hover/btn:text-white transition-colors" />
                  <span>Listen on SoundCloud</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: GENRE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0A1428] to-[#050914] border border-[#FF5A1F]/30 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="px-3 py-1 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/40 text-[#FFA043] text-xs font-mono uppercase tracking-widest">
              Genres & Releases
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Pop & Dance & EDM, late-night pop
            </h2>
            <div className="pt-2 flex flex-wrap gap-3">
              {TRACKS.map(t => (
                <div key={t.id} className="px-4 py-2.5 rounded-xl bg-[#050914] border border-[#FF5A1F]/30 text-xs font-mono text-white flex items-center gap-2">
                  <span className="text-[#FFA043] font-bold">{t.title}</span>
                  <span className="text-[#94A3B8]">• {t.genre} • {t.date} • {t.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OFFICIAL CATALOG COVERS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">Visual Universe</span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mt-1">Official Catalog Covers</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {TRACKS.map((t) => (
            <a 
              key={t.id} 
              href={t.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden border border-[#FF5A1F]/30 glow-orange block"
            >
              <TrackCover src={t.cover} title={t.title} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-[#FFA043] uppercase">{t.genre}</span>
                  <h4 className="font-heading font-bold text-white text-lg">{t.title}</h4>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg shadow-[#FF5A1F]/40">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SECTION 6: EMAIL CAPTURE */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#0A1428] to-[#050914] border border-[#FF5A1F]/50 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl glow-orange">
          <div className="max-w-xl mx-auto space-y-4 relative z-10">
            <span className="px-3.5 py-1 rounded-full bg-[#FF5A1F]/20 border border-[#FF5A1F]/40 text-[#FFA043] text-xs font-mono uppercase tracking-widest inline-block">
              Fan Dispatch
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              NEW MUSIC SOON !!!!!
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base">
              Sign up to be notified when new music drops on SoundCloud.
            </p>

            {subscribeSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-sm font-medium animate-fadeIn">
                Success! You're on the list.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 px-5 py-4 rounded-full bg-[#050914] border border-[#FF5A1F]/30 text-white placeholder-[#64748B] text-sm focus:outline-none focus:border-[#FF5A1F] transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-lg shadow-[#FF5A1F]/30 hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Notify Me</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}

// ==========================================
// MUSIC PAGE (#/music)
// ==========================================
function MusicPage({ handleSubscribe, emailInput, setEmailInput, subscribeSuccess }: {
  handleSubscribe: (e: React.FormEvent) => void;
  emailInput: string;
  setEmailInput: (s: string) => void;
  subscribeSuccess: boolean;
}) {
  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      
      {/* SECTION 1: CATALOG INTRO */}
      <section className="pt-12 sm:pt-20 pb-8 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <SoundCloudBadge className="mx-auto" />
          <h1 className="font-heading text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Discography Catalog
          </h1>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl mx-auto">
            Total plays across catalog: <span className="text-[#FFA043] font-bold">{ARTIST.totalPlays}</span>.
          </p>
        </div>
      </section>

      {/* SECTION 2: FEATURED PLAYER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/90 border border-[#FF5A1F]/40 rounded-3xl p-6 sm:p-10 glow-orange">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            
            <div className="w-full lg:w-1/3 aspect-square rounded-2xl overflow-hidden border border-[#FF5A1F]/30 relative shadow-2xl">
              <TrackCover src={TRACKS[0].cover} title={TRACKS[0].title} className="w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="text-xs font-mono text-[#FFA043] uppercase bg-[#050914]/85 px-3 py-1 rounded-full">Spotlight #1</span>
                <span className="text-xs font-mono text-white bg-[#050914]/85 px-3 py-1 rounded-full">{TRACKS[0].duration}</span>
              </div>
            </div>

            <div className="w-full lg:w-2/3 space-y-6">
              <div>
                <span className="text-xs font-mono text-[#FF5A1F] uppercase tracking-widest">{TRACKS[0].plays} Plays</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  {TRACKS[0].title}
                </h2>
                <span className="inline-block text-xs text-[#94A3B8] mt-1 font-mono">Released {TRACKS[0].date} • Genre: {TRACKS[0].genre}</span>
              </div>

              <p className="text-xs text-[#94A3B8] font-mono italic">
                Cover: {TRACKS[0].coverDesc}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={TRACKS[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-lg shadow-[#FF5A1F]/30 hover:scale-105 transition-all flex items-center gap-2.5"
                >
                  <Radio className="w-4 h-4" />
                  <span>Stream on SoundCloud</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: FULL TRACK CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">Complete Discography</span>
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

                <p className="text-xs text-[#94A3B8] font-mono italic">
                  Cover: {t.coverDesc}
                </p>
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

      {/* SECTION 4: COMPARISON TABLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">Catalog Stats</span>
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

      {/* SECTION 5: STATS SUMMARY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/60 border border-[#FF5A1F]/20 rounded-3xl p-8 text-center space-y-3">
          <SoundCloudBadge className="mx-auto" />
          <h3 className="font-heading text-xl font-bold text-white">Verified SoundCloud Artist Pro</h3>
          <p className="text-sm text-[#94A3B8] font-mono">
            {ARTIST.followers} Followers • {ARTIST.totalPlays} Total Plays • {ARTIST.tracksCount} Tracks
          </p>
        </div>
      </section>

      {/* SECTION 6: COMING SOON NEWSLETTER */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#0A1428] to-[#050914] border border-[#FF5A1F]/50 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl glow-orange">
          <div className="max-w-xl mx-auto space-y-4 relative z-10">
            <span className="px-3.5 py-1 rounded-full bg-[#FF5A1F]/20 border border-[#FF5A1F]/40 text-[#FFA043] text-xs font-mono uppercase tracking-widest inline-block">
              Upcoming Drops
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              NEW MUSIC SOON !!!!!
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base">
              Sign up to be notified when new music drops on SoundCloud.
            </p>

            {subscribeSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-sm font-medium animate-fadeIn">
                Success! You're on the list.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 px-5 py-4 rounded-full bg-[#050914] border border-[#FF5A1F]/30 text-white placeholder-[#64748B] text-sm focus:outline-none focus:border-[#FF5A1F] transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-lg shadow-[#FF5A1F]/30 hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Notify Me</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}

// ==========================================
// ABOUT PAGE (#/about)
// ==========================================
function AboutPage({ navigateTo }: { navigateTo: (r: string) => void }) {
  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      
      {/* SECTION 1: ARTIST PROFILE */}
      <section className="pt-12 sm:pt-20 pb-8 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <SoundCloudBadge className="mx-auto" />
          <h1 className="font-heading text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            About Bryan
          </h1>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl mx-auto">
            {ARTIST.location} • {ARTIST.age} Years Old • Verified SoundCloud Artist Pro
          </p>
        </div>
      </section>

      {/* SECTION 2: BIO & ROOTS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/80 border border-[#FF5A1F]/30 rounded-3xl p-8 sm:p-12 glow-orange space-y-6">
          <div className="flex items-center gap-3 text-[#FF5A1F]">
            <Flame className="w-6 h-6 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFA043]">Verbatim Bio Quote</span>
          </div>

          <blockquote className="font-heading text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            "{ARTIST.bio}"
          </blockquote>

          <p className="text-[#CBD5E1] text-base leading-relaxed">
            Bryan is 25, from New Jersey, USA. Verified SoundCloud Artist Pro. Pop + late-night Dance & EDM. {ARTIST.followers} followers, {ARTIST.following} following, {ARTIST.totalPlays} total plays across {ARTIST.tracksCount} tracks. SoundCloud is his only platform at <a href={ARTIST.soundcloudUrl} target="_blank" rel="noopener noreferrer" className="text-[#FFA043] underline">{ARTIST.soundcloudUrl}</a>.
          </p>
        </div>
      </section>

      {/* SECTION 3: THE SOUND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">Sonic Identity</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
              Pop & Late-Night Dance & EDM
            </h2>
            <p className="text-[#94A3B8] text-base leading-relaxed">
              Bryan releases exclusively on SoundCloud.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-[#FFA043]">
              <span>✓ 5,587 Followers</span>
              <span>✓ 2 Following</span>
              <span>✓ 3 Official Releases</span>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-[#FF5A1F]/30 aspect-video glow-orange bg-[#0A1428]">
            <TrackCover src={TRACKS[1].cover} title={TRACKS[1].title} className="w-full h-full opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-xs font-mono text-[#FFA043] uppercase">See the fire in your eyes</span>
              <h4 className="font-heading text-white text-xl font-bold">116,335 Plays • Sep 2026</h4>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TRACK CHAPTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">Discography Chapters</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">The Three Tracks</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRACKS.map((t, idx) => (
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
                <p className="text-xs text-[#94A3B8] font-mono italic">
                  Cover: {t.coverDesc}
                </p>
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

      {/* SECTION 5: FAN COMMUNITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0A1428] to-[#050914] border border-[#FF5A1F]/30 rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#FF5A1F]/15 flex items-center justify-center text-[#FF5A1F]">
            <Heart className="w-7 h-7 text-[#FF5A1F]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
            "{ARTIST.bio}"
          </h2>
          <p className="text-[#94A3B8] text-base max-w-xl mx-auto leading-relaxed">
            Followers: <span className="text-white font-bold">{ARTIST.followers}</span>. Following: <span className="text-white font-bold">{ARTIST.following}</span>.
          </p>
          <div>
            <a
              href={ARTIST.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FF5A1F] text-white font-bold text-sm tracking-wider uppercase shadow-lg shadow-[#FF5A1F]/30 hover:scale-105 transition-all"
            >
              <Users className="w-4 h-4" />
              <span>SoundCloud Profile ({ARTIST.followers})</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 6: FUTURE TEASER */}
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
// CONNECT PAGE (#/connect)
// ==========================================
function ConnectPage({ handleSubscribe, emailInput, setEmailInput, subscribeSuccess }: {
  handleSubscribe: (e: React.FormEvent) => void;
  emailInput: string;
  setEmailInput: (s: string) => void;
  subscribeSuccess: boolean;
}) {
  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      
      {/* SECTION 1: CONNECT HUB */}
      <section className="pt-12 sm:pt-20 pb-8 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <SoundCloudBadge className="mx-auto" />
          <h1 className="font-heading text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Connect With Bryan
          </h1>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl mx-auto">
            Bryan's only platform is SoundCloud.
          </p>
        </div>
      </section>

      {/* SECTION 2: SOUNDCLOUD PROFILE CARD */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/90 border border-[#FF5A1F]/40 rounded-3xl p-8 sm:p-12 glow-orange text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 mx-auto rounded-full bg-[#FF5A1F]/20 border-2 border-[#FF5A1F] flex items-center justify-center text-[#FF5A1F] shadow-lg shadow-[#FF5A1F]/30">
            <Radio className="w-10 h-10 text-[#FFA043]" />
          </div>

          <div className="space-y-2">
            <div className="inline-block">
              <SoundCloudBadge />
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-white">bfantamusic</h2>
            <p className="text-sm text-[#94A3B8] font-mono">{ARTIST.soundcloudUrl}</p>
          </div>

          <div className="flex justify-center gap-8 py-4 border-y border-[#FF5A1F]/20 max-w-md mx-auto text-sm font-mono">
            <div>
              <div className="text-white font-bold text-lg">{ARTIST.followers}</div>
              <div className="text-[#94A3B8] text-xs">Followers</div>
            </div>
            <div>
              <div className="text-white font-bold text-lg">{ARTIST.following}</div>
              <div className="text-[#94A3B8] text-xs">Following</div>
            </div>
            <div>
              <div className="text-[#FFA043] font-bold text-lg">{ARTIST.tracksCount}</div>
              <div className="text-[#94A3B8] text-xs">Tracks</div>
            </div>
          </div>

          <div>
            <a
              href={ARTIST.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-xl shadow-[#FF5A1F]/30 hover:scale-105 transition-all"
            >
              <ExternalLink className="w-5 h-5" />
              <span>Visit SoundCloud Profile</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 3: DIRECT MESSAGING */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1428]/60 border border-[#FF5A1F]/20 rounded-3xl p-8 sm:p-10 space-y-4 text-center">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#FF5A1F]/10 flex items-center justify-center text-[#FF5A1F]">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-white">Contact via SoundCloud Messaging</h3>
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

      {/* SECTION 4: RELEASE DEEP LINKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-[#FF5A1F] font-mono text-xs uppercase tracking-widest">Direct Links</span>
          <h2 className="font-heading text-3xl font-extrabold text-white mt-1">Track Deep Links</h2>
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
                <p className="text-xs text-[#94A3B8] font-mono">{t.url}</p>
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

      {/* SECTION 5: FAN DISPATCH NEWSLETTER */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#0A1428] to-[#050914] border border-[#FF5A1F]/50 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl glow-orange">
          <div className="max-w-xl mx-auto space-y-4 relative z-10">
            <span className="px-3.5 py-1 rounded-full bg-[#FF5A1F]/20 border border-[#FF5A1F]/40 text-[#FFA043] text-xs font-mono uppercase tracking-widest inline-block">
              Fan Dispatch
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              NEW MUSIC SOON !!!!!
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base">
              Sign up to be notified when new music drops on SoundCloud.
            </p>

            {subscribeSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-sm font-medium animate-fadeIn">
                Success! You're on the list.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 px-5 py-4 rounded-full bg-[#050914] border border-[#FF5A1F]/30 text-white placeholder-[#64748B] text-sm focus:outline-none focus:border-[#FF5A1F] transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#ff7733] text-white font-bold text-sm tracking-wider uppercase shadow-lg shadow-[#FF5A1F]/30 hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Notify Me</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 6: SUMMARY */}
      <section className="max-w-3xl mx-auto px-4 text-center space-y-4">
        <div className="inline-block">
          <SoundCloudBadge />
        </div>
        <p className="text-xs text-[#64748B]">
          Bryan • New Jersey, USA • 25 years old • {ARTIST.followers} followers • SoundCloud Exclusive
        </p>
      </section>

    </div>
  );
}
