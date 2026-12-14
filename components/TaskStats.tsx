import type { Task } from "../types/task";

interface TaskStatsProps {
  tasks: Task[];
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const remaining = total - completed;

  return (
    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Total
        </dt>
        <dd className="mt-1 text-2xl font-semibold text-slate-900">{total}</dd>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Completed
        </dt>
        <dd className="mt-1 text-2xl font-semibold text-emerald-600">
          {completed}
        </dd>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Remaining
        </dt>
        <dd className="mt-1 text-2xl font-semibold text-amber-600">
          {remaining}
        </dd>
      </div>
    </dl>
  );
}
