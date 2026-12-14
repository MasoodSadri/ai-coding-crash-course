import { useState, type FormEvent } from "react";
import type { Task } from "../types/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const [draftTitle, setDraftTitle] = useState<string | null>(null);

  const handleEditSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (draftTitle === null) {
      return;
    }

    const trimmedTitle = draftTitle.trim();
    if (trimmedTitle.length === 0) {
      return;
    }

    onEdit(task.id, trimmedTitle);
    setDraftTitle(null);
  };

  if (draftTitle !== null) {
    return (
      <li className="bg-indigo-50/40 px-4 py-4">
        <form
          onSubmit={handleEditSubmit}
          className="flex flex-col gap-2 sm:flex-row sm:items-center"
        >
          <input
            type="text"
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            aria-label="Edit task title"
            className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:flex-none"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setDraftTitle(null)}
              className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:flex-none"
            >
              Cancel
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li
      className={`flex flex-col gap-3 px-4 py-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${
        task.completed ? "bg-slate-50" : "hover:bg-slate-50"
      }`}
    >
      <label className="flex min-w-0 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="h-4 w-4 shrink-0 cursor-pointer accent-indigo-600"
        />
        <span
          className={`min-w-0 break-words text-sm sm:text-base ${
            task.completed
              ? "text-slate-500 line-through"
              : "text-slate-800"
          }`}
        >
          {task.title}
        </span>
      </label>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => setDraftTitle(task.title)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="rounded-lg px-3 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
