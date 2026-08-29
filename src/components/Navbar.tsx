import React, { useState, useEffect } from 'react';
import { Disc3, Moon, Sun, Menu, X, Sliders, Music2, Radio, ExternalLink } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  onOpenThemeModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenThemeModal }) => {
  const { themeMode, toggleTheme, currentTrack, isPlaying, profileImage } = useMusic();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Music Player', href: '#player' },
    { label: 'Playlist', href: '#playlist' },
    { label: 'About', href: '#about' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'h-20 px-4 sm:px-8 lg:px-10 flex items-center border-b border-white/5 backdrop-blur-md bg-black/60 shadow-2xl shadow-black/60'
          : 'h-20 px-4 sm:px-8 lg:px-10 flex items-center border-b border-white/5 backdrop-blur-md bg-black/20'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-8 lg:gap-12">
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-orange-500/50 rounded-xl p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center shadow-[0_0_20px_rgba(234,88,12,0.3)] group-hover:scale-105 transition-transform duration-300 shrink-0">
              <Disc3
                className={`w-6 h-6 text-white ${
                  isPlaying ? 'animate-spin' : ''
                }`}
                style={{ animationDuration: '4s' }}
              />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white select-none">
              VIBE<span className="text-orange-500">WAVE</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="hover:text-white transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right Action Icons & Avatar */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Live Indicator Pill */}
          {currentTrack && (
            <button
              onClick={() => handleNavClick('#player')}
              className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider hover:bg-orange-500/20 transition-all cursor-pointer max-w-[200px]"
              title={`Now: ${currentTrack.title}`}
            >
              <div className="flex items-end gap-0.5 h-3">
                <span className={`w-0.5 bg-orange-500 rounded-full ${isPlaying ? 'animate-[bounce_0.6s_infinite_alternate]' : 'h-1'}`} style={{ height: isPlaying ? '100%' : '30%' }} />
                <span className={`w-0.5 bg-orange-500 rounded-full ${isPlaying ? 'animate-[bounce_0.8s_infinite_alternate_0.2s]' : 'h-2'}`} style={{ height: isPlaying ? '70%' : '50%' }} />
                <span className={`w-0.5 bg-orange-500 rounded-full ${isPlaying ? 'animate-[bounce_0.5s_infinite_alternate_0.4s]' : 'h-1'}`} style={{ height: isPlaying ? '90%' : '20%' }} />
              </div>
              <span className="truncate">{currentTrack.title}</span>
            </button>
          )}

          {/* Theme customizer button */}
          {onOpenThemeModal && (
            <button
              onClick={onOpenThemeModal}
              className="w-9 h-9 rounded-full bg-zinc-800/90 border border-white/10 text-zinc-300 hover:text-orange-400 hover:border-orange-500/40 hover:bg-zinc-800 flex items-center justify-center transition-all cursor-pointer"
              title="Theme Settings"
              aria-label="Theme Settings"
            >
              <Sliders className="w-4 h-4" />
            </button>
          )}

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full bg-zinc-800/90 border border-white/10 text-zinc-300 hover:text-orange-400 hover:border-orange-500/40 hover:bg-zinc-800 flex items-center justify-center transition-all cursor-pointer"
            title={`Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle Dark/Light Mode"
          >
            {themeMode === 'dark' ? (
              <Sun className="w-4 h-4 text-orange-400" />
            ) : (
              <Moon className="w-4 h-4 text-blue-400" />
            )}
          </button>

          {/* User Profile Avatar with Orange Border */}
          <div
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-orange-500 overflow-hidden bg-zinc-800 shrink-0 shadow-[0_0_12px_rgba(249,115,22,0.4)]"
            title={siteConfig.name}
          >
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = siteConfig.fallbackProfileImage || '';
              }}
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden rounded-xl bg-zinc-800/90 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 px-6 pb-6 pt-4 bg-[#050505]/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl transition-all">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="flex items-center justify-between px-4 py-3 text-base font-medium text-zinc-200 hover:text-orange-400 hover:bg-white/5 rounded-xl transition-all text-left"
              >
                <span>{link.label}</span>
                <Music2 className="w-4 h-4 opacity-40" />
              </button>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-zinc-400">Official YouTube Playlist</span>
              <a
                href={siteConfig.youtubePlaylistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-orange-400 hover:underline flex items-center gap-1"
              >
                Open in YouTube <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
