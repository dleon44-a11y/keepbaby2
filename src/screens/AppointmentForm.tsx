import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Info, Save, Search } from 'lucide-react';
import { saveEvent } from '../data/db';
import { BabyEvent, EventType } from '../types';
import { LocationPicker } from '../components/LocationPicker';

export const AppointmentForm: React.FC<{ onSave: () => void }> = ({ onSave }) => {
  const [type, setType] = useState<EventType>(EventType.MEDICO);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));
  const [location, setLocation] = useState('');
  const [comments, setComments] = useState('');
  const [indications, setIndications] = useState('');
  const [loading, setLoading] = useState(false);
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  const handleGeolocate = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          // Simple reverse geocoding using a public API or just showing coordinates
          setLocation(`Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
          setLoading(false);
        },
        (error) => {
          console.error(error);
          setLoading(false);
          alert('No se pudo obtener la ubicación.');
        }
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return alert('El título es obligatorio');

    const newEvent: BabyEvent = {
      type,
      title,
      date: new Date(date),
      location,
      comments,
      indications
    };

    await saveEvent(newEvent);
    
    // Schedule notification (simulated)
    if ('Notification' in window && Notification.permission === 'granted') {
      const scheduledTime = new Date(date).getTime() - 60 * 60 * 1000; // 1 hour before
      if (scheduledTime > Date.now()) {
        setTimeout(() => {
          new Notification('Recordatorio de Cita', {
            body: `Tu cita "${title}" es en 1 hora.`,
            icon: '/favicon.ico'
          });
        }, scheduledTime - Date.now());
      }
    }

    onSave();
    alert('Cita agendada correctamente');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-2xl shadow-sm border border-secondary/10">
      <h2 className="text-xl font-bold text-primary mb-4">Agendar Cita</h2>
      
      <div className="space-y-2">
        <label className="text-sm font-bold text-secondary">¿Qué quieres agendar?</label>
        <div className="grid grid-cols-2 gap-2">
          {Object.values(EventType).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`p-2 rounded-xl border text-sm transition-all ${type === t ? 'bg-primary text-white border-primary' : 'bg-white text-secondary border-secondary/20'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-secondary">Título de la cita</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Control de los 6 meses"
          className="w-full p-3 rounded-xl border border-secondary/20 bg-background focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-secondary flex items-center gap-2">
          <MapPin size={16} /> Lugar de la cita
        </label>
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Dirección o lugar"
              className="w-full p-3 pr-10 rounded-xl border border-secondary/20 bg-background focus:ring-2 focus:ring-primary outline-none"
            />
            <button
              type="button"
              onClick={() => setShowLocationPicker(true)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-primary hover:bg-primary/10 rounded-full"
            >
              <Search size={20} />
            </button>
          </div>
          <button
            type="button"
            onClick={handleGeolocate}
            disabled={loading}
            className="p-3 bg-secondary/10 text-secondary rounded-xl hover:bg-secondary/20 transition-colors"
          >
            {loading ? '...' : <MapPin size={20} />}
          </button>
        </div>
      </div>

      {showLocationPicker && (
        <LocationPicker 
          value={location} 
          onChange={setLocation} 
          onClose={() => setShowLocationPicker(false)} 
        />
      )}

      <div className="grid grid-cols-1 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-bold text-secondary flex items-center gap-2">
            <Calendar size={16} /> Fecha y Hora
          </label>
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-3 rounded-xl border border-secondary/20 bg-background focus:ring-2 focus:ring-primary outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-secondary flex items-center gap-2">
          <Info size={16} /> Comentarios
        </label>
        <textarea
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          placeholder="Notas adicionales..."
          rows={3}
          className="w-full p-3 rounded-xl border border-secondary/20 bg-background focus:ring-2 focus:ring-primary outline-none resize-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-secondary flex items-center gap-2">
          <Info size={16} /> Pre-indicaciones
        </label>
        <textarea
          value={indications}
          onChange={(e) => setIndications(e.target.value)}
          placeholder="Ej: Ayuno, llevar carnet..."
          rows={2}
          className="w-full p-3 rounded-xl border border-secondary/20 bg-background focus:ring-2 focus:ring-primary outline-none resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full p-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
      >
        <Save size={20} /> Guardar Cita
      </button>
    </form>
  );
};
