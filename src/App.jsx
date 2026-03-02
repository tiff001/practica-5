import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { useUIStore } from "./store/uiStore";
import AppRouter from './routes/AppRouter';

function App() {
	const theme = useUIStore((state) => state.theme);

	useEffect(() => {
		if (theme === 'dark') {
			document.body.classList.add('dark');
		} else {
			document.body.classList.remove('dark');
		}
	}, [theme]);

	return (
		<>
			<AppRouter />
			<Toaster
				position="top-right"
				toastOptions={{
					style: {
						background: theme === 'dark' ? '#0f172a' : '#ffffff',
						color: theme === 'dark' ? '#e2e8f0' : '#0f172a',
						border: theme === 'dark' ? '1px solid #1f2937' : '1px solid #e2e8f0'
					}
				}}
			/>
		</>
	);
}

export default App;