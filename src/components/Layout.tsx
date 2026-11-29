import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import MoltenMetal from './MoltenMetal';

export function Layout() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#15284B] text-slate-50">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <MoltenMetal
          colors={['#1E40AF', '#2563EB', '#3B82F6', '#D4AF37']}
          coreColor="#FDE047"
          backgroundColor="#15284B"
          speed={0.32}
          scale={3.6}
          detail={3}
          glow={1.55}
          thickness={1}
          haze={0.75}
          brightness={1.25}
          colorMode="molten"
          drift={0.28}
          grain={0.04}
          opacity={1}
          mouseInteraction
          mouseStrength={0.5}
          flareOnClick
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-24">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}