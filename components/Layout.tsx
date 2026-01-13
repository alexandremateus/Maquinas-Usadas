import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Search, ShoppingCart, User, Phone } from 'lucide-react';
import { APP_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/?search=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      {/* Main Header - Yellow Background */}
      <header className="bg-amber-400 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 pt-4 pb-2">
          <div className="flex items-center justify-between gap-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0 group mr-4">
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-amber-400 font-black text-xl shadow-md group-hover:scale-105 transition-transform">
                M
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black text-slate-900 tracking-tight">MMU</span>
                <span className="text-[10px] font-medium text-slate-800 uppercase tracking-wider">Máquinas Usadas</span>
              </div>
            </Link>

            {/* Desktop Search - Updated to match print */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-4xl mx-4">
              <div className="relative flex w-full">
                <input
                  type="text"
                  placeholder="Buscar máquinas, marcas e modelos..."
                  className="w-full pl-4 pr-4 py-3 rounded-l border-0 focus:outline-none focus:ring-0 text-gray-800 placeholder-gray-500 bg-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-r transition-colors flex items-center justify-center"
                >
                  <Search size={22} />
                </button>
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-6 shrink-0">
              <div className="hidden md:flex items-center gap-6">
                <Link to="/admin" className="flex items-center gap-2 text-slate-900 hover:text-slate-700 font-medium text-sm">
                  <User size={20} />
                  <span className="hidden lg:inline">Vendedor</span>
                </Link>
                <div className="flex items-center gap-2 text-slate-900 font-medium cursor-pointer hover:text-slate-700">
                  <ShoppingCart size={22} />
                  <span className="hidden lg:inline text-sm font-semibold">Orçamento</span>
                </div>
              </div>

              {/* Mobile Menu Toggle */}
              <button 
                className="md:hidden text-slate-900 p-1"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          {/* Secondary Navigation (Desktop) */}
          <div className="hidden md:flex items-center gap-8 mt-4 text-sm font-semibold text-slate-800 border-t border-slate-900/10 pt-3">
            <Link to="/" className="hover:text-white transition-colors">Início</Link>
            <Link to="/?category=Todos" className="hover:text-white transition-colors">Máquinas</Link>
            <Link to="#" className="hover:text-white transition-colors">Sobre</Link>
            <Link to="#" className="hover:text-white transition-colors">Contato</Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-amber-400 border-t border-slate-900/10 px-4 py-4 animate-fade-in">
             <form onSubmit={handleSearch} className="mb-4 flex">
                <input
                  type="text"
                  placeholder="O que você procura?"
                  className="w-full pl-4 pr-4 py-2 rounded-l border-0 focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="bg-blue-600 text-white px-4 rounded-r">
                  <Search size={20} />
                </button>
              </form>
              <nav className="flex flex-col gap-2 text-slate-900 font-semibold">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="py-2 border-b border-slate-900/10">Início</Link>
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="py-2 border-b border-slate-900/10">Vender Máquina</Link>
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="py-2">Categorias</Link>
              </nav>
          </div>
        )}
      </header>

      {/* Main Content - Full Width allowed */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-gray-300 py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-slate-900 font-black text-sm">
                M
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-black text-white tracking-tight">MMU</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              O marketplace líder em máquinas industriais usadas no Brasil. Conectando oportunidades e renovando parques fabris.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wide text-xs">Empresa</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-amber-400 transition-colors">Quem Somos</Link></li>
              <li><Link to="/admin" className="hover:text-amber-400 transition-colors">Para Vendedores</Link></li>
              <li><Link to="/" className="hover:text-amber-400 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wide text-xs">Ajuda</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-amber-400 transition-colors">Central de Ajuda</Link></li>
              <li><Link to="/" className="hover:text-amber-400 transition-colors">Segurança</Link></li>
              <li><Link to="/" className="hover:text-amber-400 transition-colors">Fale Conosco</Link></li>
            </ul>
          </div>

          <div>
             <h3 className="text-white font-bold mb-4 uppercase tracking-wide text-xs">Contato</h3>
             <div className="flex items-center gap-3 mb-4 text-white">
               <Phone className="text-amber-400" size={18} />
               <span className="font-bold text-lg">(11) 9999-9999</span>
             </div>
             <button className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold py-2.5 rounded transition-colors text-sm">
               Falar com Consultor
             </button>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} {APP_NAME}. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default Layout;