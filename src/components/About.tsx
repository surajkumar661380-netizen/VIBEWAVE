import React, { useState } from 'react';
import { Sparkles, Headphones, Radio, Flame, Award, ExternalLink, Music4 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useMusic } from '../context/MusicContext';

export const About: React.FC = () => {
  const { profileImage } = useMusic();
  const [imgError, setImgError] = useState(false);
  const profileSrc = imgError 
    ? (siteConfig.fallbackProfileImage || '/images/profile.jpg') 
    : profileImage;

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 -left-20 w-96 h-96 rounded-full bg-orange-600/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-blue-900/15 blur-[140px] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Glass Frame Portrait Card (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative group w-full max-w-md">
            {/* Ambient halo glow */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-600 via-orange-400 to-blue-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition duration-700" />

            {/* Main Glass Card */}
            <div className="relative overflow-hidden rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl p-4 sm:p-5">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-900">
                <img
                  src={profileSrc}
                  alt={`${siteConfig.name} Visual Identity`}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Badge Overlay */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-black/80 backdrop-blur-md border border-white/10 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      {siteConfig.name}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-orange-400 font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/30">
                      <Sparkles className="w-2.5 h-2.5" />
                      Curator
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 truncate">
                    {siteConfig.about.musicPhilosophy}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Personal Narrative & Mood Architecture (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold tracking-widest uppercase mb-3">
              <Headphones className="w-3.5 h-3.5" />
              <span>{siteConfig.about.heading}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              {siteConfig.about.subheading}
            </h2>
          </div>

          {/* Bio text from siteConfig */}
          <div className="space-y-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
            <p className="font-normal text-zinc-200">
              {siteConfig.about.bio}
            </p>
            <p className="text-sm sm:text-base text-zinc-400">
              {siteConfig.about.extendedBio}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
            {siteConfig.about.stats.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/5 text-center"
              >
                <div className="text-2xl font-bold text-orange-400">
                  {item.value}
                </div>
                <div className="text-xs text-zinc-400 uppercase tracking-wider mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Favorite Genres Chips */}
          <div>
            <h4 className="text-xs uppercase font-bold text-zinc-400 tracking-wider mb-2.5 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              Sonic Palettes & Genres
            </h4>
            <div className="flex flex-wrap gap-2">
              {siteConfig.about.favoriteGenres.map((genre, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>

          {/* Listening Gear */}
          {siteConfig.about.equipment && siteConfig.about.equipment.length > 0 && (
            <div className="pt-2 border-t border-white/10">
              <p className="text-xs text-zinc-400">
                <span className="font-semibold text-zinc-300">Listening Gear: </span>
                {siteConfig.about.equipment.join(' • ')}
              </p>
            </div>
          )}

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-2">
            {siteConfig.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/40 text-xs font-medium text-zinc-300 hover:text-white transition-all flex items-center gap-1.5"
              >
                <span>{social.name}</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
