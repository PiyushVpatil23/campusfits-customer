import { Sparkles, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface NotFoundProps {
  onBackToFeed?: () => void;
}

export const NotFound = ({ onBackToFeed }: NotFoundProps) => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-6 text-center bg-[#0a0a0a] min-h-[60vh]">
      <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
        <div className="absolute inset-0 border border-indigo-500/10 rounded-full animate-spin" style={{ animationDuration: '24s' }} />
        <span className="font-mono text-white text-6xl font-black italic tracking-tighter">
          404
        </span>
      </div>

      <p className="text-[10px] tracking-[0.3em] font-mono text-indigo-400 uppercase font-semibold mb-2">
        AESTHETIC DESYNC DETECTED
      </p>
      
      <h2 className="text-xl sm:text-2xl font-extrabold uppercase text-white mb-3">
        Page Out of Style
      </h2>

      <p className="text-white/60 text-xs font-light max-w-sm mb-8 leading-relaxed">
        The high-street outfit collection, tactical cargos, or sneakers you are looking for has either dropped out of stock or relocated to another server department.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={onBackToFeed}
          className="gap-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return To Campus Feed
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.location.reload()}
          className="gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Force Refresh
        </Button>
      </div>
    </div>
  );
};
