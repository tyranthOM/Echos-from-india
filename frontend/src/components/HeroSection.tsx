import React from 'react';
import { ScanLine, Music, Play, ChevronRight, Landmark } from 'lucide-react';
import { ActiveTab } from './Navbar';

interface HeroSectionProps {
  onNavigate: (tab: ActiveTab) => void;
  onSelectSample: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onSelectSample }) => {
  const [showFullVideo, setShowFullVideo] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  const handleLiveDemo = () => {
    setShowFullVideo(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = 1.0;
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    }, 50);
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-14 border-b border-[#3a3530] bg-[#1a1410]">
      {/* Subtle Warm Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-[#c9a961]/[0.035] blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 lg:px-8">

        {/* Archival Institution Badge */}
        <div className="flex items-center justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[#241e1a] border border-[#3a3530] text-[#c4bcaf] text-xs font-body shadow-sm">
            <Landmark className="w-3.5 h-3.5 text-[#c9a961]" />
            <span>Chhatrapati Shivaji Maharaj Vastu Sangrahalaya • Archival Organology</span>
          </div>
        </div>

        {/* Main Headline — Solid Brass Accent, No Rainbow Gradients, Eczar Display Serif */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#e8e2d4] leading-[1.18] tracking-normal">
            Reviving the Sound of <br className="hidden sm:inline" />
            <span className="text-[#c9a961] font-bold block sm:inline mt-1 sm:mt-0">
              Historical Indian Instruments
            </span>
          </h1>

          {/* Subheading — Warm Humanist Serif (Lora) */}
          <p className="font-body text-sm sm:text-base lg:text-lg text-[#c4bcaf] max-w-2xl mx-auto leading-relaxed">
            From ancient temple stone carvings and palm-leaf manuscripts to living sound.
            Identify instruments through morphological feature analysis, explore canonical musicological treatises,
            reconstruct authentic acoustic timbres, and play them in an interactive virtual studio.
          </p>
        </div>

        {/* 5-Stage System Pipeline Visual Strip — Non-uniform Archival Process Cards */}
        <div className="mt-10 py-3.5 px-3.5 sm:px-5 rounded-xl bg-[#201a16] border border-[#3a3530] max-w-4xl mx-auto shadow-inner">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center text-xs font-body">

            {/* Step 1: Archival Intake */}
            <div className="p-3 rounded-lg bg-[#261f1b] border border-[#3a3530] flex flex-col items-center justify-between text-left sm:text-center transition-all">
              <span className="text-[10px] text-[#a39b92] font-medium block mb-1">Step 01</span>
              <span className="font-medium text-[#e8e2d4] text-xs block leading-tight">Image upload</span>
              <span className="text-[11px] text-[#a39b92] mt-1 block">Carvings & relics</span>
            </div>

            {/* Step 2: Morphological Extraction */}
            <div className="p-3 rounded-lg bg-[#241e1a] border border-[#3a3530] flex flex-col items-center justify-between transition-all">
              <span className="text-[10px] text-[#a39b92] font-medium block mb-1">Step 02</span>
              <span className="font-medium text-[#e8e2d4] text-xs block leading-tight">Morphology scan</span>
              <span className="text-[11px] text-[#a39b92] mt-1 block">Feature extraction</span>
            </div>

            {/* Step 3: Textual Corpus */}
            <div className="p-3 rounded-lg bg-[#241e1a] border border-[#3a3530] flex flex-col items-center justify-between transition-all">
              <span className="text-[10px] text-[#a39b92] font-medium block mb-1">Step 03</span>
              <span className="font-medium text-[#e8e2d4] text-xs block leading-tight">Treatise corpus</span>
              <span className="text-[11px] text-[#a39b92] mt-1 block">Natya Shastra texts</span>
            </div>

            {/* Step 4: DSP Synthesis */}
            <div className="p-3 rounded-lg bg-[#241e1a] border border-[#3a3530] flex flex-col items-center justify-between transition-all">
              <span className="text-[10px] text-[#a39b92] font-medium block mb-1">Step 04</span>
              <span className="font-medium text-[#e8e2d4] text-xs block leading-tight">Acoustic DSP</span>
              <span className="text-[11px] text-[#a39b92] mt-1 block">Physical modeling</span>
            </div>

            {/* Step 5: Active Terminal Stage — Distinct Framed Treatment with 'You are here' indicator */}
            <div className="p-3 rounded-lg bg-[#2c221c] border-2 border-[#8b3a3a] flex flex-col items-center justify-between col-span-2 sm:col-span-1 shadow-md relative overflow-hidden">
              <div className="inline-flex items-center gap-1 text-[10px] text-[#e8e2d4] font-medium mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8b3a3a] animate-pulse" />
                <span>You are here</span>
              </div>
              <span className="font-bold text-[#e8e2d4] text-xs block leading-tight">Interactive studio</span>
              <span className="text-[11px] text-[#c4bcaf] mt-1 block">Playable synthesis</span>
            </div>

          </div>
        </div>

        {/* Video Theater Highlight + Primary CTAs */}
        <div className="mt-8 max-w-3xl mx-auto rounded-lg overflow-hidden border border-[#3a3530] bg-[#0e0b08] aspect-video shadow-md">
          {showFullVideo ? (
            <video
              ref={videoRef}
              src="/promo.mp4"
              poster="/film-poster.jpg"
              controls
              playsInline
              onEnded={() => setShowFullVideo(false)}
              className="w-full h-full block"
            />
          ) : (
            <iframe
              src="/intro.html"
              title="Echoes of India Live 3D Intro"
              className="w-full h-full border-0 block"
            />
          )}
        </div>

        {/* Primary Call to Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={handleLiveDemo}
            className="flex items-center gap-2 px-5 py-3 rounded-lg bg-[#8b3a3a] hover:bg-[#732e2e] text-[#e8e2d4] font-semibold text-sm transition-colors duration-150 shadow-sm"
          >
            <Play className="w-4 h-4" />
            <span>Live Demo</span>
          </button>
          <button
            onClick={() => onNavigate('scanner')}
            className="flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#c9a961] hover:bg-[#b59650] text-[#1a1410] font-semibold text-sm transition-colors duration-150 shadow-sm"
          >
            <ScanLine className="w-4 h-4 text-[#1a1410]" />
            <span>Scan instrument artifact</span>
            <ChevronRight className="w-4 h-4 text-[#1a1410]" />
          </button>

          {/* Secondary CTA: Dark warm surface, muted border */}
          <button
            onClick={() => onNavigate('studio')}
            className="flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#241e1a] hover:bg-[#2c2520] border border-[#3a3530] text-[#e8e2d4] font-body text-sm transition-colors duration-150"
          >
            <Music className="w-4 h-4 text-[#c9a961]" />
            <span>Launch virtual play studio</span>
          </button>

          {/* Tertiary CTA: Quiet neutral button */}
          <button
            onClick={() => onNavigate('game')}
            className="flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#1f1a16] hover:bg-[#27211c] border border-[#3a3530] text-[#c4bcaf] hover:text-[#e8e2d4] font-body text-sm transition-colors duration-150"
          >
            <Play className="w-4 h-4 text-[#a39b92]" />
            <span>Play rhythm game mode</span>
          </button>
        </div>

        {/* Quick Historical Sample Audition — Restrained Museum Catalog Provences */}
        <div className="mt-10 pt-6 border-t border-[#3a3530] text-center">
          <p className="text-xs text-[#a39b92] font-body mb-3">
            Quick historical sample audition:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'yazh', name: 'Yazh (Sangam Harp)', badge: 'Extinct', type: 'extinct' },
              { id: 'pinaka-veena', name: 'Pinaka Veena (Shiva Bow)', badge: 'Extinct', type: 'extinct' },
              { id: 'rudra-veena', name: 'Rudra Veena (Dhrupad)', badge: 'Rare', type: 'rare' },
              { id: 'jal-tarang', name: 'Jal Tarang (Water Bowls)', badge: 'Rare', type: 'rare' },
              { id: 'ravanahatha', name: 'Ravanahatha (Folk Fiddle)', badge: 'Rare', type: 'rare' },
              { id: 'algoza', name: 'Algoza (Twin Flute)', badge: 'Living', type: 'living' }
            ].map((sample) => (
              <button
                key={sample.id}
                onClick={() => onSelectSample(sample.id)}
                className="group flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#241e1a] hover:bg-[#2c2520] border border-[#3a3530] text-xs transition-colors duration-150 font-body"
              >
                <span className="text-[#e8e2d4] font-normal group-hover:text-[#c9a961]">
                  {sample.name}
                </span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded border font-medium ${
                  sample.type === 'extinct'
                    ? 'bg-[#8b3a3a]/15 text-[#e8b5b5] border-[#8b3a3a]/40'
                    : sample.type === 'rare'
                    ? 'bg-[#c9a961]/15 text-[#c9a961] border-[#c9a961]/40'
                    : 'bg-[#3a3530]/40 text-[#c4bcaf] border-[#3a3530]'
                }`}>
                  {sample.badge}
                </span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

