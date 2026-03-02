import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { updateTask, deleteTask } from '../../services/taskService';
import { CATEGORIES } from '../../utils/constants';
import { getDueDateLabel, isOverdue } from '../../utils/dateHelpers';

const categoryColors = {
  blue: 'bg-blue-100 text-blue-800',
  green: 'bg-green-100 text-green-800',
  purple: 'bg-purple-100 text-purple-800',
  gray: 'bg-gray-200 text-gray-800',
};

const priorityColors = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-green-100 text-green-700',
};

export default function TaskCard({ task }) {
  const category = CATEGORIES.find((c) => c.id === task.category);
  const overdue = isOverdue(task.dueDate, task.completed);
  const dueLabel = getDueDateLabel(task.dueDate);

  const handleToggleComplete = async (e) => {
    e.preventDefault();
    e.stopPropagation(); 
    const result = await updateTask(task.id, { completed: !task.completed });
    if (result.success) {
      toast.success(task.completed ? 'Marcada como pendiente' : 'Tarea completada');
    } else {
      toast.error('No se pudo actualizar la tarea');
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const confirmed = window.confirm('¿Eliminar esta tarea?');
    if (!confirmed) return;

    const result = await deleteTask(task.id);
    if (result.success) toast.success('Tarea eliminada');
    else toast.error('No se pudo eliminar la tarea');
  };

  return (
    <Link
      to={`/tasks/${task.id}`}
      className={`card block w-full hover:shadow-lg transition-shadow ${
        task.completed ? 'opacity-70' : ''
      } ${overdue ? 'border border-red-300' : ''}`}
    >
      <div className="flex flex-col gap-3">
        {/* Top row: checkbox + title/badges | actions */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggleComplete}
              onClick={(e) => e.stopPropagation()} 
              className="mt-1 h-4 w-4 text-blue-600 shrink-0"
            />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-inherit truncate">
                  {task.title}
                </h3>

                {category && (
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      categoryColors[category.color]
                    }`}
                  >
                    {category.label}
                  </span>
                )}

                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    priorityColors[task.priority] || ''
                  }`}
                >
                  {task.priority === 'high'
                    ? 'Alta'
                    : task.priority === 'medium'
                    ? 'Media'
                    : 'Baja'}
                </span>

                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    task.completed
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {task.completed ? 'Completada' : 'Pendiente'}
                </span>
              </div>
            </div>
          </div>

          {/* Actions: compact, no min-width */}
          <div className="flex flex-col items-end gap-1 text-sm shrink-0">
            <button onClick={handleToggleComplete} className="text-blue-600 hover:underline">
              {task.completed ? 'Marcar pendiente' : 'Marcar completada'}
            </button>
            <button onClick={handleDelete} className="text-red-600 hover:underline">
              Eliminar
            </button>
          </div>
        </div>

        {/* Body */}
        {task.description && (
          <p className="text-sm leading-relaxed line-clamp-2 opacity-80">
            {task.description}
          </p>
        )}

        {dueLabel && (
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className={`font-medium ${overdue ? 'text-red-400' : 'opacity-90'}`}>
              {overdue ? 'Vence · ' : ''}
              {dueLabel}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}