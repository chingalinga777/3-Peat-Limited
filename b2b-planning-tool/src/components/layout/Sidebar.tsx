import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Target,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { navigationItems } from '../../constants/navigation';

const iconMap = {
  LayoutDashboard,
  Users,
  Target,
  BarChart3,
  Settings,
};

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed = false, onToggle }) => {
  const [activeItem, setActiveItem] = useState('dashboard');

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName as keyof typeof iconMap];
    return Icon ? <Icon className="w-5 h-5" /> : null;
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-primary-600 to-primary-900 text-white transition-all duration-300 ease-in-out z-50 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo Section */}
      <div className="flex items-center justify-between p-6 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center space-x-3 animate-fade-in">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center shadow-lg">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold">PlanningTool</h1>
              <p className="text-xs text-white/60">B2B Edition</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center shadow-lg">
              <Target className="w-6 h-6 text-white" />
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="mt-8 px-3">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveItem(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-white/20 shadow-lg backdrop-blur-sm'
                      : 'hover:bg-white/10'
                  }`}
                >
                  <span
                    className={`transition-colors duration-200 ${
                      isActive ? 'text-accent' : 'text-white/80 group-hover:text-white'
                    }`}
                  >
                    {getIcon(item.icon)}
                  </span>
                  {!collapsed && (
                    <span
                      className={`font-medium transition-colors duration-200 ${
                        isActive ? 'text-white' : 'text-white/80 group-hover:text-white'
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                  {isActive && !collapsed && (
                    <div className="ml-auto w-1.5 h-1.5 bg-accent rounded-full"></div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-24 bg-white text-primary rounded-full p-1.5 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      {/* User Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'space-x-3'}`}>
          <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center shadow-lg ring-2 ring-white/20">
            <span className="text-sm font-bold">JD</span>
          </div>
          {!collapsed && (
            <div className="flex-1 animate-fade-in">
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-white/60">Account Manager</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
