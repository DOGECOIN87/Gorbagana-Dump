import { useState, useEffect } from 'react';
import { LandfillScene } from './components/LandfillScene';
import { ShieldAlert, Trash2, Container, Flame, HardDrive, KeyRound } from 'lucide-react';

const POI_DATA: Record<string, { title: string, description: string }> = {
  HOME: { title: "Overview", description: "The facility seen from above. A toxic paradise." },
  TIPPING_FLOOR: { title: "The Tipping Floor", description: "A massive open pit of procedurally generated trash piles. Watch out for the rats." },
  SALVAGE_YARD: { title: "The Salvage Yard", description: "NFTs displayed as crushed cubes or hanging from meat hooks. Link to export to Recycling Plant." },
  LEACHATE_LOUNGE: { title: "The Leachate Lounge", description: "Exclusive member chat space. Sounds like a break room with sticky vinyl booths." },
  COMPACTOR: { title: "The Compactor", description: "Member-only profile hub. Your Dumpster ID badge and hazmat suit customization." },
};

function ScanlineOverlay() {
  return <div className="scanline"></div>;
}

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [currentView, setCurrentView] = useState('HOME');
  const [tonnage, setTonnage] = useState(148092.4);
  const [toxicity, setToxicity] = useState(87);

  // Simulate tonnage increasing
  useEffect(() => {
    if (!hasEntered) return;
    const interval = setInterval(() => {
      setTonnage(prev => prev + (Math.random() * 0.5));
    }, 2000);
    return () => clearInterval(interval);
  }, [hasEntered]);

  return (
    <div className="w-full h-screen bg-[#050805] text-[#e0e0e0] font-sans overflow-hidden relative selection:bg-[var(--color-toxic-500)] selection:text-black">
      <ScanlineOverlay />
      
      {/* 3D Viewport */}
      <div className="absolute inset-0 z-0">
        <LandfillScene currentView={currentView} setView={setCurrentView} />
      </div>

      {!hasEntered && (
        <div className="absolute inset-0 z-50 bg-[#050805]/90 backdrop-blur-md flex flex-col items-center justify-center pointer-events-auto">
          <div className="w-full max-w-md p-8 border-2 border-[var(--color-rust-500)] bg-[#111111]/80 shadow-[0_0_50px_rgba(183,65,14,0.3)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 caution-stripes"></div>
            <div className="flex flex-col items-center text-center gap-6 mt-4">
              <ShieldAlert className="text-[var(--color-toxic-500)] w-16 h-16 glow-text-toxic" />
              <div>
                <h1 className="text-4xl font-display text-[var(--color-toxic-500)] tracking-widest uppercase mb-2 crt-flicker">THE DUMP</h1>
                <p className="font-mono text-zinc-400 text-sm uppercase tracking-widest">Entry Portal : The Weigh Station</p>
              </div>
              
              <div className="w-full bg-[#050805] p-4 border border-zinc-800 text-left">
                <p className="text-xs font-mono text-zinc-500 mb-2">/// WARNING: TOXIC ENVIRONMENT</p>
                <p className="text-sm font-sans text-zinc-300">You are requesting access to a Level 4 Biohazard Zone. Unregistered scavengers will be compacted.</p>
              </div>

              <button 
                onClick={() => {
                  setHasEntered(true);
                  setCurrentView('TIPPING_FLOOR');
                }}
                className="w-full py-4 bg-[var(--color-rust-500)] text-white font-mono uppercase tracking-widest hover:bg-[var(--color-rust-800)] transition-colors border border-transparent hover:border-[var(--color-rust-500)]"
              >
                Accept Hazmat Cert & Enter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Banner: The Weigh Station */}
      <header className={`absolute top-0 left-0 w-full p-4 border-b-2 border-[#b7410e] bg-[#111111]/90 backdrop-blur-sm shadow-[0_4px_20px_rgba(183,65,14,0.3)] z-10 transition-opacity duration-1000 ${hasEntered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'} flex flex-col md:flex-row items-center justify-between gap-4`}>
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => setCurrentView('HOME')}>
          <ShieldAlert className="text-[#ffcc00] w-8 h-8" />
          <div>
            <h1 className="text-2xl font-display tracking-widest text-[#ffcc00] uppercase pt-1 crt-flicker">The Dump</h1>
            <p className="text-xs font-mono text-zinc-400">/// WEIGH STATION: LIVE</p>
          </div>
        </div>
        
        <div className="flex gap-8 items-center bg-[#000] px-4 py-2 border border-[var(--color-toxic-500)]/30 rounded">
          <div className="flex flex-col text-right">
            <span className="text-[10px] text-zinc-500 font-mono uppercase">Tonnage Processed</span>
            <span className="text-lg font-mono text-[var(--color-toxic-500)] glow-text-toxic">{tonnage.toFixed(1)} TN</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-[10px] text-zinc-500 font-mono uppercase">Toxicity Level</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-[var(--color-toxic-500)]" style={{ width: `${toxicity}%` }}></div>
              </div>
              <span className="text-xs font-mono text-[var(--color-toxic-500)]">{toxicity}%</span>
            </div>
          </div>
        </div>
      </header>

      {/* HUD & Info Panel */}
      <div className={`absolute top-28 left-6 w-80 z-10 transition-all duration-700 delay-500 ${hasEntered ? 'translate-x-0 opacity-100 pointer-events-auto' : '-translate-x-10 opacity-0 pointer-events-none'}`}>
        <div className="bg-[#111]/90 border border-[var(--color-rust-500)]/50 p-6 shadow-2xl backdrop-blur-md relative overflow-hidden">
          {/* Decorative Corner accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#b7410e]"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#b7410e]"></div>
          
          <h2 className="text-xl font-bold uppercase text-white mb-2 pb-2 border-b border-zinc-800 flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-[var(--color-toxic-500)]" />
            {POI_DATA[currentView]?.title || "Sector Unknown"}
          </h2>
          <p className="text-zinc-400 text-sm font-mono leading-relaxed mb-4">
            {POI_DATA[currentView]?.description}
          </p>
          <div className="text-[10px] text-zinc-600 font-mono flex flex-col gap-1">
            <span>COORD: {Math.random().toFixed(4)} : {Math.random().toFixed(4)}</span>
            <span>RAD_STATUS: <span className="text-orange-500">ELEVATED</span></span>
          </div>
        </div>
      </div>

      {/* Control Panel (Navigation) */}
      <div className={`absolute bottom-6 right-6 z-10 flex flex-col gap-2 w-72 transition-all duration-700 delay-700 ${hasEntered ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="text-xs font-mono text-[#ffcc00] mb-2 uppercase tracking-widest flex items-center gap-2">
          <span>Control Panel</span>
          <div className="h-[1px] bg-[#ffcc00] flex-grow"></div>
        </div>
        
        {/* Public Zones */}
        <NavItem 
          active={currentView === 'TIPPING_FLOOR'} 
          onClick={() => setCurrentView('TIPPING_FLOOR')}
          icon={<Trash2 className="w-4 h-4" />}
          label="The Tipping Floor"
          status="PUBLIC"
        />
        <NavItem 
          active={currentView === 'SALVAGE_YARD'} 
          onClick={() => setCurrentView('SALVAGE_YARD')}
          icon={<Container className="w-4 h-4" />}
          label="The Salvage Yard"
          status="PUBLIC"
        />
        
        {/* Token-Gated Zones */}
        <div className="mt-4 caution-stripes h-2 w-full opacity-50"></div>
        <div className="text-[10px] font-mono text-[var(--color-toxic-500)]/70 uppercase mt-1 mb-1">HAZMAT CLEARANCE REQ.</div>
        
        <NavItem 
          active={currentView === 'LEACHATE_LOUNGE'} 
          onClick={() => setCurrentView('LEACHATE_LOUNGE')}
          icon={<Flame className="w-4 h-4" />}
          label="Leachate Lounge"
          status="GATED"
          gated
        />
        <NavItem 
          active={currentView === 'COMPACTOR'} 
          onClick={() => setCurrentView('COMPACTOR')}
          icon={<HardDrive className="w-4 h-4" />}
          label="The Compactor"
          status="GATED"
          gated
        />
      </div>
    </div>
  );
}

function NavItem({ active, onClick, icon, label, status, gated = false }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, status: string, gated?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-3 border font-mono text-xs transition-all duration-200 group
        ${active 
          ? 'bg-[var(--color-rust-500)]/20 text-[#ffcc00] border-[#ffcc00]' 
          : 'bg-[#111]/80 text-zinc-400 border-zinc-800 hover:border-[var(--color-rust-500)] hover:bg-[var(--color-rust-500)]/10'
        }
      `}
    >
      <div className="flex items-center gap-3">
        {gated ? <KeyRound className={`w-3 h-3 ${active ? 'text-[#ffcc00]' : 'text-red-500'}`} /> : icon}
        <span className="uppercase tracking-wider font-bold">{label}</span>
      </div>
      <span className={`text-[9px] ${active ? 'text-[#ffcc00]' : 'text-zinc-600 group-hover:text-zinc-400'}`}>
        [{status}]
      </span>
    </button>
  );
}

