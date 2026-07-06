import React, { ReactNode } from 'react';
import { cn } from '../../utils/helpers';

export interface CardProps {
  children: ReactNode;
  hoverable?: boolean;
  className?: string;
  id?: string;
}

export const Card = ({ children, hoverable = false, className, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'bg-[#0d0d0d] border border-white/5 rounded-3xl overflow-hidden shadow-xl transition-all duration-300',
        hoverable && 'hover:border-white/10 hover:shadow-2xl hover:shadow-indigo-600/5 hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className }: { children: ReactNode; className?: string }) => {
  return <div className={cn('p-5 pb-3 border-b border-white/5', className)}>{children}</div>;
};

export const CardBody = ({ children, className }: { children: ReactNode; className?: string }) => {
  return <div className={cn('p-5', className)}>{children}</div>;
};

export const CardFooter = ({ children, className }: { children: ReactNode; className?: string }) => {
  return <div className={cn('p-5 pt-3 border-t border-white/5 bg-black/10', className)}>{children}</div>;
};
