export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
          Dashboard
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Task Manager
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Stay focused and get things done.
        </p>
      </div>
    </header>
  );
}
