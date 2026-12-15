export type TodoItem = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export async function fetchTodoById(id: number): Promise<TodoItem> //promises to return todoitem
{
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch todo #${id}`);
  }

  return response.json();
}
