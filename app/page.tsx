import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { createClient } from '@/utils/supabase/server';

interface TodoRow {
  id: string | number;
  name: string;
}

async function TodoList() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: todos } = await supabase
    .from('todos')
    .select()
    .overrideTypes<Array<TodoRow>, { merge: false }>();

  return (
    <ul>
      {todos?.map((todo) => (
        <li key={todo.id}>{todo.name}</li>
      ))}
    </ul>
  );
}

/** Root page rendering the Supabase todos demo inside a Suspense boundary. */
export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TodoList />
    </Suspense>
  );
}
