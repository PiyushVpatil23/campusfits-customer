import { InputHTMLAttributes, forwardRef, ReactNode } from 'react';
import { cn } from '../../utils/helpers';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, type = 'text', ...props }, ref) => {
    return (
      <div className="w-full text-left">
        {label && (
          <label className="block text-[10px] font-mono font-medium text-white/40 uppercase tracking-widest mb-1.5 pl-1">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            type={type}
            className={cn(
              'w-full bg-white/5 border border-white/10 rounded-full py-3 text-xs font-mono text-white transition-all duration-200 placeholder:text-white/25 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500',
              icon ? 'pl-11 pr-4' : 'px-5',
              error && 'border-red-500 focus:border-red-500 focus:ring-red-500/50',
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1 text-[10px] font-mono text-red-400 pl-2">
            ⚠️ {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
