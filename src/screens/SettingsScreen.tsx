import React from 'react';
import { Palette, Globe, Download, Trash2 } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';
import { getAllEvents, initDB } from '../data/db';
import Papa from 'papaparse';

export const SettingsScreen: React.FC = () => {
  const { theme, setTheme, timezone, setTimezone } = useTheme();

  const handleExport = async () => {
    const events = await getAllEvents();
    const csvData = events.map(e => ({
      Tipo: e.type,
      Título: e.title,
      Fecha: new Date(e.date).toLocaleString(),
      Lugar: e.location || '',
      Comentarios: e.comments || '',
      Indicaciones: e.indications || ''
    }));

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `baby_care_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClearData = async () => {
    if (window.confirm('¿Estás seguro de que quieres borrar todos los datos? Esta acción no se puede deshacer.')) {
      const db = await initDB();
      await db.clear('events');
      alert('Datos borrados correctamente');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 p-4">
      <h2 className="text-2xl font-bold text-primary">Configuraciones</h2>

      {/* Theme Selector */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-secondary font-bold">
          <Palette size={20} />
          <span>Paleta de Colores</span>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {[
            { id: 'minimalist', name: 'Minimalista', desc: 'Blancos y grises elegantes' },
            { id: 'pastel', name: 'Colores Pastel', desc: 'Tonos suaves y tranquilos' },
            { id: 'primary', name: 'Colores Primarios', desc: 'Colores sólidos y vibrantes' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id as any)}
              className={`p-4 rounded-2xl border-2 text-left transition-all ${theme === t.id ? 'border-primary bg-primary/5' : 'border-secondary/10 bg-white'}`}
            >
              <p className="font-bold">{t.name}</p>
              <p className="text-xs text-secondary">{t.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Timezone Selector */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-secondary font-bold">
          <Globe size={20} />
          <span>Zona Horaria</span>
        </div>
        <select
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          className="w-full p-4 rounded-2xl border border-secondary/10 bg-white focus:ring-2 focus:ring-primary outline-none"
        >
          {Intl.supportedValuesOf('timeZone').map((tz) => (
            <option key={tz} value={tz}>{tz}</option>
          ))}
        </select>
      </div>

      {/* Data Management */}
      <div className="space-y-3 pt-4 border-t border-secondary/10">
        <h3 className="font-bold text-secondary">Gestión de Datos</h3>
        <button
          onClick={handleExport}
          className="w-full p-4 bg-white border border-primary text-primary font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors"
        >
          <Download size={20} /> Exportar a CSV (Excel)
        </button>
        <button
          onClick={handleClearData}
          className="w-full p-4 bg-red-50 text-red-600 font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
        >
          <Trash2 size={20} /> Borrar todos los datos
        </button>
      </div>

      <div className="text-center text-xs text-secondary/60 pt-8">
        Baby Care - Health Manager v1.0.0
      </div>
    </div>
  );
};
