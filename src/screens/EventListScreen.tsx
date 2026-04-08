import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, FileText, ChevronRight, X, Info, Download, Trash2 } from 'lucide-react';
import { getAllEvents, deleteEvent } from '../data/db';
import { BabyEvent, EventType } from '../types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export const EventListScreen: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [events, setEvents] = useState<BabyEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<BabyEvent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    setLoading(true);
    const allEvents = await getAllEvents();
    // Sort chronologically (newest first)
    const sorted = allEvents.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setEvents(sorted);
    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Estás seguro de que quieres eliminar este registro?')) {
      await deleteEvent(id);
      setSelectedEvent(null);
      loadEvents();
    }
  };

  const getEventColor = (type: EventType) => {
    switch (type) {
      case EventType.MEDICO: return 'bg-event-medico';
      case EventType.EXAMEN: return 'bg-event-examen';
      case EventType.VACUNA: return 'bg-event-vacuna';
      default: return 'bg-event-otro';
    }
  };

  const renderDetail = (event: BabyEvent) => {
    const imageUrl = event.file?.data ? URL.createObjectURL(event.file.data) : null;

    return (
      <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4 animate-in fade-in duration-200">
        <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
          <div className={`p-6 text-white flex justify-between items-start ${getEventColor(event.type)}`}>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider opacity-80">{event.type}</span>
              <h3 className="text-2xl font-bold mt-1">{event.title}</h3>
              <p className="text-sm opacity-90 mt-1 flex items-center gap-1">
                <Calendar size={14} />
                {format(new Date(event.date), "EEEE d 'de' MMMM, yyyy", { locale: es })}
              </p>
              <p className="text-sm opacity-90 flex items-center gap-1">
                <Clock size={14} />
                {format(new Date(event.date), 'HH:mm')} hrs
              </p>
            </div>
            <button onClick={() => setSelectedEvent(null)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {event.location && (
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-secondary uppercase flex items-center gap-1">
                  <MapPin size={12} /> Ubicación
                </h4>
                <p className="text-foreground font-medium">{event.location}</p>
              </div>
            )}

            {event.comments && (
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-secondary uppercase flex items-center gap-1">
                  <Info size={12} /> Comentarios
                </h4>
                <p className="text-foreground bg-secondary/5 p-3 rounded-xl italic">{event.comments}</p>
              </div>
            )}

            {event.indications && (
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-secondary uppercase flex items-center gap-1">
                  <FileText size={12} /> Indicaciones
                </h4>
                <div className="text-foreground bg-primary/5 p-3 rounded-xl border border-primary/10">
                  {event.indications}
                </div>
              </div>
            )}

            {event.file && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-secondary uppercase flex items-center gap-1">
                  <FileText size={12} /> Documento Adjunto
                </h4>
                <div className="border border-secondary/20 rounded-2xl overflow-hidden bg-background">
                  {event.file.type.startsWith('image/') && imageUrl ? (
                    <div className="relative group">
                      <img 
                        src={imageUrl} 
                        alt={event.file.name} 
                        className="w-full h-auto max-h-64 object-contain bg-black/5"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <a 
                          href={imageUrl} 
                          download={event.file.name}
                          className="bg-white text-black p-3 rounded-full shadow-lg flex items-center gap-2 font-bold text-sm"
                        >
                          <Download size={18} /> Descargar
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="text-primary" size={32} />
                        <div>
                          <p className="text-sm font-bold truncate max-w-[150px]">{event.file.name}</p>
                          <p className="text-xs text-secondary">{event.file.type}</p>
                        </div>
                      </div>
                      {imageUrl && (
                        <a href={imageUrl} download={event.file.name} className="p-2 bg-primary text-white rounded-xl">
                          <Download size={20} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-background border-t border-secondary/10 flex gap-3">
            <button
              onClick={() => event.id && handleDelete(event.id)}
              className="flex-1 p-3 border border-red-200 text-red-500 font-bold rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
            >
              <Trash2 size={18} /> Eliminar
            </button>
            <button
              onClick={() => setSelectedEvent(null)}
              className="flex-1 p-3 bg-secondary text-white font-bold rounded-xl hover:bg-secondary/90 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col animate-in slide-in-from-right duration-300">
      <header className="p-4 flex justify-between items-center bg-primary text-white shadow-md">
        <div className="flex items-center gap-2">
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <ChevronRight size={24} className="rotate-180" />
          </button>
          <h1 className="text-xl font-bold">Historial Médico</h1>
        </div>
        <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">
          {events.length} registros
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-secondary">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
            <p>Cargando registros...</p>
          </div>
        ) : events.length > 0 ? (
          events.map((event) => (
            <button
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="w-full bg-white p-4 rounded-2xl shadow-sm border border-secondary/10 flex items-center gap-4 hover:shadow-md transition-all text-left"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0 ${getEventColor(event.type)}`}>
                {event.type === EventType.EXAMEN ? <FileText size={24} /> : <Clock size={24} />}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-foreground truncate">{event.title}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <p className="text-xs text-secondary flex items-center gap-1">
                    <Calendar size={12} />
                    {format(new Date(event.date), 'dd/MM/yyyy')}
                  </p>
                  <p className="text-xs text-secondary flex items-center gap-1">
                    <Clock size={12} />
                    {format(new Date(event.date), 'HH:mm')}
                  </p>
                </div>
              </div>
              <ChevronRight size={20} className="text-secondary/40" />
            </button>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-secondary text-center">
            <div className="p-6 bg-secondary/5 rounded-full mb-4">
              <FileText size={48} className="opacity-20" />
            </div>
            <h3 className="font-bold text-lg">No hay registros aún</h3>
            <p className="text-sm max-w-[200px] mt-2">Tus citas y exámenes aparecerán aquí ordenados por fecha.</p>
          </div>
        )}
      </main>

      {selectedEvent && renderDetail(selectedEvent)}
    </div>
  );
};
