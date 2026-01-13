import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Filter, ChevronRight, Truck, Shield, CreditCard, Award, Headset, Box, ArrowRight, ChevronDown } from 'lucide-react';
import Layout from '../components/Layout';
import MachineCard from '../components/MachineCard';
import { getMachines } from '../services/machineService';
import { Machine, MachineCategory } from '../types';

const Home: React.FC = () => {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [filteredMachines, setFilteredMachines] = useState<Machine[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const searchTerm = searchParams.get('search')?.toLowerCase() || '';
  const categoryParam = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'Todas');

  useEffect(() => {
    const data = getMachines();
    setMachines(data);
  }, []);

  useEffect(() => {
    let result = machines;

    if (searchTerm) {
      result = result.filter(m => 
        m.title.toLowerCase().includes(searchTerm) || 
        m.description.toLowerCase().includes(searchTerm) ||
        m.brand.toLowerCase().includes(searchTerm)
      );
    }

    if (selectedCategory && selectedCategory !== 'Todas') {
      result = result.filter(m => m.category === selectedCategory);
    }

    setFilteredMachines(result);
  }, [machines, searchTerm, selectedCategory]);

  // Categories logic
  const highlightCategories = [
    { name: 'Todas', count: machines.length },
    { name: 'Centro de Usinagem', count: machines.filter(m => m.category === MachineCategory.CNC).length },
    { name: 'Torno CNC', count: machines.filter(m => m.category === MachineCategory.LATHES).length },
    { name: 'Fresadora', count: machines.filter(m => m.category === MachineCategory.MILLING).length },
    { name: 'Retificadora', count: machines.filter(m => m.category === MachineCategory.GRINDING).length },
    { name: 'Injetora', count: machines.filter(m => m.category === MachineCategory.INJECTION).length },
    { name: 'Prensas', count: machines.filter(m => m.category === MachineCategory.PRESSES).length },
    { name: 'Guilhotinas', count: machines.filter(m => m.category === MachineCategory.SHEARS).length },
  ];

  const handleCategoryClick = (catName: string) => {
    const filterValue = catName === 'Todas' ? 'Todas' : 
                      catName === 'Torno CNC' ? MachineCategory.LATHES : 
                      catName === 'Centro de Usinagem' ? MachineCategory.CNC :
                      catName === 'Fresadora' ? MachineCategory.MILLING :
                      catName === 'Retificadora' ? MachineCategory.GRINDING :
                      catName === 'Injetora' ? MachineCategory.INJECTION :
                      catName === 'Prensas' ? MachineCategory.PRESSES :
                      catName === 'Guilhotinas' ? MachineCategory.SHEARS : catName;
    
    setSelectedCategory(filterValue);
    // Optional: update URL
    if (filterValue === 'Todas') navigate('/');
    else navigate(`/?category=${encodeURIComponent(filterValue)}`);
  };

  return (
    <Layout>
      {/* Hero Section - Reduced Height (350px) */}
      {!searchTerm && (
        <div className="relative bg-slate-900 h-[350px] overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                {/* Factory floor image with green machines matching the reference */}
                <img 
                    src="https://image.pollinations.ai/prompt/industrial%20factory%20interior%20view%20with%20rows%20of%20green%20manual%20lathe%20machines%20symmetrical%20perspective%20grey%20floor%20factory%20lighting%20photorealistic%208k?width=1920&height=600&nologo=true" 
                    className="w-full h-full object-cover opacity-60" 
                    alt="Galpão com Máquinas Verdes" 
                />
                {/* Gradient Overlay to create the dark/faded effect matching the print */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/40"></div>
            </div>

            {/* Content */}
            <div className="relative container mx-auto px-4 h-full flex items-center">
                <div className="max-w-2xl animate-fade-in-up">
                    <span className="inline-block bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full mb-3">
                        As melhores ofertas
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black text-white mb-3 leading-tight">
                        Máquinas Industriais <br />
                        <span className="text-amber-400">com até 50% OFF</span>
                    </h1>
                    <p className="text-gray-300 text-base md:text-lg mb-6 max-w-lg font-light">
                        Centros de usinagem, tornos CNC, fresadoras e muito mais com garantia de procedência.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href="#listings" className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-full transition-transform hover:scale-105 flex items-center gap-2 text-sm md:text-base">
                            Ver Ofertas <ArrowRight size={18} />
                        </a>
                        <a href="https://wa.me/5511999999999" target="_blank" className="bg-transparent border border-gray-400 hover:border-white text-white hover:text-white font-medium px-6 py-3 rounded-full transition-colors text-sm md:text-base">
                            Falar com Vendedor
                        </a>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Benefits Bar (Unchanged) */}
      {!searchTerm && (
        <div className="bg-white border-b border-gray-200 py-6">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="flex items-center gap-3 text-gray-700">
                        <Truck className="text-blue-600" size={24} />
                        <div>
                            <span className="block font-bold text-sm">Frete grátis*</span>
                            <span className="text-xs text-gray-500">Para máquinas selecionadas</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                        <Shield className="text-blue-600" size={24} />
                        <div>
                            <span className="block font-bold text-sm">Garantia</span>
                            <span className="text-xs text-gray-500">3 meses de garantia</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                        <CreditCard className="text-blue-600" size={24} />
                        <div>
                            <span className="block font-bold text-sm">Parcelamento</span>
                            <span className="text-xs text-gray-500">Em até 12x sem juros</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                        <Box className="text-blue-600" size={24} />
                        <div>
                            <span className="block font-bold text-sm">Procedência</span>
                            <span className="text-xs text-gray-500">Máquinas revisadas</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Main Content Area - Split Layout */}
      <div className="container mx-auto px-4 py-8" id="listings">
        <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Sidebar Filters - Left Side */}
            <aside className="w-full lg:w-64 shrink-0 space-y-8">
                {/* Category Filter */}
                <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-4 text-lg flex items-center justify-between">
                        Categorias
                        <ChevronDown size={16} className="text-gray-400" />
                    </h3>
                    <ul className="space-y-1">
                        {highlightCategories.map((cat, idx) => {
                             const filterValue = cat.name === 'Todas' ? 'Todas' : 
                                      cat.name === 'Torno CNC' ? MachineCategory.LATHES : 
                                      cat.name === 'Centro de Usinagem' ? MachineCategory.CNC :
                                      cat.name === 'Fresadora' ? MachineCategory.MILLING :
                                      cat.name === 'Retificadora' ? MachineCategory.GRINDING :
                                      cat.name === 'Injetora' ? MachineCategory.INJECTION :
                                      cat.name === 'Prensas' ? MachineCategory.PRESSES :
                                      cat.name === 'Guilhotinas' ? MachineCategory.SHEARS : cat.name;

                            const isActive = selectedCategory === filterValue || (selectedCategory === 'Todas' && cat.name === 'Todas');

                            return (
                                <li key={idx}>
                                    <button
                                        onClick={() => handleCategoryClick(cat.name)}
                                        className={`w-full text-left px-2 py-2 text-sm rounded transition-colors flex justify-between items-center group ${
                                            isActive 
                                            ? 'font-bold text-blue-600 bg-blue-50' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-slate-900'
                                        }`}
                                    >
                                        <span>{cat.name}</span>
                                        <span className={`text-xs ${isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'}`}>
                                            ({cat.count})
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Additional Sidebar Mock Filters (Price, Location) - Visual Only */}
                <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm hidden lg:block">
                     <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">Preço</h3>
                     <div className="space-y-2 text-sm text-gray-600">
                         <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                             <input type="radio" name="price" className="text-blue-600 focus:ring-blue-500" /> Até R$ 50.000
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                             <input type="radio" name="price" className="text-blue-600 focus:ring-blue-500" /> R$ 50.000 a R$ 150.000
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                             <input type="radio" name="price" className="text-blue-600 focus:ring-blue-500" /> Acima de R$ 150.000
                         </label>
                     </div>
                </div>

                <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm hidden lg:block">
                     <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">Localização</h3>
                     <div className="space-y-2 text-sm text-gray-600">
                         <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                             <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" /> São Paulo
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                             <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" /> Santa Catarina
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                             <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" /> Paraná
                         </label>
                     </div>
                </div>
            </aside>

            {/* Main Listings - Right Side */}
            <main className="flex-1">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                            {searchTerm ? `Resultados para "${searchTerm}"` : 
                             selectedCategory === 'Todas' ? 'Destaques' : selectedCategory}
                        </h2>
                        <p className="text-gray-500 text-sm">
                            {filteredMachines.length} {filteredMachines.length === 1 ? 'máquina encontrada' : 'máquinas encontradas'}
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="hidden sm:inline">Ordenar por:</span>
                        <select className="bg-white border border-gray-300 text-slate-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2">
                            <option>Mais relevantes</option>
                            <option>Menor preço</option>
                            <option>Maior preço</option>
                            <option>Mais recentes</option>
                        </select>
                    </div>
                </div>

                {/* Grid */}
                {filteredMachines.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredMachines.map(machine => (
                            <MachineCard key={machine.id} machine={machine} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-lg border border-gray-200 border-dashed">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 text-gray-400">
                            <Filter size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhuma máquina encontrada</h3>
                        <p className="text-gray-500 max-w-md mx-auto mb-6">
                            Tente ajustar os filtros, buscar por outros termos ou navegue pelas categorias.
                        </p>
                        <button onClick={() => { setSelectedCategory('Todas'); navigate('/'); }} className="text-blue-600 font-medium hover:underline">
                            Limpar todos os filtros
                        </button>
                    </div>
                )}
            </main>
        </div>
      </div>
    </Layout>
  );
};

export default Home;