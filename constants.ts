import { Machine, MachineCategory, MachineCondition } from './types';

export const APP_NAME = "MMU";
export const WHATSAPP_NUMBER = "5511999999999"; 

// Helper function to generate AI image URLs based on description
const getAiImage = (prompt: string, seed: number) => {
  const encodedPrompt = encodeURIComponent(
    `Industrial machinery photography, ${prompt}, heavy equipment, factory floor background, cinematic lighting, photorealistic, 8k resolution, highly detailed metal texture`
  );
  return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600&nologo=true&seed=${seed}`;
};

export const INITIAL_MACHINES: Machine[] = [
  {
    id: '101',
    title: 'Centro de Usinagem Vertical Romi D800',
    description: 'Centro de Usinagem Romi D800 de alta performance. Curso X: 800mm, Y: 530mm, Z: 580mm. Spindle de 10.000 RPM. Comando Fanuc 0i-MF. Máquina em estado de nova, geometria perfeita. Acompanha transportador de cavacos.',
    price: 450000,
    consultPrice: false,
    category: MachineCategory.CNC,
    condition: MachineCondition.USED,
    status: 'available',
    location: 'São Paulo, SP',
    year: 2018,
    brand: 'Romi',
    model: 'D800',
    images: [
      getAiImage('Vertical Machining Center Romi D800 white and grey modern industrial studio', 101),
      getAiImage('Romi D800 CNC internal spindle closeup', 1012)
    ],
    createdAt: new Date('2023-12-01').toISOString()
  },
  {
    id: '102',
    title: 'Torno CNC Galaxy 15M',
    description: 'Torno CNC Romi Galaxy 15M com ferramentas acionadas. Torre de 12 posições. Placa e contraponta hidráulicas. Comando Fanuc 18i-TB. Máquina ideal para peças complexas com fresamento.',
    price: 280000,
    consultPrice: false,
    category: MachineCategory.LATHES,
    condition: MachineCondition.USED,
    status: 'available',
    location: 'Campinas, SP',
    year: 2015,
    brand: 'Romi',
    model: 'Galaxy 15M',
    images: [
      getAiImage('CNC Lathe Romi Galaxy 15M metalworking sparks industrial factory', 102),
      getAiImage('CNC Lathe turret with live tooling closeup', 1022)
    ],
    createdAt: new Date('2023-12-05').toISOString()
  },
  {
    id: '103',
    title: 'Centro de Usinagem Haas VF-2',
    description: 'Haas VF-2 Vertical Machining Center. Cursos 762 x 406 x 508 mm. Spindle 8.100 RPM. Trocador lateral. Máquina muito conservada, utilizada apenas em alumínio.',
    price: 520000,
    consultPrice: false,
    category: MachineCategory.CNC,
    condition: MachineCondition.USED,
    status: 'reserved',
    location: 'Joinville, SC',
    year: 2019,
    brand: 'Haas',
    model: 'VF-2',
    images: [
      getAiImage('Haas VF-2 CNC machine grey industrial studio lighting', 103),
      getAiImage('Haas control panel and spindle', 1032)
    ],
    createdAt: new Date('2023-12-10').toISOString()
  },
  {
    id: '104',
    title: 'Fresadora Ferramenteira ISO 40',
    description: 'Fresadora ferramenteira com digital nos 3 eixos e avanço automático. Mesa temperada e retificada. Sistema de refrigeração.',
    price: 45000,
    consultPrice: false,
    category: MachineCategory.MILLING,
    condition: MachineCondition.USED,
    status: 'available',
    location: 'Curitiba, PR',
    year: 2010,
    brand: 'Diplomat',
    model: 'FVC-40',
    images: [
      getAiImage('Manual Milling Machine blue industrial equipment workshop', 104),
      getAiImage('Milling machine cutter detail', 1042)
    ],
    createdAt: new Date('2023-12-12').toISOString()
  },
  {
    id: '105',
    title: 'Retífica Plana Tangencial',
    description: 'Retífica plana com placa magnética fina. Curso 600x300mm. Movimentos hidráulicos automáticos.',
    price: 58000,
    consultPrice: false,
    category: MachineCategory.GRINDING,
    condition: MachineCondition.USED,
    status: 'available',
    location: 'Belo Horizonte, MG',
    year: 2008,
    brand: 'Mello',
    model: 'P-600',
    images: [
      getAiImage('Surface Grinder Machine green industrial precision', 105),
      getAiImage('Grinding wheel sparks metal', 1052)
    ],
    createdAt: new Date('2023-12-15').toISOString()
  },
  {
    id: '106',
    title: 'Injetora Romi 200T',
    description: 'Injetora de plásticos 200 toneladas. Comando avançado. Entre colunas aumentado.',
    price: 0,
    consultPrice: true,
    category: MachineCategory.INJECTION,
    condition: MachineCondition.USED,
    status: 'available',
    location: 'Manaus, AM',
    year: 2012,
    brand: 'Romi',
    model: 'EN 200',
    images: [
      getAiImage('Injection Molding Machine plastic factory industrial', 106),
      getAiImage('Molding machine clamping unit', 1062)
    ],
    createdAt: new Date('2023-12-18').toISOString()
  }
];