import { create } from 'zustand'

export const useTaskStore = create((set) => ({
  tasks: [],
  addTask: (taskName) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          id: crypto.randomUUID(),
          name: taskName,
          done: false,
        },
      ],
    })),
  toggleTask: (taskId) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    })),
  clearDoneTasks: () =>
    set((state) => ({
      tasks: state.tasks.filter((task) => !task.done),
    })),
}))
