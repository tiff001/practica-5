import { create } from "zustand";

export const useTaskStore = create ((set) => ({
  
    //Estado
    tasks: [],
    loading: false,
    error: null,

    //Filtros activos
    currentFilter: 'all',
    currentCategory: 'all', 

    //Reemplazar todas las tareas 
    setTask: (tasks) => set({tasks, loading:false, error:null}),

    //Agregar una nueva tarea 
    addTask: (task) => set ((state) => ({
        tasks: [...state.tasks, task]
    })),

    //Actualizar tarea por ID
    updateTask:(taskId, updatedTask) => set ((state) =>({
        task: state.tasks.map((task) =>
        task.id === taskId? {...task, ...updatedTask}: task
        )
    })),

    //Eliminar tarea por ID
    deleteTask: (taskId) => set ((state) =>({
        tasks: state.tasks.filter((task) => task.id !== taskId)
    })),

    //Cambiar filtro activo
    setFilter:(filter) => set({currentFilter: filter}),

    //Cambiar categoría activa
    setCategory: (category) => set({currentCategory:category}),

    //Estados de carga y error 
    setLoading: (loading) => set({loading}),
    setError: (error) => set ({error, loading:false})

}));