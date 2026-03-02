import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { logoutUser } from '../../services/authService';

export default function Navbar() {
    const { user, clearUser } = useAuthStore();
    const { theme, toggleTheme } = useUIStore();
    const navigate = useNavigate();

    const handleLogout = async () => {
        const result = await logoutUser();
        if (result.success) {
            clearUser();
            navigate('/login');
        }
    };

    return ( 
        <nav className={`shadow-md transition-colors ${theme === 'dark' ? 'bg-slate-900 border-b border-slate-800 text-slate-300' : 'bg-white text-gray-900'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/*logo y título*/}
                    <div className="flex items-center">
                        <Link to="/dashboard" className={`text-2xl font-bold ${theme === 'dark' ? 'text-gray-300' : 'text-blue-700'}`}>
                        Task Manager Pro
                        </Link>
                    </div>

                    {/* Usuario y boton de logout*/}
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="btn-secondary"
                        >
                            {theme === 'dark' ? 'Cambiar a modo claro ☀️ ' : 'Cambiar a modo oscuro 🌑 '}
                        </button>
                        <span className={theme === 'dark' ? 'text-slate-200' : 'text-gray-700'}>
                            {user ?.displayName || user ?.email}
                        </span>
                        <button onClick={handleLogout} 
                        className="btn-secondary"
                        >
                            Cerrar Sesión
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}