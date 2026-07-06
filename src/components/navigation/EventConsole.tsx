import React from 'react';
import { Terminal, Trash2, ArrowRight, Activity, Cpu } from 'lucide-react';

interface EventConsoleProps {
  logs: string[];
  onClear: () => void;
  onLogEvent?: (log: string) => void;
}

export const EventConsole = ({ logs, onClear, onLogEvent }: EventConsoleProps) => {
  return (
    <div className="w-full bg-neutral-950 border border-neutral-800 dark:border-white/5 rounded-[32px] overflow-hidden p-6 shadow-2xl text-left space-y-4">
      
      {/* Console Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-white">
            Navigation Event Console
          </h3>
        </div>

        <button
          onClick={() => {
            onClear();
            onLogEvent?.('Cleared navigation logs index.');
          }}
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all cursor-pointer flex items-center gap-1 text-[10px] font-mono uppercase"
          title="Clear Logs"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>

      {/* Terminal Output */}
      <div className="bg-black/80 rounded-2xl p-4 h-64 overflow-y-auto font-mono text-xs space-y-2 border border-white/5 no-scrollbar flex flex-col-reverse">
        
        {logs.length === 0 ? (
          <div className="text-white/20 italic text-center py-20 text-[11px]">
            No navigational interactions recorded yet. Interact with the Navbar, Mega Menu, Search Bar, or Profile above to stream actions...
          </div>
        ) : (
          [...logs].reverse().map((log, index) => {
            // Extract timestamp from log string
            const timestampMatch = log.match(/^\[(.*?)\]/);
            const timestamp = timestampMatch ? timestampMatch[1] : '';
            const message = timestampMatch ? log.replace(timestampMatch[0], '').trim() : log;

            return (
              <div key={index} className="flex items-start gap-2.5 text-white/70 hover:text-white transition-colors py-1 border-b border-white/2 last:border-0">
                <span className="text-[10px] text-indigo-400 flex-shrink-0 select-none">
                  [{timestamp}]
                </span>
                <span className="text-emerald-400 flex-shrink-0 select-none">❯</span>
                <span className="leading-relaxed break-all text-neutral-300">
                  {message}
                </span>
              </div>
            );
          })
        )}

      </div>

      {/* Micro Info Badges */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="p-3 bg-white/2 rounded-xl border border-white/5 flex items-center gap-2.5">
          <Activity className="w-4 h-4 text-indigo-400" />
          <div>
            <span className="block text-[8px] font-mono text-white/30 uppercase">Interactive State</span>
            <span className="text-[11px] font-bold text-white font-mono uppercase">Full Hook Bind</span>
          </div>
        </div>
        <div className="p-3 bg-white/2 rounded-xl border border-white/5 flex items-center gap-2.5">
          <Cpu className="w-4 h-4 text-emerald-400" />
          <div>
            <span className="block text-[8px] font-mono text-white/30 uppercase">Resolution Mode</span>
            <span className="text-[11px] font-bold text-white font-mono uppercase">Dynamic Adapt</span>
          </div>
        </div>
      </div>

    </div>
  );
};
