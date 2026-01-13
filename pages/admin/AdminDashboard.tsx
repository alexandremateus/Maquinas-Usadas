import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, LogOut, Package } from 'lucide-react';
import { getMachines, deleteMachine } from '../../services/machineService';
import { Machine } from '../../types';

const AdminDashboard: React.FC = () => {
  const [machines, setMachines] = useState<Machine[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Simple auth check via localStorage for demo purposes
    const isAuth = localStorage.getItem('isAdminAuth');
    if (!isAuth) {
      navigate('/admin/login');
    }
    loadMachines();
  }, [navigate]);

  const loadMachines = () => {
    setMachines(getMachines());
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja remover este anúncio?')) {
      deleteMachine(id);
      loadMachines();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuth');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-2 font-bold text-xl">
          <Package className="text-yellow-400" />
          <span>Painel Administrativo</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm text-gray-400 hidden sm:inline">Bem-vindo, Administrador</span>
          <button onClick={handleLogout} className="flex items-center gap-1 text-sm hover:text-red-400 transition-colors">
            <LogOut size={16} /> Sair
          </button>
        </div>
      </nav>

      <main className="flex-1 container mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
           <h1 className="text-2xl font-bold text-slate-800">Meus Anúncios</h1>
           <Link to="/admin/create" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 shadow-sm transition-colors">
             <Plus size={20} /> Novo Anúncio
           </Link>
        </div>

        <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                  <th className="p-4 w-20">Img</th>
                  <th className="p-4">Título</th>
                  <th className="p-4">Categoria</th>
                  <th className="p-4">Preço</th>
                  <th className="p-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {machines.map(machine => (
                  <tr key={machine.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="w-12 h-12 bg-gray-200 rounded overflow-hidden">
                        <img src={machine.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="p-4 font-medium text-slate-900">
                      <div className="line-clamp-1 max-w-md">{machine.title}</div>
                      <div className="text-xs text-gray-500">{machine.brand} - {machine.year}</div>
                    </td>
                    <td className="p-4 text-sm text-gray-600">{machine.category}</td>
                    <td className="p-4 text-sm font-semibold text-slate-900">
                      {machine.consultPrice ? 'Consulta' : `R$ ${machine.price.toLocaleString('pt-BR')}`}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link to={`/admin/edit/${machine.id}`} className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Editar">
                          <Edit size={18} />
                        </Link>
                        <button onClick={() => handleDelete(machine.id)} className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors" title="Excluir">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {machines.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-12 text-center text-gray-500">
                      Nenhuma máquina cadastrada. Comece adicionando uma!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;