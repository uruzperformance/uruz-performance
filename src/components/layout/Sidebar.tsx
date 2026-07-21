import { Home, Pill, MessageSquareQuote, Menu, X, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import type { NavItem } from '../../types';
import brandLogo from '../../assets/Brand_logo copy.png';

interface SidebarProps {
  activeItem: NavItem;
  onNavigate: (item: NavItem) => void;
}

const navItems: { id: NavItem; label: string; icon: LucideIcon }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'supplements', label: 'Supplements', icon: Pill },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
];

export function Sidebar({ activeItem, onNavigate }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigate = (item: NavItem) => {
    onNavigate(item);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile top bar — centered logo, hamburger right (proper grid layout) */}
      <header className="md:!hidden fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100/80 h-14 grid grid-cols-[1fr_auto_1fr] items-center px-5">
        <div />
        <div className="flex justify-center">
          <img
            src={brandLogo}
            alt="Uruz Performance"
            className="h-9 w-auto object-contain"
            draggable={false}
          />
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="justify-self-end text-gray-500 hover:text-gray-900 transition-colors duration-150 p-1"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
        </button>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="md:!hidden fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px]"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile dropdown nav */}
      <nav
        className={`md:!hidden fixed top-14 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-200 ${
          mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <ul className="px-4 py-2">
          {navItems.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                onClick={() => handleNavigate(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all duration-150 ${
                  activeItem === id
                    ? 'text-gray-900 font-medium bg-gray-100'
                    : 'text-gray-500 font-normal hover:text-gray-900 hover:bg-gray-50/80'
                }`}
              >
                <Icon size={15} strokeWidth={activeItem === id ? 2 : 1.75} />
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop permanent sidebar */}
      <aside className="hidden md:flex flex-col w-[200px] xl:w-[220px] min-h-screen bg-white border-r border-gray-100/80 fixed top-0 left-0 z-30">
        {/* Nav items */}
        <nav className="flex-1 px-3 pt-8">
          <ul className="space-y-0.5">
            {navItems.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  onClick={() => handleNavigate(id)}
                  className={`w-full flex items-center gap-3 px-4 py-[10px] rounded-lg text-[13.5px] transition-all duration-150 ${
                    activeItem === id
                      ? 'bg-gray-900 text-white font-medium shadow-sm'
                      : 'text-gray-500 font-normal hover:bg-gray-50 hover:text-gray-800'
                  }`}
                >
                  <Icon
                    size={15}
                    strokeWidth={activeItem === id ? 2 : 1.75}
                    className={activeItem === id ? 'text-white' : 'text-gray-400'}
                  />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="px-7 pb-8">
          <div className="h-px bg-gray-100 mb-5" />
          <p className="text-[10px] text-gray-300 leading-relaxed tracking-wide">
            &copy; {new Date().getFullYear()} Uruz Performance
          </p>
        </div>
      </aside>
    </>
  );
}
