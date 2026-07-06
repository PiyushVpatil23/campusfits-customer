import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ErrorBoundary } from '../feedback/ErrorBoundary';

interface RootLayoutProps {
  children: ReactNode;
  onSearchChange?: (val: string) => void;
  onWishlistClick?: () => void;
  onProfileClick?: () => void;
}

export const RootLayout = ({
  children,
  onSearchChange,
  onWishlistClick,
  onProfileClick,
}: RootLayoutProps) => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col selection:bg-indigo-600/30 selection:text-white">
      {/* Header */}
      <Header
        onSearchChange={onSearchChange}
        onWishlistClick={onWishlistClick}
        onProfileClick={onProfileClick}
      />

      {/* Main Viewport Grid */}
      <main className="flex-grow flex flex-col">
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </main>

      {/* Unified Footer */}
      <Footer />
    </div>
  );
};
