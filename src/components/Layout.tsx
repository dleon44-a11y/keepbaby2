import React from 'react';
import { Calendar, Clock, FileText, Settings, List } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onShowHistory: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, onShowHistory }) => {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto border-x border-secondary/20 shadow-xl overflow-hidden">
      {/* Header */}
      <header className="p-4 flex justify-between items-center bg-primary text-white shadow-md">
        <h1 className="text-xl font-bold">Baby Care</h1>
        <div className="flex items-center gap-1">
          <button 
            onClick={onShowHistory}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
            title="Historial"
          >
            <List size={24} />
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
            title="Ajustes"
          >
            <Settings size={24} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 bg-background">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="flex justify-around items-center p-2 bg-white border-t border-secondary/20 pb-safe">
        <button
          onClick={() => setActiveTab('calendar')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'calendar' ? 'text-primary' : 'text-secondary'}`}
        >
          <Calendar size={24} />
          <span className="text-xs mt-1">Calendario</span>
        </button>
        <button
          onClick={() => setActiveTab('appointment')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'appointment' ? 'text-primary' : 'text-secondary'}`}
        >
          <Clock size={24} />
          <span className="text-xs mt-1">Cita</span>
        </button>
        <button
          onClick={() => setActiveTab('exam')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'exam' ? 'text-primary' : 'text-secondary'}`}
        >
          <FileText size={24} />
          <span className="text-xs mt-1">Examen</span>
        </button>
      </nav>
    </div>
  );
};
