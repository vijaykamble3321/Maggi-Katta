import { useState, useEffect } from 'react';
import { MaggiHero } from './components/MaggiHero';
import { QrPage } from './components/QrPage';
import { StoryPage } from './components/StoryPage';
import { MenuPage } from './components/MenuPage';
import { BottomTabBar } from './components/BottomTabBar';
import { PromoPopupModal } from './components/PromoPopupModal';
import { PwaInstallModal } from './components/PwaInstallModal';

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
    }
  };

  return (
    <>
      {pathname === '/qr' ? (
        <QrPage onBack={() => navigate('/')} />
      ) : pathname === '/story' ? (
        <StoryPage onBack={() => navigate('/')} />
      ) : pathname === '/menu' ? (
        <MenuPage onBack={() => navigate('/')} />
      ) : (
        <MaggiHero onNavigate={navigate} />
      )}
      <BottomTabBar onNavigate={navigate} />
      <PromoPopupModal />
      {/* <PwaInstallModal /> */}
    </>
  );
}
