import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Star, Truck } from 'lucide-react';
import { Machine } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface MachineCardProps {
  machine: Machine;
}

const MachineCard: React.FC<MachineCardProps> = ({ machine }) => {
  const [imageError, setImageError] = useState(false);

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const handleQuoteClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to detail page when clicking the button
    const text = `Olá! Tenho interesse na máquina: ${machine.title} (ID: ${machine.id})`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Determine badges
  // Highlight if price > 400k for demo purposes
  const isHighlight = machine.price > 400000 && machine.status !== 'reserved';
  const isReserved = machine.status === 'reserved';
  const isSold = machine.status === 'sold';

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100">
      <Link to={`/product/${machine.id}`} className="relative block">
        <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
          <img 
            src={imageError ? 'https://placehold.co/800x600?text=Sem+Foto' : machine.images[0]} 
            alt={machine.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isHighlight && (
               <span className="bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1 shadow-sm">
                 <Star size={12} fill="currentColor" /> Destaque
               </span>
            )}
            {isReserved && (
               <span className="bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1 shadow-sm">
                 Reservado
               </span>
            )}
             {isSold && (
               <span className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1 shadow-sm">
                 Vendido
               </span>
            )}
          </div>
        </div>
      </Link>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-2 text-xs text-gray-500 font-medium">
          {machine.brand} • {machine.year}
        </div>
        
        <Link to={`/product/${machine.id}`} className="block">
            <h3 className="text-slate-900 font-bold text-lg leading-snug mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 min-h-[3rem]">
            {machine.title}
            </h3>
        </Link>
        
        <div className="mt-auto">
          <div className="mb-2">
            {machine.consultPrice ? (
              <span className="text-2xl font-bold text-slate-900">Sob Consulta</span>
            ) : (
              <span className="text-2xl font-bold text-slate-900">{formatPrice(machine.price)}</span>
            )}
          </div>
          
          <div className="flex items-center gap-1.5 text-xs text-green-600 font-semibold mb-4">
             <Truck size={14} /> Frete para todo Brasil
          </div>

          <button 
            onClick={handleQuoteClick}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} /> Solicitar Orçamento
          </button>
        </div>
      </div>
    </div>
  );
};

export default MachineCard;