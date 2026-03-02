import { useAuthStore } from '../../store/authStore';
import { useTaskStore } from '../../store/taskStore';
import TaskFilters from '../../components/tasks/TaskFilters';
import TaskList from '../../components/tasks/TaskList';
import TaskStats from '../../components/tasks/TaskStats';
import { useTasks } from '../../hooks/useTasks';


export default function Dashboard() {
    const user = useAuthStore((state) => state.user);
    const { tasks, currentFilter, currentCategory, searchQuery } = useTaskStore();

    useTasks();

    // Aplicar filtros a las tareas
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredTasks = tasks.filter((task) => {
    // Filtro por estado (completadas/pendientes)
    if (currentFilter === 'completed' && !task.completed) return false;
    if (currentFilter === 'pending' && task.completed) return false;
    // Filtro por categoría
    if (currentCategory !== 'all' && task.category !== currentCategory) return false;
    // Filtro por búsqueda
    if (normalizedQuery) {
        const hayCoincidencia = `${task.title} ${task.description || ''}`
            .toLowerCase()
            .includes(normalizedQuery);
        if (!hayCoincidencia) return false;
    }
    return true;
 });

 return (
    <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
                Bienvenido, {user?.fullName || 'Usuario'}
            </h1>
            <p className="text-gray-600 mt-2">
                Tienes {tasks.filter(t => !t.completed).length} tareas pendientes 
            </p>
        </div>
        <TaskStats tasks={tasks} />
        <TaskFilters />
        <TaskList tasks={filteredTasks} />
    </div>
    );
}