import React from 'react';
import {
  ScanLine,
  BookOpen,
  Music,
  Gamepad2,
  Library,
  MonitorPlay,
  Volume2,
  VolumeX,
  Radio
} from 'lucide-react';
import { soundEngine } from '../services/soundEngine';

export type ActiveTab = 'scanner' | 'studio' | 'knowledge' | 'game' | 'archive' | 'kiosk';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isDroneActive: boolean;
  onToggleDrone: () => void;
  masterVolume: number;
  onVolumeChange: (vol: number) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isDroneActive,
  onToggleDrone,
  masterVolume,
  onVolumeChange,
}) => {
  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'scanner', label: 'Artifact scanner' },
    { id: 'game', label: 'Rhythm game' },
    { id: 'studio', label: 'Virtual studio' },
    { id: 'knowledge', label: 'Dossier' },
    { id: 'archive', label: 'Museum collection' },
    { id: 'kiosk', label: 'Kiosk' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#1a1410]/95 backdrop-blur-md border-b border-[#3a3530] px-4 sm:px-6 lg:px-8 py-3 transition-all duration-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Brand & Museum Identity */}
        <div className="w-full md:w-auto flex items-center justify-between">
          <div
            onClick={() => setActiveTab('scanner')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <img
              src="/favicon.svg"
              alt="Echoes of India Logo"
              className="h-9 w-9 object-contain rounded-md border border-[#3a3530]"
            />
            <div>
              <span className="font-display text-base sm:text-lg font-semibold text-[#e8e2d4] tracking-normal block leading-tight">
                Chhatrapati Shivaji Maharaj Vastu Sangrahalaya
              </span>
              <p className="text-xs text-[#a39b92] font-body mt-0.5">
                A Museum of Ideas
              </p>
            </div>
          </div>

          {/* Mobile Drone & Volume Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onToggleDrone}
              aria-label="Toggle Tanpura Drone"
              className={`p-1.5 rounded-lg border text-xs transition-colors ${
                isDroneActive
                  ? 'bg-[#8b3a3a]/25 text-[#e8e2d4] border-[#8b3a3a]/60'
                  : 'bg-[#241e1a] text-[#a39b92] border-[#3a3530]'
              }`}
            >
              <Radio className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const newVol = masterVolume > 0 ? 0 : 0.85;
                onVolumeChange(newVol);
                soundEngine.setMasterVolume(newVol);
              }}
              aria-label="Mute Audio"
              className="p-1.5 rounded-lg bg-[#241e1a] border border-[#3a3530] text-[#a39b92]"
            >
              {masterVolume > 0 ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-[#8b3a3a]" />}
            </button>
          </div>
        </div>

        {/* Navigation Links — Plain text links with oxidized vermillion underline */}
        <nav className="w-full md:w-auto flex items-center justify-start md:justify-end gap-6 sm:gap-7 overflow-x-auto scrollbar-none py-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative py-1.5 text-sm transition-colors duration-150 whitespace-nowrap font-body ${
                  isActive
                    ? 'text-[#e8e2d4] font-medium'
                    : 'text-[#a39b92] hover:text-[#e8e2d4]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8b3a3a] transition-all" />
                )}
              </button>
            );
          })}
        </nav>

      </div>
    </header>
  );
};
