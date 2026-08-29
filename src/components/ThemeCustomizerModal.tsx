import React, { useState } from 'react';
import { X, Check, Sliders, Palette, Sparkles, Moon, Sun, Copy } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { siteConfig } from '../config/siteConfig';

interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_THEMES = [
  {
    name: 'Electric Orange (Sleek Interface)',
    primary: '#ea580c',
    primaryHover: '#f97316',
    secondary: '#3b82f6',
    accent: '#06b6d4',
    description: 'Obsidian black, electric orange & deep blue glow',
  },
  {
    name: 'Amber Gold (Luxury Warmth)',
    primary: '#f59e0b',
    primaryHover: '#d97706',
    secondary: '#ec4899',
    accent: '#6366f1',
    description: 'Warm cinematic tones, late night glow',
  },
  {
    name: 'Cyberpunk Neon',
    primary: '#06b6d4',
    primaryHover: '#0891b2',
    secondary: '#f43f5e',
    accent: '#a855f7',
    description: 'Electric cyan & vivid hyperpop pink',
  },
  {
    name: 'Emerald Sanctuary',
    primary: '#10b981',
    primaryHover: '#059669',
    secondary: '#38bdf8',
    accent: '#8b5cf6',
    description: 'Organic lo-fi vibes, fresh forest calm',
  },
  {
    name: 'Violet Dream',
    primary: '#8b5cf6',
    primaryHover: '#7c3aed',
    secondary: '#f472b6',
    accent: '#3b82f6',
    description: 'Deep cosmic synthwave & dream pop',
  },
];

export const ThemeCustomizerModal: React.FC<ThemeModalProps> = ({ isOpen, onClose }) => {
  const { customTheme, updateTheme, themeMode, toggleTheme } = useMusic();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentSnippet = `// In src/config/siteConfig.ts:
theme: {
  primary: "${customTheme.primary}",
  primaryHover: "${customTheme.primaryHover}",
  secondary: "${customTheme.secondary}",
  accent: "${customTheme.accent}",
  backgroundDark: "${customTheme.backgroundDark}",
  backgroundLight: "${customTheme.backgroundLight}",
  glassOpacity: ${customTheme.glassOpacity},
  blurStrength: "${customTheme.blurStrength}",
  borderRadius: "${customTheme.borderRadius}",
}`;

  const copyConfig = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]">
      <div className="relative w-full max-w-lg bg-[#050505] border border-white/10 rounded-3xl p-6 shadow-2xl text-white space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Theme Architecture</h3>
              <p className="text-xs text-zinc-400">Centralized color & mood engine</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-2.5">
            {themeMode === 'dark' ? (
              <Moon className="w-4 h-4 text-orange-400" />
            ) : (
              <Sun className="w-4 h-4 text-blue-400" />
            )}
            <span className="text-sm font-medium">
              Current Mode: <strong className="capitalize text-orange-400">{themeMode}</strong>
            </span>
          </div>
          <button
            onClick={toggleTheme}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer"
          >
            Toggle Mode
          </button>
        </div>

        {/* Presets List */}
        <div>
          <label className="block text-xs uppercase font-bold text-zinc-400 tracking-wider mb-2.5">
            Select Color Preset
          </label>
          <div className="space-y-2">
            {PRESET_THEMES.map((preset) => {
              const isSelected = customTheme.primary === preset.primary;
              return (
                <button
                  key={preset.name}
                  onClick={() => {
                    updateTheme({
                      primary: preset.primary,
                      primaryHover: preset.primaryHover,
                      secondary: preset.secondary,
                      accent: preset.accent,
                    });
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-orange-500/10 border-orange-500/50 shadow-md'
                      : 'bg-white/5 hover:bg-white/10 border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1 shrink-0">
                      <span
                        className="w-4 h-4 rounded-full shadow"
                        style={{ backgroundColor: preset.primary }}
                      />
                      <span
                        className="w-4 h-4 rounded-full shadow"
                        style={{ backgroundColor: preset.secondary }}
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{preset.name}</p>
                      <p className="text-[11px] text-zinc-400">{preset.description}</p>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-orange-500 text-black flex items-center justify-center shrink-0 font-bold">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Config Export Code */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-zinc-400 font-mono">Export to siteConfig.ts</span>
            <button
              onClick={copyConfig}
              className="flex items-center gap-1 text-[11px] text-orange-400 hover:text-orange-300 transition-colors"
            >
              <Copy className="w-3 h-3" />
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Code'}</span>
            </button>
          </div>
          <pre className="p-2.5 rounded-xl bg-black/80 text-zinc-300 font-mono text-[11px] overflow-x-auto leading-relaxed border border-white/5">
            {currentSnippet}
          </pre>
        </div>

        {/* Action button */}
        <button
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm shadow-[0_0_20px_rgba(234,88,12,0.3)] transition-all cursor-pointer"
        >
          Apply & Close
        </button>
      </div>
    </div>
  );
};
