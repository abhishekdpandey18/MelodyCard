import React from 'react';
import { StudioConfig } from '../types';

interface Props {
  config: StudioConfig;
  onUpdate: (patch: Partial<StudioConfig>) => void;
}

export const ChatCardControls: React.FC<Props> = ({ config, onUpdate }) => (
  <div className="space-y-3 text-xs">
    <div className="grid grid-cols-3 gap-1.5">
      <button onClick={() => onUpdate({ chatBgType: 'solid', chatBgColor: '#00ff00' })} className="py-1.5 rounded bg-[#00ff00] text-black font-bold">Green</button>
      <button onClick={() => onUpdate({ chatBgType: 'solid', chatBgColor: '#0000ff' })} className="py-1.5 rounded bg-[#0000ff] text-white font-bold">Blue</button>
      <button onClick={() => onUpdate({ chatBgType: 'transparent' })} className="py-1.5 rounded bg-zinc-800 text-white border border-white/15">Trans</button>
    </div>
    <button
      onClick={() => onUpdate({ chatShowStatusBar: false, chatShowHeader: false, chatShowInputBar: false, chatRadius: 0 })}
      className="w-full py-1.5 rounded bg-white/10 hover:bg-white/20 font-semibold"
    >
      Clean Stream Only
    </button>
  </div>
);
