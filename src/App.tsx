import { useState } from "react";
import { Header } from "../components/Header";
import { TaskFilters } from "../components/TaskFilters";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";
import { TaskStats } from "../components/TaskStats";
import { useTasks } from "../hooks/useTasks";
import type { TaskFilter } from "../types/task";

export default function App() {
  const { tasks, addTask, editTask, deleteTask, toggleTask } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="space-y-6">
          <section
            aria-label="Add a task"
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
          >
            <TaskForm onAdd={addTask} />
          </section>

          <TaskFilters filter={filter} onFilterChange={setFilter} />
          <TaskStats tasks={tasks} />
          <TaskList
            tasks={filteredTasks}
            onEdit={editTask}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />
        </div>
      </main>
    </div>
  );
}
