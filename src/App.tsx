import React, { useState } from 'react';
import { MusicProvider } from './context/MusicContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MusicPlayer } from './components/MusicPlayer';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { MiniPlayer } from './components/MiniPlayer';
import { ThemeCustomizerModal } from './components/ThemeCustomizerModal';

export default function App() {
  const [themeModalOpen, setThemeModalOpen] = useState(false);

  return (
    <MusicProvider>
      <div className="relative min-h-screen bg-[#050505] text-zinc-100 selection:bg-orange-500/30 selection:text-orange-200 overflow-x-hidden font-sans">
        {/* Sleek Interface Ambient Lighting Glows */}
        <div className="fixed inset-0 pointer-events-none opacity-30 z-0 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-orange-600 rounded-full blur-[160px] opacity-20" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900 rounded-full blur-[140px] opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />
        </div>

        {/* Navigation Bar */}
        <Navbar onOpenThemeModal={() => setThemeModalOpen(true)} />

        {/* Main Content Sections */}
        <main className="relative z-10">
          <Hero />
          <MusicPlayer />
          <About />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Mini Player (triggers when scrolled away from main player) */}
        <MiniPlayer />

        {/* Live Theme Customizer Modal */}
        <ThemeCustomizerModal
          isOpen={themeModalOpen}
          onClose={() => setThemeModalOpen(false)}
        />
      </div>
    </MusicProvider>
  );
}
