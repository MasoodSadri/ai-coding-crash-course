@typescript-expert

Implement Local Storage utilities in utils/storage.ts.

Requirements:

- loadTasks(): return saved tasks or an empty array.
- saveTasks(tasks): save the provided tasks.
- Use the existing Task type.
- Handle missing, invalid, corrupted, or unexpected data safely.
- Handle storage access errors without crashing the app.
- Use one consistent storage key.

Keep the implementation small and type-safe.
Do not create components or add dependencies.
