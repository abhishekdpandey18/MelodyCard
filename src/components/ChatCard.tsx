import React from 'react';
import { StudioConfig } from '../types';

export const ChatCard: React.FC<{ config: StudioConfig }> = ({ config }) => {
  const bg = config.chatBgType === 'transparent' ? 'transparent' : config.chatBgColor;
  const visible = config.chatMessages.slice(0, config.chatVisibleCount);
  return (
    <div className="flex flex-col overflow-hidden p-3.5 justify-end gap-2" style={{ width: config.chatWidth, minHeight: 440, borderRadius: config.chatRadius, background: bg }}>
      {visible.map((m) => {
        const sender = config.chatParticipants.find((p) => p.id === m.senderId);
        const isOut = sender?.role === 'outgoing';
        return (
          <div key={m.id} className={`flex ${isOut ? 'justify-end' : 'justify-start'}`}>
            <div className="px-3.5 py-2 max-w-[80%] text-sm" style={{ background: isOut ? config.chatOutgoingBg : config.chatIncomingBg, color: isOut ? config.chatOutgoingText : config.chatIncomingText, borderRadius: config.chatBubbleRadius }}>
              <div>{m.text}</div>
              <div className="text-[10px] opacity-65 text-right mt-1">{m.time}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
