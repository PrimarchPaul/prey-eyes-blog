import { type ReactNode } from 'react';
import Navigation from '@components/base/navigation-bar/Navigation';
import './BaseLayout.css';

interface BaseLayoutProps {
  children: ReactNode;
}

const BaseLayout = ({ children }: BaseLayoutProps) => {
  return (
    <div className="base-layout">
      <Navigation />
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>© 2026 Preyes Blog. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default BaseLayout;
