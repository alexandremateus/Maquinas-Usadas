
export enum MachineCondition {
  NEW = 'Novo',
  USED = 'Usado',
  REFURBISHED = 'Recondicionado',
  PARTS = 'Para Peças'
}

export enum MachineCategory {
  CNC = 'Centros de Usinagem',
  LATHES = 'Tornos CNC e Convencionais',
  PRESSES = 'Prensas',
  MILLING = 'Fresadoras',
  GRINDING = 'Retíficas',
  INJECTION = 'Injetoras e Extrusoras',
  SHEARS = 'Guilhotinas e Dobradeiras',
  EDM = 'Eletroerosão',
  SAWS = 'Serras',
  COMPRESSORS = 'Compressores',
  OTHER = 'Outros'
}

export type MachineStatus = 'available' | 'reserved' | 'sold';

export interface Machine {
  id: string;
  title: string;
  description: string;
  price: number;
  consultPrice: boolean; // If true, price is hidden and "Sob Consulta" is shown
  category: MachineCategory;
  condition: MachineCondition;
  status?: MachineStatus; // New field for machine status
  location: string;
  year: number;
  brand: string;
  model: string;
  images: string[];
  createdAt: string;
}

export interface UserSession {
  isAuthenticated: boolean;
  role: 'admin' | 'visitor';
}
