import React from 'react';
import { Coffee, Compass, Layers, Clock, User } from 'lucide-react';

export const MobileNavBar = ({ activeTab, onChangeTab, inFrame = false }) => {
  const navItems = [
    { id: 'pass', label: 'My Pass', icon: Coffee },
    { id: 'discover', label: 'Discover', icon: Compass },
    { id: 'plans', label: 'Plans', icon: Layers },
    { id: 'activity', label: 'Activity', icon: Clock },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className={`shrink-0 z-40 bg-[#031F1A]/96 backdrop-blur-xl border-t border-[#D6B46A]/20 px-1.5 pt-1.5 ${inFrame ? 'pb-2' : 'pb-safe pl-safe pr-safe'}`}>
      <div className="max-w-md mx-auto grid grid-cols-5 items-center gap-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onChangeTab(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition-all cursor-pointer min-w-0 ${
                isActive ? 'text-[#D6B46A] font-extrabold' : 'text-[#F5F0E6]/50 hover:text-[#F5F0E6]/80 font-medium'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-colors ${
                  isActive ? 'bg-[#D6B46A]/18 text-[#F0DFB0]' : 'text-current'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
