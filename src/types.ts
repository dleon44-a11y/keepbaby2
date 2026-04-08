export enum EventType {
  MEDICO = 'MEDICO',
  EXAMEN = 'EXAMEN',
  VACUNA = 'VACUNA',
  OTRO = 'OTRO'
}

export interface BabyEvent {
  id?: number;
  type: EventType;
  title: string;
  date: Date;
  location?: string;
  comments?: string;
  indications?: string;
  file?: {
    name: string;
    type: string;
    data: Blob;
  };
}

export type ThemeType = 'minimalist' | 'pastel' | 'primary';

export interface AppSettings {
  theme: ThemeType;
  timezone: string;
}
