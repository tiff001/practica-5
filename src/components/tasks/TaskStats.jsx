import { isOverdue } from '../../utils/dateHelpers';

export default function TaskStats({ tasks }) {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    const overdue = tasks.filter((task) => isOverdue(task.dueDate, task.completed)).length;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

    const stats = [
        { label: 'Total de tareas', value: total },
        { label: 'Completadas', value: completed },
        { label: 'Pendientes', value: pending },
        { label: 'Vencidas', value: overdue },
        { label: 'Completitud', value: `${completionRate}%` }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            {stats.map((stat) => (
                <div key={stat.label} className="card">
                    <p className="text-sm text-gray-500 mb-2">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
            ))}
        </div>
    );
}