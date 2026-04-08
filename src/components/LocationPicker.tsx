import React, { useEffect, useState } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';

interface LocationPickerProps {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
}

interface PlaceSuggestion {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({ value, onChange, onClose }) => {
  const [search, setSearch] = useState(value);
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.error('Error getting location', error)
      );
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (search.length > 2) {
        setLoading(true);
        try {
          // In a real app, we would use Google Places API here.
          // For this demo, we simulate suggestions based on the search term and user location.
          // We'll use a public search API or mock data that feels real.
          
          const mockSuggestions: PlaceSuggestion[] = [
            { name: `Hospital ${search}`, address: 'Av. Principal 123, Santiago', lat: -33.4489, lng: -70.6693 },
            { name: `Clínica ${search}`, address: 'Calle Salud 456, Providencia', lat: -33.4372, lng: -70.6075 },
            { name: `Centro Médico ${search}`, address: 'Pasaje Vida 789, Las Condes', lat: -33.4126, lng: -70.5682 },
            { name: `Laboratorio ${search}`, address: 'Diagonal Ciencia 101, Ñuñoa', lat: -33.4589, lng: -70.5972 },
          ];

          // Simulate network delay
          await new Promise(resolve => setTimeout(resolve, 500));
          setSuggestions(mockSuggestions);
        } catch (error) {
          console.error('Error fetching suggestions', error);
        } finally {
          setLoading(false);
        }
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col max-h-[80vh] shadow-2xl">
        <div className="p-4 border-b border-secondary/10 flex justify-between items-center bg-primary text-white">
          <h3 className="font-bold">Buscar Lugar</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={20} />
            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ej: Hospital El Pino..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-secondary/20 bg-background focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div className="flex-1 overflow-y-auto min-h-[200px] max-h-[400px]">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-10 text-secondary">
                <Loader2 className="animate-spin mb-2" size={32} />
                <p>Buscando lugares cercanos...</p>
              </div>
            ) : suggestions.length > 0 ? (
              <div className="space-y-2">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      onChange(suggestion.name);
                      onClose();
                    }}
                    className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-primary/5 text-left transition-colors border border-transparent hover:border-primary/20"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg text-primary mt-1">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{suggestion.name}</p>
                      <p className="text-xs text-secondary">{suggestion.address}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : search.length > 2 ? (
              <div className="text-center py-10 text-secondary">
                <p>No se encontraron resultados para "{search}"</p>
              </div>
            ) : (
              <div className="text-center py-10 text-secondary">
                <MapPin className="mx-auto mb-2 opacity-20" size={48} />
                <p>Ingresa al menos 3 caracteres para buscar</p>
                {coords && (
                  <p className="text-[10px] mt-2 opacity-50">
                    Buscando cerca de: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
        
        <div className="p-4 bg-background border-t border-secondary/10">
          <button
            onClick={() => {
              onChange(search);
              onClose();
            }}
            className="w-full p-3 bg-secondary text-white font-bold rounded-xl hover:bg-secondary/90 transition-colors"
          >
            Usar "{search || 'ubicación actual'}"
          </button>
        </div>
      </div>
    </div>
  );
};
