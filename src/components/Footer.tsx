import React from 'react';
import { Disc3, ArrowUp, Heart, Radio, ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#050505]/80 backdrop-blur-xl text-zinc-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Quote */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-600 flex items-center justify-center text-white shadow-[0_0_12px_rgba(234,88,12,0.4)]">
              <Disc3 className="w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white">
              VIBE<span className="text-orange-500">WAVE</span>
            </span>
          </div>
          <p className="text-xs text-zinc-400 max-w-sm italic">
            {siteConfig.footer.quote}
          </p>
          <p className="text-[11px] text-zinc-500 mt-1 max-w-md">
            {siteConfig.footer.text}
          </p>
        </div>

        {/* Links & Quick Jump */}
        <div className="flex flex-col items-center md:items-end gap-3 text-center md:text-right">
          <div className="flex items-center gap-4 text-xs font-medium text-zinc-400">
            <a href="#home" className="hover:text-white transition-colors">
              Home
            </a>
            <a href="#player" className="hover:text-white transition-colors">
              Player
            </a>
            <a href="#playlist" className="hover:text-white transition-colors">
              Playlist
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a
              href={siteConfig.youtubePlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition-colors inline-flex items-center gap-1"
            >
              YouTube <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-zinc-500">
              {siteConfig.footer.copyright}
            </span>

            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:border-orange-500/40 transition-all cursor-pointer flex items-center justify-center"
              title="Back to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
