import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { useUIStore } from '../../store/uiStore';

export default function Layout() {
    const theme = useUIStore((state) => state.theme);

    return (
        <div
            className={`min-h-screen ${
                theme === 'dark'
                ? 'theme-dark bg-slate-800 text-slate-400'
                : 'theme-light bg-gray-50 text-gray-900'
            }`}
        >
            <Navbar />
            <main>
                <Outlet />
            </main>
        </div>
    );
}