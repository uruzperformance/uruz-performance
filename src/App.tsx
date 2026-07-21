import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { HomeSection } from './components/sections/HomeSection';
import { SupplementsSection } from './components/sections/SupplementsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import type { NavItem } from './types';

export default function App() {
  const [activeItem, setActiveItem] = useState<NavItem>('home');

  return (
    <div className="flex min-h-screen bg-white w-full overflow-x-hidden">
      <Sidebar activeItem={activeItem} onNavigate={setActiveItem} />
      <main className="flex-1 md:ml-[200px] xl:ml-[220px] mt-14 md:mt-0 min-w-0">
        {activeItem === 'home' && <HomeSection key="home" />}
        {activeItem === 'supplements' && <SupplementsSection key="supplements" />}
        {activeItem === 'testimonials' && <TestimonialsSection key="testimonials" />}
      </main>
    </div>
  );
}
