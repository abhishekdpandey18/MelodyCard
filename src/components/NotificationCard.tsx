import React from 'react';
import { motion } from 'motion/react';
import { Bell } from 'lucide-react';
import { StudioConfig } from '../types';

export const NotificationCard: React.FC<{ config: StudioConfig }> = ({ config }) => {
  const stageBg = config.notifBgMode === 'green' ? '#00ff00' : config.notifBgMode === 'dark' ? '#09090d' : config.notifBgMode === 'sky' ? '#0ea5e9' : 'transparent';
  return (
    <div className="relative flex items-center justify-center rounded-2xl overflow-visible w-[560px] h-[300px]" style={{ background: stageBg }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring' as const, stiffness: 320, damping: 24 }}
        className="p-4 shadow-2xl flex items-center gap-3.5 border border-white/15 bg-zinc-900/80"
        style={{ width: config.notifWidth, borderRadius: config.notifRadius, backdropFilter: `blur(${config.notifBlur}px)`, transform: 'translateZ(120px)' }}
      >
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: config.notifIconBg }}>
          <Bell className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-sm text-white truncate">{config.notifSender}</span>
            <span className="text-[11px] text-zinc-400">{config.notifTime}</span>
          </div>
          <p className="text-xs text-zinc-200 mt-0.5 line-clamp-2">{config.notifMessage}</p>
          <span className="text-[10px] text-zinc-400">{config.notifAppName}</span>
        </div>
      </motion.div>
    </div>
  );
};
