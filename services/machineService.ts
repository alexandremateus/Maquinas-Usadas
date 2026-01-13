import { Machine } from '../types';
import { INITIAL_MACHINES } from '../constants';

const STORAGE_KEY = 'minhamaquina_inventory_v1';

export const getMachines = (): Machine[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MACHINES));
    return INITIAL_MACHINES;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return INITIAL_MACHINES;
  }
};

export const getMachineById = (id: string): Machine | undefined => {
  const machines = getMachines();
  return machines.find(m => m.id === id);
};

export const saveMachine = (machine: Machine): void => {
  const machines = getMachines();
  const existingIndex = machines.findIndex(m => m.id === machine.id);
  
  if (existingIndex >= 0) {
    machines[existingIndex] = machine;
  } else {
    machines.unshift(machine);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(machines));
};

export const deleteMachine = (id: string): void => {
  const machines = getMachines();
  const filtered = machines.filter(m => m.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};