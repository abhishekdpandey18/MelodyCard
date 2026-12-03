import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import html2canvas from 'html2canvas';
import { Download, Eye, Sliders, Sparkles } from 'lucide-react';
import { DEFAULT_CONFIG, PRESETS } from './constants';
import { StudioConfig } from './types';
import { StrawHat3D } from './components/StrawHat3D';
import { NotificationCard } from './components/NotificationCard';
import { ChatCard } from './components/ChatCard';
import { ChatCardControls } from './components/ChatCardControls';

export default function App() {
  const [config, setConfig] = useState<StudioConfig>(DEFAULT_CONFIG);
  const [viewMode, setViewMode] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const update = (patch: Partial<StudioConfig>) => setConfig((prev) => ({ ...prev, ...patch }));

  const handleExport = async () => {
    if (!stageRef.current) return;
    const canvas = await html2canvas(stageRef.current, { scale: 2, useCORS: true, backgroundColor: null });
    const a = document.createElement('a');
    a.download = `melodycard-${Date.now()}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
  };

  return (
    <div className="relative w-screen h-screen flex overflow-hidden" style={{ background: config.greenScreenMode ? '#00ff00' : '#050505' }}>
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 glass-panel p-1 rounded-full flex gap-1">
        <button onClick={() => setViewMode(false)} className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ${!viewMode ? 'bg-indigo-500 text-white' : 'text-white/70'}`}><Sliders className="w-3.5 h-3.5" /> Edit Mode</button>
        <button onClick={() => setViewMode(true)} className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ${viewMode ? 'bg-indigo-500 text-white' : 'text-white/70'}`}><Eye className="w-3.5 h-3.5" /> View Mode</button>
      </div>

      <AnimatePresence>
        {!viewMode && (
          <motion.aside
            initial={{ x: -340, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -340, opacity: 0 }}
            transition={{ type: 'spring' as const, stiffness: 280, damping: 28 }}
            className="w-80 h-full glass-panel border-r border-white/10 p-4 flex flex-col gap-4 overflow-y-auto z-20"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm">MelodyCard Studio</span>
              <Sparkles className="w-4 h-4 text-indigo-400" />
            </div>
            {config.layoutStyle === 'chat-card' && <ChatCardControls config={config} onUpdate={update} />}
            <button onClick={handleExport} className="mt-auto w-full py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-xs font-bold flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Export 2x PNG
            </button>
          </motion.aside>
        )}
      </AnimatePresence>

      <main className="flex-1 flex items-center justify-center overflow-visible">
        <div ref={stageRef} className="overflow-visible preserve-3d" style={{ perspective: config.cameraPerspective }}>
          <div style={{ transform: `scale(${config.cameraZoom}) rotateX(${config.cameraRotateX}deg) rotateY(${config.cameraRotateY}deg) rotateZ(${config.cameraRotateZ}deg)` }}>
            {config.layoutStyle === 'straw-hat' ? (
              <StrawHat3D config={config} onUpdate={update} />
            ) : config.layoutStyle === 'notification' ? (
              <NotificationCard config={config} />
            ) : config.layoutStyle === 'chat-card' ? (
              <ChatCard config={config} />
            ) : (
              <div className="w-[340px] p-5 rounded-3xl border border-white/15 shadow-2xl space-y-4" style={{ background: config.bgGradient }}>
                <img src={config.coverImage} alt="Cover" referrerPolicy="no-referrer" className="w-full aspect-square object-cover rounded-2xl" />
                <div>
                  <div className="text-xl font-bold">{config.songTitle}</div>
                  <div className="text-sm text-white/70">{config.artistName}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <AnimatePresence>
        {!viewMode && (
          <motion.aside
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: 'spring' as const, stiffness: 280, damping: 28 }}
            className="w-72 h-full glass-panel border-l border-white/10 p-3 space-y-2 overflow-y-auto z-20"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-white/80 px-1">Presets Gallery</div>
            {PRESETS.map((p) => (
              <button key={p.id} onClick={() => update(p.patch)} className="w-full p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left">
                <div className="text-xs font-semibold">{p.name}</div>
                <div className="text-[10px] text-white/50">{p.tag}</div>
              </button>
            ))}
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
