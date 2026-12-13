import React, { useState } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VisionScanner } from './components/VisionScanner/VisionScanner';
import { HistoricalPanel } from './components/KnowledgePanel/HistoricalPanel';
import { VirtualPlayStudio } from './components/VirtualPlayStudio/VirtualPlayStudio';
import { RhythmGame } from './components/RhythmGame/RhythmGame';
import { CulturalArchive } from './components/CulturalArchive/CulturalArchive';
import { MuseumKiosk } from './components/KioskMode/MuseumKiosk';
import { HISTORICAL_INSTRUMENTS } from './data/instrumentsData';
import { Instrument } from './types';
import { soundEngine } from './services/soundEngine';
import heritageBorderSvg from './assets/heritage-arcade-border.svg';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('scanner');
  const [currentInstrument, setCurrentInstrument] = useState<Instrument>(HISTORICAL_INSTRUMENTS[0]);
  const [isDroneActive, setIsDroneActive] = useState<boolean>(false);
  const [masterVolume, setMasterVolume] = useState<number>(0.85);

  const handleToggleDrone = () => {
    const status = soundEngine.toggleDrone(130.81);
    setIsDroneActive(status);
  };

  const handleSelectSampleFromHero = (sampleId: string) => {
    const found = HISTORICAL_INSTRUMENTS.find((i) => i.id === sampleId);
    if (found) {
      setCurrentInstrument(found);
      setActiveTab('knowledge');
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1410] text-[#e8e2d4] flex flex-col font-body">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDroneActive={isDroneActive}
        onToggleDrone={handleToggleDrone}
        masterVolume={masterVolume}
        onVolumeChange={setMasterVolume}
      />

      {/* Hero Section (Visible on Scanner Tab) */}
      {activeTab === 'scanner' && (
        <HeroSection
          onNavigate={setActiveTab}
          onSelectSample={handleSelectSampleFromHero}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-8">
        {activeTab === 'scanner' && (
          <VisionScanner
            onInstrumentIdentified={setCurrentInstrument}
            onNavigate={setActiveTab}
            selectedInstrument={currentInstrument}
          />
        )}

        {activeTab === 'studio' && (
          <VirtualPlayStudio
            currentInstrument={currentInstrument}
            onSelectInstrument={setCurrentInstrument}
            onNavigate={setActiveTab}
            isDroneActive={isDroneActive}
            onToggleDrone={handleToggleDrone}
          />
        )}

        {activeTab === 'knowledge' && (
          <HistoricalPanel
            currentInstrument={currentInstrument}
            onSelectInstrument={setCurrentInstrument}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'game' && (
          <RhythmGame
            currentInstrument={currentInstrument}
            onSelectInstrument={setCurrentInstrument}
          />
        )}

        {activeTab === 'archive' && (
          <CulturalArchive
            onSelectInstrument={(inst) => {
              setCurrentInstrument(inst);
              setActiveTab('knowledge');
            }}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'kiosk' && (
          <MuseumKiosk
            onSelectInstrument={setCurrentInstrument}
            onNavigate={setActiveTab}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#3a3530] bg-[#1a1410] pt-4 pb-9 text-xs text-[#a39b92] mt-12 overflow-hidden font-body">
        {/* Heritage Architectural Arcade Border — Full-width edge-to-edge (occupies both remaining sides) */}
        <div className="w-full mb-6">
          <div className="relative w-full overflow-hidden flex items-center justify-center opacity-75 hover:opacity-95 transition-opacity">
            <img
              src={heritageBorderSvg}
              alt="Indian Heritage Architectural Arcade"
              className="w-full h-8 sm:h-11 md:h-12 object-cover object-center filter sepia-[0.3] brightness-90"
            />
          </div>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c9a961]/25 to-transparent mt-1" />
        </div>

        {/* Footer Details */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-[#241e1a] border border-[#3a3530] text-[#c9a961] flex items-center justify-center font-display font-bold text-xs">
              ॐ
            </div>
            <div>
              <span className="font-display font-semibold text-[#e8e2d4] tracking-normal text-sm block">Echoes of India</span>
              <span className="text-[11px] text-[#a39b92] block font-body mt-0.5">
                Reviving the Sound of Historical Indian Instruments through Computational Organology & Sound Synthesis
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#a39b92] font-body">
            <a href="/privacy.html" className="hover:text-[#e8e2d4] underline">Privacy Policy</a>
            <a href="/terms.html" className="hover:text-[#e8e2d4] underline">Terms &amp; Conditions</a>
            <span className="text-[#7c746c] font-mono">React 19 · TypeScript · Tailwind CSS · Web Audio API · FastAPI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
