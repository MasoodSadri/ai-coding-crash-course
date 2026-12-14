@vercel-react-best-practices

Implement task filtering.

Create TaskFilters.tsx with:

- All
- Active
- Completed

Requirements:

- Keep the selected filter state in App.tsx.
- Use the TaskFilter type.
- Derive filtered tasks from the original tasks array.
- Do not mutate the original array or add unnecessary state.
- Pass filter values and callbacks through typed props.
- Connect the filters to TaskList.

Do not change existing CRUD logic.
