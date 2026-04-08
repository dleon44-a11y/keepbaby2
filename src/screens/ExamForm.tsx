import React, { useState } from 'react';
import { FileUp, Save, FileText, Camera } from 'lucide-react';
import { saveEvent } from '../data/db';
import { BabyEvent, EventType } from '../types';

export const ExamForm: React.FC<{ onSave: () => void }> = ({ onSave }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));
  const [file, setFile] = useState<{ name: string; type: string; data: Blob } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile({
        name: selectedFile.name,
        type: selectedFile.type,
        data: selectedFile
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return alert('El título es obligatorio');

    setLoading(true);
    const newEvent: BabyEvent = {
      type: EventType.EXAMEN,
      title,
      date: new Date(date),
      file: file || undefined
    };

    await saveEvent(newEvent);
    setLoading(false);
    onSave();
    alert('Examen guardado correctamente');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 bg-white rounded-2xl shadow-sm border border-secondary/10">
      <h2 className="text-xl font-bold text-primary mb-4">Ingreso de Exámenes</h2>

      <div className="space-y-2">
        <label className="text-sm font-bold text-secondary">Título del Examen</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Hemograma completo"
          className="w-full p-3 rounded-xl border border-secondary/20 bg-background focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-secondary">Fecha y Hora</label>
        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-3 rounded-xl border border-secondary/20 bg-background focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-secondary">Adjuntar Documento (PDF o Foto)</label>
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-secondary/20 rounded-2xl p-8 bg-background hover:bg-secondary/5 transition-colors cursor-pointer relative">
          <input
            type="file"
            onChange={handleFileChange}
            accept="image/*,application/pdf"
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          {file ? (
            <div className="flex flex-col items-center space-y-2">
              <FileText size={48} className="text-primary" />
              <p className="text-sm font-medium text-center">{file.name}</p>
              <button 
                type="button" 
                onClick={() => setFile(null)}
                className="text-xs text-red-500 underline"
              >
                Cambiar archivo
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-2">
              <div className="flex gap-4">
                <Camera size={32} className="text-secondary" />
                <FileUp size={32} className="text-secondary" />
              </div>
              <p className="text-sm text-secondary">Haz clic para subir o tomar una foto</p>
              <p className="text-xs text-secondary/60">PDF, JPG, PNG</p>
            </div>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full p-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
      >
        <Save size={20} /> {loading ? 'Guardando...' : 'Guardar Examen'}
      </button>
    </form>
  );
};
