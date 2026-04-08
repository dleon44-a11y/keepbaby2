import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getAllEvents } from '../data/db';
import { BabyEvent, EventType } from '../types';

export const CalendarScreen: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<BabyEvent[]>([]);

  useEffect(() => {
    const loadEvents = async () => {
      const allEvents = await getAllEvents();
      setEvents(allEvents);
    };
    loadEvents();
  }, []);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const getEventsForDay = (day: Date) => {
    return events.filter(event => isSameDay(new Date(event.date), day));
  };

  const getEventColor = (type: EventType) => {
    switch (type) {
      case EventType.MEDICO: return 'bg-event-medico';
      case EventType.EXAMEN: return 'bg-event-examen';
      case EventType.VACUNA: return 'bg-event-vacuna';
      case EventType.OTRO: return 'bg-event-otro';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      {/* Calendar Header */}
      <div className="flex justify-between items-center p-2 bg-white rounded-xl shadow-sm border border-secondary/10">
        <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="p-2 hover:bg-secondary/10 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold capitalize">
          {format(currentDate, 'MMMM yyyy')}
        </h2>
        <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-2 hover:bg-secondary/10 rounded-full">
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 bg-white p-2 rounded-xl shadow-sm border border-secondary/10">
        {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
          <div key={day} className="text-center text-xs font-bold text-secondary py-2 uppercase">
            {day}
          </div>
        ))}
        {calendarDays.map((day, idx) => {
          const dayEvents = getEventsForDay(day);
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isToday = isSameDay(day, new Date());

          return (
            <div
              key={idx}
              className={`min-h-[60px] p-1 border border-secondary/5 flex flex-col items-center rounded-lg transition-all ${!isCurrentMonth ? 'opacity-30' : ''} ${isToday ? 'bg-primary/10 border-primary/30' : ''}`}
            >
              <span className={`text-sm font-medium ${isToday ? 'text-primary font-bold' : 'text-foreground'}`}>
                {format(day, 'd')}
              </span>
              <div className="flex flex-wrap justify-center gap-1 mt-1">
                {dayEvents.map((event, eIdx) => (
                  <div
                    key={eIdx}
                    className={`w-2 h-2 rounded-full ${getEventColor(event.type)} shadow-sm`}
                    title={event.title}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="p-4 bg-white rounded-xl shadow-sm border border-secondary/10 grid grid-cols-2 gap-2">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-event-medico" />
          <span className="text-xs">Médico</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-event-examen" />
          <span className="text-xs">Examen</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-event-vacuna" />
          <span className="text-xs">Vacuna</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-event-otro" />
          <span className="text-xs">Otro</span>
        </div>
      </div>

      {/* Event List for Selected Month */}
      <div className="space-y-2">
        <h3 className="font-bold text-secondary px-2">Citas del mes</h3>
        {events
          .filter(e => isSameMonth(new Date(e.date), currentDate))
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .map((event, idx) => (
            <div key={idx} className="p-3 bg-white rounded-xl shadow-sm border-l-4 border-l-primary flex justify-between items-center">
              <div>
                <p className="font-bold text-sm">{event.title}</p>
                <p className="text-xs text-secondary">{format(new Date(event.date), 'dd/MM/yyyy HH:mm')}</p>
                {event.location && <p className="text-xs text-secondary italic">{event.location}</p>}
              </div>
              <div className={`w-3 h-3 rounded-full ${getEventColor(event.type)}`} />
            </div>
          ))}
      </div>
    </div>
  );
};
