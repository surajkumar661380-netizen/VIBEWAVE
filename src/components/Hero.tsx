import React, { useState, useRef } from 'react';
import { Play, ListMusic, Sparkles, Volume2, ShieldCheck, ArrowDown, Camera, Check, RefreshCw } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { siteConfig } from '../config/siteConfig';

export const Hero: React.FC = () => {
  const { togglePlayPause, isPlaying, currentTrack, profileImage, setProfileImage, resetProfileImage } = useMusic();
  const [bgLoaded, setBgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const heroImageSrc = imgError 
    ? (siteConfig.fallbackProfileImage || '/images/profile.jpg') 
    : profileImage;

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        if (base64) {
          setProfileImage(base64);
          setImgError(false);
          setUploadSuccess(true);
          setTimeout(() => setUploadSuccess(false), 3000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* 1. Background Photo with Cinematic Ambient Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={heroImageSrc}
          alt={`${siteConfig.name} Atmosphere`}
          onError={() => setImgError(true)}
          onLoad={() => setBgLoaded(true)}
          className={`w-full h-full object-cover object-center transition-opacity duration-1000 scale-105 transform ease-out ${
            bgLoaded ? 'opacity-20' : 'opacity-10'
          } blur-sm`}
        />
        {/* Layered dark gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/85 via-[#050505]/92 to-[#050505]" />
        
        {/* Subtle glowing ambient lights */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-orange-600 rounded-full blur-[160px] opacity-25 pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900 rounded-full blur-[140px] opacity-30 pointer-events-none" />
      </div>

      {/* 2. Glassmorphic Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* PROMINENT FRONT PHOTO SPOTLIGHT */}
        <div className="relative mb-8 group">
          {/* Ambient glowing outer aura */}
          <div
            className={`absolute -inset-2 rounded-full bg-gradient-to-tr from-orange-600 via-amber-500 to-orange-400 blur-xl transition-all duration-700 ${
              isPlaying ? 'opacity-70 scale-105 animate-pulse' : 'opacity-40 group-hover:opacity-60'
            }`}
          />

          {/* Front Portrait Circle Frame */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full p-1 bg-gradient-to-tr from-orange-500 via-amber-400 to-orange-600 shadow-[0_0_50px_rgba(249,115,22,0.4)]">
            <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 relative border-2 border-black/60">
              <img
                src={heroImageSrc}
                alt={`${siteConfig.name} Front Profile`}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover overlay with Quick Upload / Change Option */}
              <div className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-1.5 p-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-full bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold flex items-center gap-1.5 shadow-lg transition-transform active:scale-95 cursor-pointer"
                  title="Upload / Change Photo"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Change Photo</span>
                </button>
                {profileImage !== siteConfig.profileImage && (
                  <button
                    type="button"
                    onClick={resetProfileImage}
                    className="text-[10px] text-zinc-300 hover:text-white underline cursor-pointer flex items-center gap-1"
                  >
                    <RefreshCw className="w-2.5 h-2.5" /> Reset
                  </button>
                )}
              </div>
            </div>

            {/* Hidden File Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            {/* Live Playing Equalizer Badge on Portrait Corner */}
            <div className="absolute -bottom-2 right-2 sm:right-4 px-3 py-1 rounded-full bg-black/90 backdrop-blur-md border border-orange-500/40 text-orange-400 shadow-xl flex items-center gap-1.5 text-[11px] font-bold tracking-wider">
              {isPlaying ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                  <span className="text-white text-[10px] uppercase font-mono">LIVE ON AIR</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3 text-orange-400" />
                  <span className="text-zinc-300 text-[10px] uppercase">CURATOR</span>
                </>
              )}
            </div>
          </div>

          {/* Quick Success Toast when user updates photo */}
          {uploadSuccess && (
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-1.5 shadow-lg animate-in fade-in slide-in-from-top-2 duration-300">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Photo updated successfully!</span>
            </div>
          )}
        </div>

        {/* Curated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-lg mb-6 hover:border-orange-500/40 transition-colors">
          <span className="px-2 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 text-[10px] font-bold uppercase tracking-wider">
            Live Stream
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-300">
            {siteConfig.hero.badgeText}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
        </div>

        {/* Cinematic Main Headings */}
        <h1 className="font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.08] drop-shadow-2xl mb-5">
          <span className="block text-white">
            {siteConfig.hero.titleLine1}
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300">
            {siteConfig.hero.titleLine2}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-base sm:text-lg text-zinc-400 font-normal leading-relaxed mb-8">
          {siteConfig.hero.subtitle}
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-10">
          {/* Start Listening / Play Button */}
          <button
            onClick={() => {
              if (!isPlaying) togglePlayPause();
              scrollToSection('#player');
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-400 hover:from-orange-500 hover:to-orange-300 text-black font-bold text-sm sm:text-base shadow-[0_0_25px_rgba(234,88,12,0.35)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-full bg-black/15 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-4 h-4 fill-black text-black translate-x-0.5" />
            </div>
            <span>{siteConfig.hero.primaryButtonText}</span>
          </button>

          {/* View Playlist Button */}
          <button
            onClick={() => scrollToSection('#playlist')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
          >
            <ListMusic className="w-5 h-5 text-orange-400" />
            <span>{siteConfig.hero.secondaryButtonText}</span>
          </button>
        </div>

        {/* Quick Highlights / Mini Status Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 w-full max-w-2xl px-5 py-3.5 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
              <Volume2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Lossless Audio</p>
              <p className="text-[11px] text-zinc-400">Curated soundscape</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Official 4K</p>
              <p className="text-[11px] text-zinc-400">YouTube IFrame Engine</p>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-center gap-3 justify-start sm:justify-center">
            {currentTrack ? (
              <div className="text-left">
                <p className="text-[10px] uppercase font-bold text-orange-400 tracking-wider">Live Track</p>
                <p className="text-xs font-medium text-zinc-200 truncate max-w-[140px]">{currentTrack.title}</p>
              </div>
            ) : (
              <div className="text-left">
                <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Curated Hub</p>
                <p className="text-xs font-medium text-zinc-200">35+ Songs Loaded</p>
              </div>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('#player')}
          aria-label="Scroll down to player"
          className="mt-8 text-zinc-500 hover:text-orange-400 transition-colors flex flex-col items-center gap-1.5 cursor-pointer animate-bounce"
        >
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Scroll to Player</span>
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
