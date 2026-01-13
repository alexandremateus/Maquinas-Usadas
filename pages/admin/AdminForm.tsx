import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowLeft, Plus, X } from 'lucide-react';
import { getMachineById, saveMachine } from '../../services/machineService';
import { Machine, MachineCategory, MachineCondition } from '../../types';

const AdminForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Machine>({
    id: '',
    title: '',
    description: '',
    price: 0,
    consultPrice: false,
    category: MachineCategory.OTHER,
    condition: MachineCondition.USED,
    location: '',
    year: new Date().getFullYear(),
    brand: '',
    model: '',
    images: [],
    createdAt: ''
  });

  const [imageUrlInput, setImageUrlInput] = useState('');

  useEffect(() => {
    // Auth Check
    if (!localStorage.getItem('isAdminAuth')) {
      navigate('/admin/login');
      return;
    }

    if (id) {
      const existing = getMachineById(id);
      if (existing) {
        setFormData(existing);
      }
    } else {
        // Init ID for new
        setFormData(prev => ({
            ...prev,
            id: Date.now().toString(),
            createdAt: new Date().toISOString()
        }));
    }
  }, [id, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
        saveMachine(formData);
        setLoading(false);
        navigate('/admin');
    }, 500);
  };

  const handleAddImage = () => {
    if (imageUrlInput) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, imageUrlInput]
      }));
      setImageUrlInput('');
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
        ...prev,
        images: prev.images.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
       <div className="max-w-4xl mx-auto">
         <div className="mb-6 flex items-center justify-between">
           <button onClick={() => navigate('/admin')} className="flex items-center text-gray-500 hover:text-slate-900">
             <ArrowLeft size={20} className="mr-2" /> Cancelar e Voltar
           </button>
           <h1 className="text-2xl font-bold text-slate-900">{id ? 'Editar Anúncio' : 'Novo Anúncio'}</h1>
         </div>

         <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="p-8 space-y-6">
                
                {/* Basic Info Section */}
                <div>
                    <h2 className="text-lg font-semibold text-slate-800 border-b border-gray-100 pb-2 mb-4">Informações Básicas</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Título do Anúncio</label>
                            <input 
                                required
                                type="text" 
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                value={formData.title}
                                onChange={e => setFormData({...formData, title: e.target.value})}
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Marca</label>
                            <input 
                                required
                                type="text" 
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.brand}
                                onChange={e => setFormData({...formData, brand: e.target.value})}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Modelo</label>
                            <input 
                                required
                                type="text" 
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.model}
                                onChange={e => setFormData({...formData, model: e.target.value})}
                            />
                        </div>

                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                             <select 
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                value={formData.category}
                                onChange={e => setFormData({...formData, category: e.target.value as MachineCategory})}
                             >
                                {Object.values(MachineCategory).map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                             </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Condição</label>
                             <select 
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                value={formData.condition}
                                onChange={e => setFormData({...formData, condition: e.target.value as MachineCondition})}
                             >
                                {Object.values(MachineCondition).map(cond => (
                                    <option key={cond} value={cond}>{cond}</option>
                                ))}
                             </select>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Ano de Fabricação</label>
                            <input 
                                required
                                type="number" 
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.year}
                                onChange={e => setFormData({...formData, year: parseInt(e.target.value)})}
                            />
                        </div>
                         
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Localização (Cidade/UF)</label>
                            <input 
                                required
                                type="text" 
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.location}
                                onChange={e => setFormData({...formData, location: e.target.value})}
                            />
                        </div>
                    </div>
                </div>

                {/* Pricing */}
                <div>
                     <h2 className="text-lg font-semibold text-slate-800 border-b border-gray-100 pb-2 mb-4">Valor</h2>
                     <div className="flex items-center gap-6">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Preço (R$)</label>
                            <input 
                                type="number" 
                                disabled={formData.consultPrice}
                                className={`w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none ${formData.consultPrice ? 'bg-gray-100 text-gray-400' : ''}`}
                                value={formData.price}
                                onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})}
                            />
                        </div>
                        <div className="flex items-center pt-6">
                            <input 
                                id="consult"
                                type="checkbox"
                                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                checked={formData.consultPrice}
                                onChange={e => setFormData({...formData, consultPrice: e.target.checked})}
                            />
                            <label htmlFor="consult" className="ml-2 text-sm text-gray-700 font-medium select-none">Preço sob consulta</label>
                        </div>
                     </div>
                </div>

                {/* Details */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Descrição Completa</label>
                    <textarea 
                        required
                        rows={5}
                        className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                    ></textarea>
                </div>

                {/* Images */}
                <div>
                    <h2 className="text-lg font-semibold text-slate-800 border-b border-gray-100 pb-2 mb-4">Galeria de Fotos</h2>
                    <div className="flex gap-2 mb-4">
                        <input 
                            type="text" 
                            placeholder="Cole a URL da imagem aqui (ex: https://picsum.photos/800/600)"
                            className="flex-1 p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                            value={imageUrlInput}
                            onChange={e => setImageUrlInput(e.target.value)}
                        />
                        <button 
                            type="button" 
                            onClick={handleAddImage}
                            className="bg-slate-800 text-white px-4 rounded-lg hover:bg-slate-700 transition-colors"
                        >
                            <Plus size={20} />
                        </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {formData.images.map((img, idx) => (
                            <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200">
                                <img src={img} alt="" className="w-full h-full object-cover" />
                                <button 
                                    type="button"
                                    onClick={() => removeImage(idx)}
                                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        ))}
                         {formData.images.length === 0 && (
                            <div className="col-span-full py-8 text-center bg-gray-50 rounded-lg border border-dashed border-gray-300 text-gray-500 text-sm">
                                Nenhuma imagem adicionada
                            </div>
                         )}
                    </div>
                </div>
            </div>

            <div className="bg-gray-50 px-8 py-5 border-t border-gray-200 flex justify-end">
                <button 
                    type="submit" 
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg shadow-sm flex items-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? 'Salvando...' : (
                        <>
                            <Save size={20} /> Salvar Anúncio
                        </>
                    )}
                </button>
            </div>
         </form>
       </div>
    </div>
  );
};

export default AdminForm;