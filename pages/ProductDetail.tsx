import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Shield, Truck, Share2, Heart, MessageCircle, ArrowLeft } from 'lucide-react';
import Layout from '../components/Layout';
import { getMachineById } from '../services/machineService';
import { Machine } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [machine, setMachine] = useState<Machine | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (id) {
      const data = getMachineById(id);
      if (data) {
        setMachine(data);
        setActiveImage(data.images[0]);
        setImageError(false);
      } else {
        navigate('/'); // Redirect if not found
      }
    }
  }, [id, navigate]);

  const handleThumbnailClick = (img: string) => {
    setActiveImage(img);
    setImageError(false); // Reset error state when switching images
  };

  if (!machine) return null;

  const handleWhatsApp = () => {
    const text = `Olá! Tenho interesse na máquina: ${machine.title} (ID: ${machine.id})`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <Layout>
      <div className="mb-4">
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-slate-900 text-sm font-medium">
            <ArrowLeft size={16} className="mr-1" /> Voltar para lista
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          
          {/* Left Column: Images */}
          <div className="p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-gray-200">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 mb-4 border border-gray-100 flex items-center justify-center">
              <img 
                src={imageError ? 'https://placehold.co/800x600?text=Sem+Foto' : activeImage} 
                alt={machine.title} 
                onError={() => setImageError(true)}
                className="w-full h-full object-contain mix-blend-multiply" 
              />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {machine.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleThumbnailClick(img)}
                  className={`w-20 h-20 rounded border-2 flex-shrink-0 overflow-hidden relative ${activeImage === img ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <img 
                    src={img} 
                    alt={`View ${idx}`} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        // Fallback for thumbnail
                        (e.target as HTMLImageElement).src = 'https://placehold.co/100x100?text=Error';
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Info */}
          <div className="p-6 md:p-8 flex flex-col">
             <div className="flex justify-between items-start mb-4">
               <span className="text-sm text-gray-500 font-medium">Novo | 1025 vendidos</span>
               <div className="flex gap-2">
                 <button className="text-blue-600 hover:bg-blue-50 p-2 rounded-full transition-colors"><Share2 size={20} /></button>
                 <button className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"><Heart size={20} /></button>
               </div>
             </div>

             <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">{machine.title}</h1>
             
             {/* Price Block */}
             <div className="mb-6 pb-6 border-b border-gray-100">
                {machine.consultPrice ? (
                   <div className="text-3xl font-bold text-slate-900">Preço Sob Consulta</div>
                ) : (
                  <>
                    <div className="text-4xl font-light text-slate-900 mb-1">{formatPrice(machine.price)}</div>
                    <p className="text-green-600 text-sm font-semibold">em 12x de {formatPrice(machine.price / 12)} sem juros</p>
                  </>
                )}
             </div>

             {/* Action Buttons */}
             <div className="space-y-3 mb-8">
               <button 
                  onClick={handleWhatsApp}
                  className="w-full bg-green-500 hover:bg-green-600 text-white text-lg font-bold py-4 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle size={24} /> Solicitar Orçamento no WhatsApp
               </button>
               <p className="text-center text-xs text-gray-500">
                 Resposta média em menos de 30 minutos
               </p>
             </div>

             {/* Tech Specs */}
             <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="bg-gray-50 p-3 rounded">
                 <span className="block text-xs text-gray-500 uppercase font-bold">Marca</span>
                 <span className="text-slate-900 font-medium">{machine.brand}</span>
               </div>
               <div className="bg-gray-50 p-3 rounded">
                 <span className="block text-xs text-gray-500 uppercase font-bold">Modelo</span>
                 <span className="text-slate-900 font-medium">{machine.model}</span>
               </div>
               <div className="bg-gray-50 p-3 rounded">
                 <span className="block text-xs text-gray-500 uppercase font-bold">Ano</span>
                 <span className="text-slate-900 font-medium">{machine.year}</span>
               </div>
               <div className="bg-gray-50 p-3 rounded">
                 <span className="block text-xs text-gray-500 uppercase font-bold">Localização</span>
                 <span className="text-slate-900 font-medium">{machine.location}</span>
               </div>
             </div>

             {/* Trust Badges */}
             <div className="mt-auto space-y-4 text-sm text-gray-600">
               <div className="flex items-start gap-3">
                 <Shield className="text-gray-400 shrink-0 mt-0.5" size={20} />
                 <div>
                   <span className="font-semibold block text-gray-900">Compra Garantida</span>
                   Receba o produto que está esperando ou devolvemos o dinheiro.
                 </div>
               </div>
               <div className="flex items-start gap-3">
                 <Truck className="text-gray-400 shrink-0 mt-0.5" size={20} />
                 <div>
                   <span className="font-semibold block text-gray-900">Frete a combinar</span>
                   Entregamos em todo o território nacional.
                 </div>
               </div>
               <div className="flex items-start gap-3">
                 <CheckCircle className="text-gray-400 shrink-0 mt-0.5" size={20} />
                 <div>
                   <span className="font-semibold block text-gray-900">Revisada com Garantia</span>
                   3 meses de garantia em peças e mão de obra.
                 </div>
               </div>
             </div>
          </div>
        </div>

        {/* Full Description */}
        <div className="p-6 md:p-8 border-t border-gray-200 bg-gray-50">
           <h3 className="text-xl font-bold text-slate-900 mb-4">Descrição Detalhada</h3>
           <div className="prose text-gray-700 max-w-none">
             <p className="whitespace-pre-line leading-relaxed">{machine.description}</p>
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;